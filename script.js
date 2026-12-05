/* =========================================================
   1. CONTENT – add a new { ... } block to add a new section.
      The disk resizes itself to fit however many you have.
   ========================================================= */
const SECTIONS = [
  {
    name: "Anamnesis",
    font: "island-moments-latin-400-normal",
    fontWeight: 500,   // 100-900 (only works if the font file has that weight)
    fontScale: 1.8,      // size multiplier: 1 = normal, 1.2 = 20% bigger. Use it to make fonts look equally large
    preview: "assets/collection-1/preview anamnesis.png",   // image shown on the disk
    titleBg: "assets/collection-1/page prés anamnesis.png",  // slide 1: background...
    titleImg: "",     //          ...and centered title png
    texts: [                                       //          ...and its texts. Each one is EITHER:
      // page: the page (background image) the text goes over: 1 = title page, 2 = the textBg page,
      //       3, 4... = the pages of `images`. Default is 2.
      // a) a text png, same ratio as the backgrounds, laid over the whole slide (scale grows it from the center)
      // b) text written here: x / y = position in % of the slide (50, 50 = center), scale = size multiplier.
      //    Uses the collection font. Can contain simple html like <br> or <em>; "\n" starts a new line.
      {type: "subtitle", text: "Collection d’équipe", page: 3, x: 5, y: 20, color: "default", scale: 1.2 },
      {type: "text", text: "Anamnesis s’inspire des yōkai, esprits liés à la\nnature et aux objets, en traduisant leur présence\nà travers des silhouettes abstraites, légères et\norganiques. La collection évoque à la fois la\nvolatilité de ces entités et l’empreinte du temps\ngrâce à des manipulations techniques et des formes\nnaturelles. Épurée et ancrée dans une approche\nartisanale, elle met en valeur des plis travaillés et\ndes matières en fibres naturelles pour refléter une\nesthétique pure et contemplative.",
          page: 3, x: 8, y: 28, scale: 1},
      {type: "text", text: "En collaboration avec Florence Blier, Elena Salmieri, Jadève Fleurant", 
        page: 3, x: 60, y: 96, scale: 0.8 },
      {type: "text", text: "Cette collection est spécialisée dans l’artisanat.\nPour pousser cette approche jusqu’au bout,\nnous nous sommes creusé la tête afin d’utiliser\ndes tissus et des teintures 100 % naturels.\nNous avons également expérimenté des\ntechniques de plis à la main sur la soie, ainsi\nque plusieurs procédés d’impression textile.", 
        page: 5, x: 21, y: 3, scale: 1 },
    ],
    images: [                                      // slides 3+: 1-3 plain backgrounds
      "assets/collection-1/page recherche.png",
      "assets/collection-1/page recherche 2 web.png",
      "assets/collection-1/photo anamnesis.png",
      "assets/collection-1/procédés artisan anamnesis web.png",
      "assets/collection-1/modification photo anamnesis.png",
      "assets/collection-1/photo conclusion anamnesis.png",
    ],
  },
  {
    name: "Segment Iter",
    font: "impact",
    fontWeight: 400,   // 100-900 (only works if the font file has that weight)
    fontScale: 1,      // size multiplier: 1 = normal, 1.2 = 20% bigger. Use it to make fonts look equally large
    preview: "assets/collection-2/preview segment.png",
    titleBg: "assets/collection-2/page pres perso web.png",
    titleImg: "assets/collection-2/text pres perso.png",
    texts: [                                       //          ...and its texts. Each one is EITHER:
      // page: the page (background image) the text goes over: 1 = title page, 2 = the textBg page,
      //       3, 4... = the pages of `images`. Default is 2.
      // a) a text png, same ratio as the backgrounds, laid over the whole slide (scale grows it from the center)
      // b) text written here: x / y = position in % of the slide (50, 50 = center), scale = size multiplier.
      //    Uses the collection font. Can contain simple html like <br> or <em>; "\n" starts a new line.
      {type: "subtitle", text: "Collection personnelle", page: 3, x: 10, y: 5, color: "default", scale: 1.3 },
      {type: "text", text: "Segment iter capture l’idée d’une étape précise\nd’un parcours ou l’on progresse, un moment où\nl’évolution devient visible. Cette collection\nexplore ce passage en prenant ses inspirations\nde l’aérodynamisme de la Formule 1, du workwear\net du vêtement technique. Cet amalgame de\nréférences crée un univers où performance,\nfonction et structure se rencontrent.",
         page: 3, x: 16, y: 13, scale: 1.1 },
    ],
    images: [
      "assets/collection-2/perso moodboard.png",
      "assets/collection-2/explication collection personnelle web.png",
      "assets/collection-2/perso photo 1.png",
      "assets/collection-2/photo look 2 perso.png"],
  },
  {
    name: "Versa",
    font: "Strech Pro",
    fontWeight: 400,   // 100-900 (only works if the font file has that weight)
    fontScale: 0.8,      // size multiplier: 1 = normal, 1.2 = 20% bigger. Use it to make fonts look equally large
    preview: "assets/collection-3/preview versa.png",
    titleBg: "assets/collection-3/page pres advanced pattern web.png",
    titleImg: "",
    texts: [                                       //          ...and its texts. Each one is EITHER:
      // page: the page (background image) the text goes over: 1 = title page, 2 = the textBg page,
      //       3, 4... = the pages of `images`. Default is 2.
      // a) a text png, same ratio as the backgrounds, laid over the whole slide (scale grows it from the center)
      // b) text written here: x / y = position in % of the slide (50, 50 = center), scale = size multiplier.
      //    Uses the collection font. Can contain simple html like <br> or <em>; "\n" starts a new line.
      {type: "subtitle", text: "Advanced\nPattern\n&nbsp&nbsp&nbsp&nbsp&nbspVersa", page: 1, x: 60, y: 8, color: "#fff", scale: 2.2 },
      {type: "text", text: "Advanced Pattern Making est un\nprogramme offert par Ligne de Fuite,\naxé sur l’exploration de différents\nprocessus de création et\nl’expérimentation des formes et du\nmouvement dans le vêtement.\nDans ce cadre, mon objectif était de\nconcevoir une pièce, ou un look, dont\nla versatilité constituait le cœur de la\ndémarche.", 
        page: 3, x: 10, y: 3, scale: 1 },
    ],
    images: [
      "assets/collection-3/page recherche advanced pattern.png", 
      "assets/collection-3/explication advanced pattern web.png", 
      "assets/collection-3/photo advanced pattern.png"
    ],
  },
  {
    name: "À propos",
    font: "Stech Pro",
    fontWeight: 400,   // 100-900 (only works if the font file has that weight)
    fontScale: 0.8,      // size multiplier: 1 = normal, 1.2 = 20% bigger. Use it to make fonts look equally large
    preview: "assets/à propos/preview about.png",
    titleBg: "assets/à propos/à propos de moi web.webp",
    titleImg: "",
    texts: [                                       //          ...and its texts. Each one is EITHER:
      // page: the page (background image) the text goes over: 1 = title page, 2 = the textBg page,
      //       3, 4... = the pages of `images`. Default is 2.
      // a) a text png, same ratio as the backgrounds, laid over the whole slide (scale grows it from the center)
      // b) text written here: x / y = position in % of the slide (50, 50 = center), scale = size multiplier.
      //    Uses the collection font. Can contain simple html like <br> or <em>; "\n" starts a new line.
      {type: "subtitle", text: "À propos de moi:", page: 1, x: 5, y: 10, color: "default", scale: 2.2 },
      {type: "subtitle", text: "Compétences", page: 1, x: 30, y: 36, color: "default", scale: 1 },
      {type: "text", text: "- Suite Adobe (Photoshop, Illustrator,Indesign)\n \n- Clo3D\n \n- Patron\n \n- Couture", 
        page: 1, x: 31, y: 45, scale: 1 },
      {type: "subtitle", text: "QUI SUIS-JE?", page: 1, x: 50, y: 61, color: "default", scale: 1 },
      {type: "text", text: "Je suis un designer qui explore le vêtement\ncomme une forme en mouvement.\nMon travail mélange volume, mémoire et\ntension entre le brut et le construit.\nChaque pièce cherche un équilibre entre\nexpérimentation et désirabilité.", 
        page: 1, x: 52, y: 68, scale: 1 },
    ],
    images: [],
  },
];


