export function bindInput(canvas) {
    const abort = new AbortController();
    const options = { signal: abort.signal };
    let events = [];
    let textInput;
    let textMode;
    let composing = false;

    const listen = (target, name, listener, extra = {}) =>
        target.addEventListener(name, listener, { ...options, ...extra });

    function position(event) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
        };
    }

    function bindKeyboard(target, nativeText) {
        listen(target, "keyup", event => events.push({ type: "key", code: event.code, pressed: false }));
        listen(target, "keydown", event => {
            if (nativeText) {
                if (composing || event.isComposing || event.key === "Process")
                    return;

                const paste = (event.ctrlKey || event.metaKey) && event.code === "KeyV";
                const altGraph = event.getModifierState("AltGraph");
                const ordinaryText = !event.metaKey && (!event.ctrlKey || altGraph)
                    && ([...event.key].length === 1 || event.key === "Dead");
                if (paste || ordinaryText)
                    return;
            }

            if (!event.repeat)
                events.push({ type: "key", code: event.code, pressed: true });

            // The game handles editing and navigation keys. Leave browser shortcuts available.
            if (!event.ctrlKey && !event.metaKey && !event.altKey && event.code !== "Tab")
                event.preventDefault();
        });
    }

    bindKeyboard(canvas, false);

    const touches = new Set();
    const mouseButtons = new Set();

    function releaseAll() {
        touches.clear();
        mouseButtons.clear();
        events.push({ type: "release" });
    }

    function onBlur(event) {
        if (event.relatedTarget !== canvas && event.relatedTarget !== textInput)
            releaseAll();
    }

    listen(canvas, "blur", onBlur);
    listen(window, "blur", releaseAll);
    listen(document, "visibilitychange", () => {
        if (document.hidden)
            releaseAll();
    });
    listen(canvas, "contextmenu", event => event.preventDefault());

    function touch(event, active) {
        events.push({ type: "touch", id: event.pointerId, pressed: active, ...position(event) });
    }

    listen(canvas, "pointerdown", event => {
        (textMode ? textInput : canvas).focus({ preventScroll: true });
        canvas.setPointerCapture(event.pointerId);

        if (event.pointerType === "touch") {
            event.preventDefault();
            touches.add(event.pointerId);
            touch(event, true);
        }
    });

    listen(canvas, "pointermove", event => {
        if (event.pointerType === "touch") {
            if (touches.has(event.pointerId))
                touch(event, true);
        } else {
            events.push({ type: "move", ...position(event) });
        }
    });

    for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
        listen(canvas, name, event => {
            if (touches.delete(event.pointerId))
                touch(event, false);
            else if (event.pointerType !== "touch" && name === "pointercancel")
                releaseAll();
        });
    }

    listen(canvas, "mousedown", event => {
        mouseButtons.add(event.button);
        events.push({ type: "move", ...position(event) });
        events.push({ type: "button", id: event.button, pressed: true });
    });

    listen(window, "mouseup", event => {
        if (mouseButtons.delete(event.button)) {
            events.push({ type: "move", ...position(event) });
            events.push({ type: "button", id: event.button, pressed: false });
        }
    });

    listen(canvas, "wheel", event => {
        const mode = event.deltaMode;
        const precise = mode === WheelEvent.DOM_DELTA_PIXEL;
        const scale = precise ? 1 / 100 : mode === WheelEvent.DOM_DELTA_PAGE ? canvas.height / 100 : 1;
        events.push({ type: "wheel", x: event.deltaX * scale, y: -event.deltaY * scale, precise });
        event.preventDefault();
    }, { passive: false });

    function createTextInput() {
        const field = document.createElement("input");
        field.className = "game-text-input";
        field.tabIndex = -1;
        field.autocomplete = "off";
        field.spellcheck = false;
        field.setAttribute("aria-label", "Game text input");
        bindKeyboard(field, true);
        listen(field, "blur", onBlur);
        listen(field, "compositionstart", () => { composing = true; });
        listen(field, "compositionupdate", event => {
            if (composing)
                events.push({ type: "composition", text: event.data });
        });
        listen(field, "compositionend", event => {
            if (composing)
                events.push({ type: "composition-end", text: event.data });
            composing = false;
            field.value = "";
        });
        listen(field, "beforeinput", event => {
            if (composing || event.isComposing)
                return;

            // Software keyboards can send an edit without a physical key event.
            const code = { deleteContentBackward: "Backspace", deleteContentForward: "Delete", insertLineBreak: "Enter" }[event.inputType];
            if (code) {
                event.preventDefault();
                events.push({ type: "key", code, pressed: true }, { type: "key", code, pressed: false });
            }
        });
        listen(field, "input", event => {
            if (composing || event.isComposing)
                return;

            if (field.value && event.inputType !== "insertCompositionText" && event.inputType !== "insertFromComposition")
                events.push({ type: "text", text: field.value });

            field.value = "";
        });
        document.body.append(field);
        return field;
    }

    function configureTextInput(mode, password, autoCapitalise, x, y) {
        if (abort.signal.aborted)
            return;

        const wasActive = textMode != null;
        textMode = mode;
        if (!mode) {
            if (wasActive) {
                composing = false;
                textInput.value = "";
                if (document.activeElement === textInput)
                    canvas.focus({ preventScroll: true });
                textInput.hidden = true;
            }
            return;
        }

        textInput ??= createTextInput();
        textInput.hidden = false;
        textInput.inputMode = mode;
        const type = password ? "password" : "text";
        if (textInput.type !== type)
            textInput.type = type;
        textInput.autocapitalize = autoCapitalise ? "sentences" : "off";
        const rect = canvas.getBoundingClientRect();
        textInput.style.left = `${rect.left + x}px`;
        textInput.style.top = `${rect.top + y}px`;
        if (!wasActive)
            textInput.focus({ preventScroll: true });
    }

    function resetTextComposition() {
        if (!composing)
            return;

        composing = false;
        if (document.activeElement === textInput) {
            textInput.blur();
            textInput.value = "";
            textInput.focus({ preventScroll: true });
        }
    }

    return {
        configureTextInput,
        resetTextComposition,
        drain() {
            const pending = events;
            events = [];
            return pending;
        },
        stop() {
            abort.abort();
            textInput?.remove();
        },
    };
}
