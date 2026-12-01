// Likhachov / Pathway — small behaviours only.

// 1. Diagrams draw themselves once they scroll into view.
const drawables = document.querySelectorAll(".draw");

drawables.forEach((fig) => {
  fig.querySelectorAll(".flow").forEach((path) => {
    const length = Math.ceil(path.getTotalLength());
    path.style.setProperty("--len", length);
  });
});

if ("IntersectionObserver" in window) {
  const drawObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          drawObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  drawables.forEach((fig) => drawObserver.observe(fig));
} else {
  drawables.forEach((fig) => fig.classList.add("in"));
}

// 2. Navigation marks the section you are reading.
const navLinks = [...document.querySelectorAll(".nav a, .toc a")];
const targets = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (targets.length && "IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        navLinks.forEach((link) => {
          link.setAttribute("aria-current", link.getAttribute("href") === id ? "true" : "false");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  targets.forEach((section) => navObserver.observe(section));
}
