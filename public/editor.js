require.config({ paths: { vs: "/monaco/vs" } });

require(["vs/editor/editor.main"], function () {

    monaco.editor.defineTheme("dojo-light", {
        base: "vs",
        inherit: true,
        rules: [],
        colors: {
            "editor.background": "#f5f3ef",
        },
    });

    window.editor = monaco.editor.create(document.querySelector(".editor"), {
        value: "def solution():\n pass",
        language: "python",
        theme: "dojo-light",
    });
});