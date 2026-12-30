// Shows one project in detail and lets the others be picked from a list.
const showcase = document.querySelector(".showcase");
const details = showcase.querySelectorAll(".projectTile");
const list = showcase.querySelector(".tileList");

const CYCLE_TIME = 7000; // milliseconds each project stays on screen
let current = 0;
let timer = null;
let pickedByUser = false;
let onScreen = false;

const buttons = Array.from(details, (tile, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "compactTile";
    button.textContent = tile.querySelector("h2").textContent;
    button.addEventListener("click", () => {
        show(i);
        stopCycling();
    });
    list.appendChild(button);
    return button;
});

function show(index) {
    current = index;
    details.forEach((tile, i) => tile.classList.toggle("is-active", i === index));
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", i === index));
}

function stopCycling() {
    pickedByUser = true;
    updateTimer();
}

// Cycle only while the section is visible and the visitor hasn't picked a tile
function updateTimer() {
    clearInterval(timer);
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (onScreen && !pickedByUser && !lessMotion) {
        timer = setInterval(() => show((current + 1) % details.length), CYCLE_TIME);
    }
}

showcase.querySelector(".detailStack").addEventListener("click", stopCycling);

new IntersectionObserver(entries => {
    onScreen = entries[0].isIntersecting;
    updateTimer();
}, { threshold: 0.4 }).observe(showcase);

showcase.classList.add("is-carousel");
show(0);
