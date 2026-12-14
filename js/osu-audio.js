const engines = new Map();
let nextId = 1;

export function openAudio() {
    const context = new AudioContext({ latencyHint: "interactive" });
    const input = new AbortController();
    const engine = { context, input, buffers: new Map(), voices: new Map(), mixers: new Map() };
    const id = nextId++;
    engines.set(id, engine);

    function resume() {
        if (context.state !== "running" && context.state !== "closed")
            context.resume().catch(error => console.warn("osu!lazer Web Audio resume failed", error));
    }

    // The call to resume has to begin in a trusted input event on browsers with autoplay restrictions.
    for (const event of ["pointerup", "touchend", "keydown"])
        document.addEventListener(event, resume, { capture: true, signal: input.signal });

    return id;
}

export function closeAudio(id) {
    const engine = engines.get(id);
    if (!engine)
        return;

    engine.input.abort();
    for (const voice of engine.voices.values())
        stopSource(voice);

    engines.delete(id);
    engine.context.close().catch(error => console.warn("osu!lazer Web Audio close failed", error));
}

export function allocateBuffer(id) {
    const bufferId = nextId++;
    getEngine(id).buffers.set(bufferId, { decoded: null, reversed: null });
    return bufferId;
}

export async function decodeBuffer(id, bufferId, bytes) {
    const engine = getEngine(id);
    const buffer = getItem(engine.buffers, bufferId);
    // decodeAudioData takes ownership of its ArrayBuffer. Keep that separate from managed memory.
    const decoded = await engine.context.decodeAudioData(new Uint8Array(bytes).buffer);
    if (engine.buffers.get(bufferId) === buffer)
        buffer.decoded = decoded;
    return decoded.duration * 1000;
}

export function releaseBuffer(id, bufferId) {
    getEngine(id).buffers.delete(bufferId);
}

export function addMixer(id) {
    const engine = getEngine(id);
    const mixerId = nextId++;
    const input = engine.context.createGain();
    input.connect(engine.context.destination);
    engine.mixers.set(mixerId, { input, effects: new Map() });
    return mixerId;
}

export function setFilter(id, mixerId, filterId, type, priority, frequency, q, gain) {
    const engine = getEngine(id);
    const mixer = getItem(engine.mixers, mixerId);
    let effect = mixer.effects.get(filterId);
    if (!effect) {
        effect = { node: engine.context.createBiquadFilter(), priority };
        mixer.effects.set(filterId, effect);
        connectMixer(engine, mixer);
    }

    effect.node.type = type;
    effect.node.frequency.value = Math.max(0, Math.min(frequency, engine.context.sampleRate / 2));
    // Web Audio expects a decibel value for the resonance of the low-pass and high-pass filters.
    effect.node.Q.value = type === "lowpass" || type === "highpass" ? 20 * Math.log10(Math.max(q, 0.0001)) : q;
    effect.node.gain.value = gain;
}

export function removeFilter(id, mixerId, filterId) {
    const engine = getEngine(id);
    const mixer = getItem(engine.mixers, mixerId);
    const effect = mixer.effects.get(filterId);
    if (!effect)
        return;

    effect.node.disconnect();
    mixer.effects.delete(filterId);
    connectMixer(engine, mixer);
}

export function removeMixer(id, mixerId) {
    const engine = getEngine(id);
    const mixer = getItem(engine.mixers, mixerId);
    for (const voice of engine.voices.values()) {
        if (voice.mixerId === mixerId)
            routeVoice(id, voice.id, 0);
    }

    mixer.input.disconnect();
    for (const effect of mixer.effects.values())
        effect.node.disconnect();
    engine.mixers.delete(mixerId);
}

function connectMixer(engine, mixer) {
    mixer.input.disconnect();
    let upstream = mixer.input;
    for (const { node } of [...mixer.effects.values()].sort((a, b) => a.priority - b.priority)) {
        node.disconnect();
        upstream.connect(node);
        upstream = node;
    }
    upstream.connect(engine.context.destination);
}

export function addVoice(id, bufferId, mixerId) {
    const engine = getEngine(id);
    const buffer = getItem(engine.buffers, bufferId);
    const voiceId = nextId++;
    const gain = engine.context.createGain();
    const pan = engine.context.createStereoPanner();
    gain.connect(pan);

    engine.voices.set(voiceId, {
        id: voiceId,
        buffer,
        gain,
        pan,
        mixerId: 0,
        segments: [],
        position: 0,
        source: null,
        requested: false,
        rate: 1,
        loopStart: -1,
    });

    routeVoice(id, voiceId, mixerId);
    return voiceId;
}

export function routeVoice(id, voiceId, mixerId) {
    const engine = getEngine(id);
    const voice = getItem(engine.voices, voiceId);
    voice.pan.disconnect();
    voice.pan.connect(mixerId ? getItem(engine.mixers, mixerId).input : engine.context.destination);
    voice.mixerId = mixerId;
}

export function configureVoice(id, voiceId, volume, balance, rate, loopStartMs) {
    const engine = getEngine(id);
    const voice = getItem(engine.voices, voiceId);
    voice.gain.gain.value = volume;
    voice.pan.pan.value = balance;

    const duration = voice.buffer.decoded.duration;
    const loopStart = loopStartMs < 0 ? -1 : Math.min(loopStartMs / 1000, duration - 1 / voice.buffer.decoded.sampleRate);
    if (voice.rate === rate && voice.loopStart === loopStart)
        return;

    const when = engine.context.currentTime;
    const position = getPosition(voice, when);
    const reuseSource = voice.source !== null && Math.sign(voice.rate) === Math.sign(rate) && !finished(voice, position, when);
    voice.rate = rate;
    voice.loopStart = loopStart;

    if (reuseSource) {
        applySourceSettings(voice, when);
        appendSegment(voice, when, position);
    } else {
        stopSource(voice);
        voice.position = position;
        if (voice.requested)
            startSource(engine, voice, when);
    }
}

