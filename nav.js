// Highlights the nav link for whichever section is in the middle of the screen.
const links = document.querySelectorAll('.globalHeader a[href^="#"]');
const sections = Array.from(links, link => document.querySelector(link.getAttribute("href")));

function highlightCurrentSection() {
    const middle = window.innerHeight / 2;
    let current = 0;

    // The current section is the last one whose top has passed the middle
    sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= middle) current = i;
    });

    links.forEach((link, i) => {
        if (i === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    });
}

window.addEventListener("scroll", highlightCurrentSection, { passive: true });
window.addEventListener("resize", highlightCurrentSection);
window.addEventListener("load", highlightCurrentSection);
highlightCurrentSection();
