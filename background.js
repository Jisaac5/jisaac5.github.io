// Shifts the section backgrounds a little as the mouse moves.
window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse") return;

    // -1 at the left/top edge of the window, 1 at the right/bottom edge
    const x = event.clientX / window.innerWidth * 2 - 1;
    const y = event.clientY / window.innerHeight * 2 - 1;

    document.documentElement.style.setProperty("--mouse-x", x.toFixed(3));
    document.documentElement.style.setProperty("--mouse-y", y.toFixed(3));
});