/* =========================================================
   2. STATE – body[data-state] is "landing", "disk" or "section"
      (style.css reads it to decide what is on screen)
   ========================================================= */
const body = document.body;
const diskRing = document.getElementById("disk-ring");
const diskLabel = document.getElementById("disk-label");
const sectionEl = document.getElementById("section");
const backButton = document.getElementById("back");

let locked = false;   // stops a single scroll gesture from firing twice

function setState(state) {
  body.dataset.state = state;
  locked = true;
  setTimeout(() => (locked = false), 900);   // same length as the CSS transition
}

function goDown() {
  if (!locked && body.dataset.state === "landing") setState("disk");
}
function goUp() {
  if (!locked && body.dataset.state === "disk") setState("landing");
}

/* Scroll / swipe / keys: only landing <-> disk. Nothing scrolls past the disk. */
window.addEventListener("wheel", (e) => {
  if (e.deltaY > 20) goDown();
  if (e.deltaY < -20) goUp();
}, { passive: true });

let touchStartY = 0;
window.addEventListener("touchstart", (e) => (touchStartY = e.touches[0].clientY), { passive: true });
window.addEventListener("touchend", (e) => {
  const swipe = touchStartY - e.changedTouches[0].clientY;
  if (swipe > 50) goDown();
  if (swipe < -50) goUp();
});

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" || e.key === "PageDown") goDown();
  if (e.key === "ArrowUp" || e.key === "PageUp") goUp();
  if (e.key === "Escape" && body.dataset.state === "section") closeSection();
});

