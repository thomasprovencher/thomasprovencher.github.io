const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- The disk ----------
   While the disk page scrolls into view, the disk grows and spins into place.
   progress: 0 = page just entering at the bottom of the screen, 1 = page fills the screen. */
const disk = document.querySelector(".disk");
const diskPage = document.querySelector(".disk-page");

function updateDisk() {
  let progress = 1;
  if (!reducedMotion.matches) {
    const raw = 1 - diskPage.getBoundingClientRect().top / window.innerHeight;
    const clamped = Math.min(Math.max(raw, 0), 1);
    progress = 1 - Math.pow(1 - clamped, 3); // ease out: fast at first, settles at the end
  }
  disk.style.setProperty("--scale", 0.3 + 0.7 * progress);
  disk.style.setProperty("--spin", (progress - 1) * 140 + "deg");
}

window.addEventListener("scroll", updateDisk, { passive: true });
window.addEventListener("resize", updateDisk);
updateDisk();

/* ---------- Where am I? ----------
   Tracks the screen-sized "stops" (landing, disk page, every spread)
   so the arrow keys know where to go, and highlights the current section in the links. */
const stops = [...document.querySelectorAll(".landing, .disk-page, .chapter .spread")];
const sectionLinks = [...document.querySelectorAll(".section-links ul a")];
let currentIndex = 0;

function highlightSection(sectionId) {
  sectionLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + sectionId);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      currentIndex = stops.indexOf(entry.target);
      const chapter = entry.target.closest(".chapter");
      highlightSection(chapter ? chapter.id : "");
    });
  },
  { rootMargin: "-50% 0px -50% 0px" } // a thin band at the vertical centre of the screen
);

stops.forEach((stop) => observer.observe(stop));

/* ---------- Arrow keys ---------- */
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  let target;
  if (event.key === "ArrowRight") target = stops[currentIndex + 1];
  if (event.key === "ArrowLeft") target = stops[currentIndex - 1];
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
});

/* ---------- Touch screens have no hover ----------
   Tapping a section's images shows the section links for a few seconds. */
let hideTimer;

document.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch" || !event.target.closest(".chapter .spread")) return;

  document.body.classList.add("links-visible");
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => document.body.classList.remove("links-visible"), 4000);
});