export function startVoice(id, voiceId) {
    const engine = getEngine(id);
    const voice = getItem(engine.voices, voiceId);
    if (voice.requested)
        return;

    voice.requested = true;
    startSource(engine, voice, engine.context.currentTime);
}

export function seekVoice(id, voiceId, positionMs) {
    const engine = getEngine(id);
    const voice = getItem(engine.voices, voiceId);
    stopSource(voice);
    voice.segments.length = 0;
    voice.position = Math.min(Math.max(0, positionMs / 1000), voice.buffer.decoded.duration);
    if (voice.requested)
        startSource(engine, voice, engine.context.currentTime);
}

export function stopVoice(id, voiceId) {
    const engine = getEngine(id);
    const voice = getItem(engine.voices, voiceId);
    voice.position = getPosition(voice, outputTime(engine.context));
    voice.requested = false;
    voice.segments.length = 0;
    stopSource(voice);
}

export function voicePosition(id, voiceId) {
    const engine = getEngine(id);
    const voice = getItem(engine.voices, voiceId);
    return getPosition(voice, outputTime(engine.context), true) * 1000;
}

export function voicePlaying(id, voiceId) {
    const engine = getEngine(id);
    const voice = getItem(engine.voices, voiceId);
    const now = outputTime(engine.context);
    return voice.requested && !finished(voice, getPosition(voice, now), now);
}

export function releaseVoice(id, voiceId) {
    const engine = getEngine(id);
    const voice = getItem(engine.voices, voiceId);
    stopSource(voice);
    voice.gain.disconnect();
    voice.pan.disconnect();
    engine.voices.delete(voiceId);
}

function getEngine(id) {
    return getItem(engines, id);
}

function getItem(items, id) {
    const item = items.get(id);
    if (!item)
        throw new Error(`Unknown Web Audio object ${id}`);
    return item;
}

function outputTime(context) {
    const timestamp = context.getOutputTimestamp?.();
    if (context.state !== "running" || !timestamp || timestamp.performanceTime === 0)
        return context.currentTime;

    const elapsed = Math.max(0, performance.now() - timestamp.performanceTime) / 1000;
    return Math.min(context.currentTime, timestamp.contextTime + elapsed);
}

function appendSegment(voice, when, position) {
    voice.segments.push({ when, position, rate: voice.rate, loopStart: voice.loopStart });
}

function getPosition(voice, when, discardPrevious = false) {
    if (voice.segments.length === 0)
        return voice.position;

    let index = voice.segments.length - 1;
    while (index > 0 && voice.segments[index].when > when)
        index--;

    const segment = voice.segments[index];
    if (discardPrevious && index > 0)
        voice.segments.splice(0, index);

    const duration = voice.buffer.decoded.duration;
    const position = segment.position + Math.max(0, when - segment.when) * segment.rate;
    if (segment.loopStart >= 0 && segment.rate > 0 && position >= duration)
        return segment.loopStart + (position - duration) % (duration - segment.loopStart);

    if (segment.loopStart >= 0 && segment.rate < 0 && position <= 0) {
        const end = segment.loopStart || duration;
        return end - ((-position) % end);
    }

    return Math.max(0, Math.min(position, duration));
}

function finished(voice, position, when) {
    if (voice.loopStart >= 0 || voice.rate === 0 || when < (voice.segments.at(-1)?.when ?? 0))
        return false;

    return voice.rate > 0 ? position >= voice.buffer.decoded.duration : position <= 0;
}

function applySourceSettings(voice, when) {
    const source = voice.source;
    source.playbackRate.setValueAtTime(Math.abs(voice.rate), when);
    source.loop = voice.loopStart >= 0;
    if (source.loop) {
        const duration = source.buffer.duration;
        source.loopStart = voice.rate > 0 ? voice.loopStart : duration - (voice.loopStart || duration);
        source.loopEnd = duration;
    }
}

function startSource(engine, voice, when) {
    if (voice.rate === 0) {
        appendSegment(voice, when, voice.position);
        return;
    }

    const duration = voice.buffer.decoded.duration;
    let position = voice.position;
    const reverse = voice.rate < 0;
    if (voice.loopStart >= 0 && (!reverse ? position >= duration : position <= 0))
        position = reverse ? voice.loopStart || duration : voice.loopStart;

    if ((!reverse && position >= duration) || (reverse && position <= 0)) {
        appendSegment(voice, when, position);
        return;
    }

    const source = engine.context.createBufferSource();
    source.buffer = reverse ? reversedBuffer(engine.context, voice.buffer) : voice.buffer.decoded;
    source.connect(voice.gain);
    voice.source = source;
    applySourceSettings(voice, when);
    appendSegment(voice, when, position);
    source.start(when, reverse ? duration - position : position);
}

function stopSource(voice) {
    if (voice.source === null)
        return;

    voice.source.stop();
    voice.source.disconnect();
    voice.source = null;
}

function reversedBuffer(context, buffer) {
    if (buffer.reversed)
        return buffer.reversed;

    const source = buffer.decoded;
    const reversed = context.createBuffer(source.numberOfChannels, source.length, source.sampleRate);
    for (let channel = 0; channel < source.numberOfChannels; channel++) {
        const samples = reversed.getChannelData(channel);
        samples.set(source.getChannelData(channel));
        samples.reverse();
    }
    buffer.reversed = reversed;
    return reversed;
}