document.getElementById("scroll-hint").addEventListener("click", goDown);

/* =========================================================
   3. DISK – a slowly rotating ring, one wedge per section.
      One wedge at a time is "highlighted" (pops out):
        - the one under the mouse, if any
        - otherwise the one under a hidden indicator that turns even slower than the disk
   ========================================================= */
// radii are % of the disk's width, so 50 = the edge of the disk
const INNER_RADIUS = 29;   // wedge, normal
const OUTER_RADIUS = 50;
const POP_INNER = 27;      // wedge, highlighted: a bit bigger inwards...
const POP_OUTER = 58;      // ...and extending past the edge of the disk
const POP_ANGLE = 2;       // ...and a bit wider (degrees)
const GAP = 0.5;           // degrees of black between wedges
const OVERSIZE = 15;       // each wedge is drawn on a box this much (%) bigger on every side, so the pop-out has room

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DISK_SPEED = reducedMotion ? 0 : 6;   // degrees per second
const INDICATOR_SPEED = 9;                // degrees per second (the hidden indicator)
const INDICATOR_LIMIT = 90;                 // it sweeps between -90 (left) and +90 (right), through the top

const diskWrap = document.getElementById("disk-wrap");
const step = 360 / SECTIONS.length;         // angle taken by each wedge
const BOX = 1 + (2 * OVERSIZE) / 100;       // wedge box size relative to the disk
const CORNERS = ["top-right", "bottom-right", "bottom-left", "top-left"];   // clockwise from the top

const wedges = [];
let diskAngle = 0;        // current rotation of the disk (degrees, clockwise)
let indicatorAngle = 0;   // hidden indicator (screen degrees, 0 = top, clockwise), stays in the top half
let indicatorDirection = 1;   // 1 = clockwise, -1 = counter-clockwise
let highlighted = -1;     // index of the highlighted wedge
let focused = -1;         // wedge focused with the keyboard
let pointer = null;       // mouse position, or null
let lastTime = performance.now();

const mod = (n, m) => ((n % m) + m) % m;

// point on a circle around the disk center, as CSS percentages of the wedge box. 0 degrees = top.
function point(radius, degrees) {
  const angle = (degrees - 90) * Math.PI / 180;
  const r = radius / BOX;
  return `${50 + r * Math.cos(angle)}% ${50 + r * Math.sin(angle)}%`;
}

// ring segment centered on the top of the disk, `half` degrees to each side
function wedgeShape(half, inner, outer) {
  const steps = 12;
  const outerEdge = [], innerEdge = [];
  for (let i = 0; i <= steps; i++) {
    const degrees = -half + (2 * half * i) / steps;
    outerEdge.push(point(outer, degrees));
    innerEdge.unshift(point(inner, degrees));
  }
  return `polygon(${[...outerEdge, ...innerEdge].join(",")})`;
}

