// 1. Tell the loader where Monaco's files are (your /monaco route)
require.config({ paths: { vs: "/monaco/vs" } });

// 2. Load the editor code, then run this function once it's ready
require(["vs/editor/editor.main"], function () {

    // 3. Create an editor inside your div
    window.editor = monaco.editor.create(document.querySelector(".editor"), {
        value: "def solution():\n pass",
        language: "python",
    });
});