const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}

const navLinks = [...document.querySelectorAll(".links a")];
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

const observer = new IntersectionObserver((entries) => {
    const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visibleSection) return;

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${visibleSection.target.id}`
        );
    });
}, {
    rootMargin: "-20% 0px -65%",
    threshold: [0.1, 0.25, 0.5]
});

sections.forEach((section) => observer.observe(section));
