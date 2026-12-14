window.osuBrowser = {
    inspectCanvas(id, probeContext) {
        const canvas = document.getElementById(id);

        if (!canvas)
            return ["Unavailable", "Canvas missing"];

        canvas.width = Math.max(1, canvas.clientWidth);
        canvas.height = Math.max(1, canvas.clientHeight);

        if (!probeContext)
            return ["Initializing WebGL2", `${canvas.width}x${canvas.height}`];

        const gl = canvas.getContext("webgl2");

        if (!gl)
            return ["WebGL2 unavailable", `${canvas.width}x${canvas.height}`];

        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0.08, 0.09, 0.13, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        return [
            `WebGL2 (${gl.getParameter(gl.VERSION)})`,
            `${canvas.width}x${canvas.height}`
        ];
    }
};