function buildDisk() {
  const half = step / 2 - GAP;
  const normalShape = wedgeShape(half, INNER_RADIUS, OUTER_RADIUS);
  const poppedShape = wedgeShape(Math.min(half + POP_ANGLE, 180), POP_INNER, POP_OUTER);
  const size = 100 + 2 * OVERSIZE;

  SECTIONS.forEach((section, i) => {
    const wedge = document.createElement("button");
    wedge.className = "wedge";
    wedge.setAttribute("aria-label", section.name);
    wedge.style.backgroundImage = `url("${section.preview}")`;
    wedge.style.left = wedge.style.top = `-${OVERSIZE}%`;
    wedge.style.width = wedge.style.height = `${size}%`;
    wedge.style.transform = `rotate(${i * step}deg)`;
    wedge.style.setProperty("--shape", normalShape);
    wedge.style.setProperty("--shape-active", poppedShape);

    wedge.addEventListener("click", () => openSection(section));
    wedge.addEventListener("focus", () => { if (wedge.matches(":focus-visible")) focused = i; });
    wedge.addEventListener("blur", () => (focused = -1));

    diskRing.appendChild(wedge);
    wedges.push(wedge);
  });
}

// which wedge is at this screen angle (0 = top, clockwise)?
function sectorAt(screenDegrees) {
  const diskDegrees = mod(screenDegrees - diskAngle + step / 2, 360);
  return Math.floor(diskDegrees / step) % SECTIONS.length;
}

// which wedge is under the mouse? (-1 for none). Done with math, not mouse events,
// because the wedges move under a still mouse.
function sectorUnderPointer() {
  if (!pointer) return -1;
  const box = diskWrap.getBoundingClientRect();
  const dx = pointer.x - (box.left + box.width / 2);
  const dy = pointer.y - (box.top + box.height / 2);
  const radius = (Math.hypot(dx, dy) / box.width) * 100;
  const index = sectorAt(Math.atan2(dx, -dy) * 180 / Math.PI);

  const popped = index === highlighted;      // the highlighted wedge is bigger
  const inner = popped ? POP_INNER : INNER_RADIUS;
  const outer = popped ? POP_OUTER : OUTER_RADIUS;
  return radius >= inner && radius <= outer ? index : -1;
}

function highlight(index) {
  if (index === highlighted) return;
  wedges[highlighted]?.classList.remove("active");
  wedges[index].classList.add("active");
  highlighted = index;
  updateLabel();
}

// show the name in the screen corner closest to the wedge's position at the moment it
// becomes highlighted. It is not called again, so the name stays put while highlighted.
// give an element a section's font: family (then the site default), weight and size
function applyFont(element, section) {
  element.style.fontFamily = section.font ? `"${section.font}", var(--font-default)` : "";
  element.style.fontWeight = section.fontWeight ?? "";
  element.style.setProperty("--font-scale", section.fontScale ?? 1);   // style.css multiplies the size by this
}

function updateLabel() {
  const corner = CORNERS[Math.floor(mod(highlighted * step + diskAngle, 360) / 90)];
  diskLabel.textContent = SECTIONS[highlighted].name;
  applyFont(diskLabel, SECTIONS[highlighted]);
  diskLabel.dataset.corner = corner;
}

// the indicator bounces between the left and right ends of the top half
function moveIndicator(seconds) {
  indicatorAngle += INDICATOR_SPEED * indicatorDirection * seconds;
  if (indicatorAngle >= INDICATOR_LIMIT) {          // reached the right: turn counter-clockwise
    indicatorAngle = INDICATOR_LIMIT;
    indicatorDirection = -1;
  } else if (indicatorAngle <= -INDICATOR_LIMIT) {  // reached the left: turn clockwise
    indicatorAngle = -INDICATOR_LIMIT;
    indicatorDirection = 1;
  }
}

