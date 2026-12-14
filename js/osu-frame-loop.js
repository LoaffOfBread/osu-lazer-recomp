import { bindInput } from "./osu-input.js";

export function startFrameLoop(canvasSelector, tick) {
    const canvas = document.querySelector(canvasSelector);
    if (!canvas)
        throw new Error(`Could not find the game canvas ${canvasSelector}.`);

    const input = bindInput(canvas);
    let running = true;
    let request = requestAnimationFrame(frame);

    function frame() {
        if (!running)
            return;

        try {
            const width = Math.max(1, canvas.clientWidth);
            const height = Math.max(1, canvas.clientHeight);
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
            }

            const events = input.drain();
            const shouldContinue = tick(events.length ? JSON.stringify(events) : null, width, height);
            if (running && shouldContinue) {
                request = requestAnimationFrame(frame);
                return;
            }
        } catch (error) {
            if (running)
                console.error("osu!framework frame failed:", error);
        }

        stop();
    }

    function stop() {
        if (!running)
            return;

        running = false;
        cancelAnimationFrame(request);
        input.stop();
        tick = null;
    }

    return {
        stop,
        configureTextInput: input.configureTextInput,
        resetTextComposition: input.resetTextComposition,
    };
}

export function stopFrameLoop(loop) {
    loop.stop();
}

export function configureTextInput(loop, ...configuration) {
    loop.configureTextInput(...configuration);
}

export function resetTextComposition(loop) {
    loop.resetTextComposition();
}