function frame(now) {
  const seconds = Math.min((now - lastTime) / 1000, 0.1);
  lastTime = now;

  if (body.dataset.state !== "section") {    // the disk waits while a section is open
    diskAngle = mod(diskAngle + DISK_SPEED * seconds, 360);
    moveIndicator(seconds);
    diskRing.style.transform = `rotate(${diskAngle}deg)`;

    const hovered = sectorUnderPointer();
    highlight(hovered >= 0 ? hovered : focused >= 0 ? focused : sectorAt(indicatorAngle));
  }
  requestAnimationFrame(frame);
}

// mouse only: on touch screens the auto highlight runs and a tap opens the wedge you tap
window.addEventListener("pointermove", (e) => {
  pointer = e.pointerType === "mouse" ? { x: e.clientX, y: e.clientY } : null;
});
document.documentElement.addEventListener("mouseleave", () => (pointer = null));

/* =========================================================
   4. SECTION – title slide, text slide, then plain image slides
   ========================================================= */
function background(src) {
  return `<img class="bg" src="${src}" alt="" loading="lazy" decoding="async">`;
}

// one entry of `texts`: text written in script.js, placed over its page
function textLayer(entry) {
  const color = entry.color && entry.color !== "default" ? `; --color:${entry.color}` : "";   // only set when not "default"
  return `<p class="text-html" data-type="${entry.type ?? "text"}" style="--scale:${entry.scale ?? 1}; --x:${entry.x ?? 0}; --y:${entry.y ?? 0}${color}">${entry.text}</p>`;
}

function buildSection(section) {
  // the pages, in order: 1 = title, 2 and up = images
  const pages = [
    { bg: section.titleBg, content: section.titleImg ? `<img class="title-png" src="${section.titleImg}" alt="${section.name}">` : "" },   // no titleImg: no title png
    ...section.images.map((bg) => ({ bg })),
  ];

  return pages.map((page, i) => {
    const texts = section.texts.filter((entry) => (entry.page ?? 1) === i + 1);   // the texts for this page
    return `
    <section class="slide${texts.length ? " has-text" : ""}">
      ${background(page.bg)}
      ${page.content ?? ""}
      ${texts.map(textLayer).join("")}
    </section>`;
  }).join("");
}

function openSection(section) {
  sectionEl.innerHTML = buildSection(section);
  sectionEl.scrollTop = 0;
  sectionEl.style.setProperty("--collection-font", section.font ? `"${section.font}", var(--font-default)` : "");   // style.css: the subtitle type uses it
  applyFont(backButton, section);   // back button uses this section's font
  setState("section");
  restartAutoScroll();
}

function closeSection() {
  setState("disk");
  restartAutoScroll();   // not in a section any more, so this just stops the timer
}

/* ---------- Auto-scroll: after a while with no activity, go to the next slide ---------- */
const PLAIN_SLIDE_SECONDS = 7;    // slides without text boxes
const TEXT_SLIDE_SECONDS = 15;    // slide with text boxes (more time to read)

let autoScrollTimer;

function currentSlideIndex() {
  const middle = sectionEl.scrollTop + sectionEl.clientHeight / 2;
  return [...sectionEl.children].filter((slide) => slide.offsetTop <= middle).length - 1;
}

// (re)start the countdown for the slide we are on. Called on every bit of activity.
function restartAutoScroll() {
  clearTimeout(autoScrollTimer);
  if (body.dataset.state !== "section") return;

  const slide = sectionEl.children[currentSlideIndex()];
  const seconds = slide.classList.contains("has-text") ? TEXT_SLIDE_SECONDS : PLAIN_SLIDE_SECONDS;
  autoScrollTimer = setTimeout(scrollToNextSlide, seconds * 1000);
}

// after the last slide, loop back to the first one
function scrollToNextSlide() {
  const slides = sectionEl.children;
  const next = slides[currentSlideIndex() + 1] ?? slides[0];
  sectionEl.scrollTo({ top: next.offsetTop, behavior: reducedMotion ? "auto" : "smooth" });
}

// any activity restarts the countdown. The scroll event also fires at the end of each
// automatic scroll, which starts the countdown for the new slide.
sectionEl.addEventListener("scroll", restartAutoScroll);
["wheel", "touchstart", "keydown", "pointermove"].forEach((type) =>
  window.addEventListener(type, restartAutoScroll, { passive: true })
);

backButton.addEventListener("click", closeSection);

buildDisk();
requestAnimationFrame(frame);