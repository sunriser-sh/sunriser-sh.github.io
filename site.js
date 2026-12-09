document.querySelectorAll(".copy").forEach(b => b.onclick = async () => {
  try { await navigator.clipboard.writeText(b.closest(".panel").querySelector("code").innerText); b.textContent = "Copied"; } catch { b.textContent = "Select to copy"; }
  setTimeout(() => b.textContent = "Copy", 1400);
});

// Each step has its own tabs, so a click only changes the step it is in.
document.querySelectorAll("[data-tab]").forEach(t => t.onclick = () => {
  const step = t.closest(".setup");
  step.querySelectorAll("[data-tab]").forEach(x => x.setAttribute("aria-selected", x === t));
  step.querySelectorAll("[data-panel]").forEach(p => p.hidden = p.dataset.panel !== t.dataset.tab);
});

// The sky. Day and night are the two themes, and the sun moves between them.
const root = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const night = () => root.dataset.theme === "night";
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
// A 4x4 Bayer matrix turns a smooth blend into the dots of old pixel art.
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const dot = (x, y) => bayer[(y & 3) * 4 + (x & 3)];
// The same number for the same cell every time, so stars and waves stay put.
const rand = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };

const SKY = { // from the top of the sky down to the horizon
  night: ["#0b1220", "#101a2c", "#18243c", "#232d4a", "#3a3554"].map(rgb),
  day: ["#6f8aa0", "#89a0ad", "#a9b4b3", "#d3b9a0", "#f0b98a"].map(rgb),
};
const SUN = rgb("#ff5a1f"), STAR = rgb("#fff4d6"), HULL = rgb("#0a0f16");
const BANDS = ["#ffd84a", "#ffab1a", "#ff5a1f", "#d9304a", "#7a2a58"].map(rgb); // --b1 to --b5 in style.css
const DARK = [...SKY.night].reverse(); // the same water before sunrise
const BOAT = ["....#.......", "....#...#...", "...##..##...", ".##########.", "..########.."];
const MASTS = [[8, 12, 1], [14, 7], [20, 14], [27, 8, 1], [77, 9], [84, 15, 1], [91, 8]]; // column, height, 1 for a crane
const onBoat = (x, y, bx, by) => BOAT[y - by]?.[x - bx] === "#";

let up = 0;   // how far the sun is up, 0 to 1
let tick = 0; // moves the water and the stars

// The harbour at sunrise, after Monet. 96 by 72 cells.
function painting(x, y, W, H) {
  const hz = Math.round(H * .58);
  const sky = SKY.night.map((c, i) => mix(c, SKY.day[i], up));
  const air = row => { const t = row / (hz - 1) * 4, i = Math.min(3, Math.floor(t)); return t - i > dot(x, row) ? sky[i + 1] : sky[i]; };
  const cx = Math.round(W * .64), cy = hz + 8 - 26 * up, r = 5.5; // the sun climbs out of the water
  const haze = c => mix(c, HULL, .24 + .3 * (1 - up)); // far things, darker before dawn

  if (y < hz) {
    const d = Math.hypot(x - cx, y - cy);
    if (d <= r) return SUN;
    if (d <= r + 5 && (d - r) / 5 < dot(x, y) * up) return mix(SUN, sky[4], .5);
    // Masts and cranes of the harbour, half lost in the haze.
    for (const [mx, mh, crane] of MASTS) {
      const top = hz - mh, out = x - mx;
      if (out === 0 && y >= top) return haze(air(y));
      if (crane ? out > 0 && out < 6 && out === y - top : out === 1 && y === top + 1) return haze(air(y)); // a jib, or a pennant
    }
    if ((x < 34 || x > 70) && y >= hz - 1 - (rand(x >> 2, 3) > .55)) return haze(air(y)); // low land
    if (up < .7 && y < hz - 8 && rand(x, y) > .99) {
      const bright = (.4 + .6 * rand(y, x)) * ((tick + x * 7 + y) % 9 ? 1 : .4); // some stars are faint, and they twinkle
      return mix(air(y), STAR, bright * (1 - up / .7));
    }
    return air(y);
  }

  // The water mirrors the sky, a little darker, in short strokes.
  const depth = y - hz;
  let c = mix(air(Math.max(0, hz - 1 - depth * 2)), HULL, .16);
  const stroke = rand((x + (y & 1 ? tick : 0)) >> 2, y);
  if (stroke < .16) c = mix(c, HULL, .14);
  if (stroke > .9) c = mix(c, STAR, .12);
  const risen = Math.min(1, Math.max(0, (hz - (cy - r)) / (2 * r))); // how much of the sun shows
  // The sun on the water: short strokes that thin out towards the viewer.
  if (Math.abs(x - cx) <= 1 + depth / 10 && rand(7, y + (tick >> 1)) < .7 * risen && rand(x >> 1, y) > .25 + depth * .012) c = mix(SUN, sky[4], .15);
  // Two boats. Someone is already at work.
  const fx = Math.round(W * .5);
  if ((y === hz + 3 && x >= fx && x < fx + 6) || (y === hz + 2 && x === fx + 2)) return mix(c, HULL, .32);
  const bx = Math.round(W * .28), by = hz + 10;
  const dark = up < .5; // before dawn the rower carries a lantern
  if (dark && x === bx + 5 && (y === by + 1 || (y > by + 5 && y < by + 9 && rand(3, y + tick) > .4))) return mix(STAR, SUN, .35);
  if (onBoat(x, y, bx, by)) return mix(HULL, sky[2], .12);
  if (y > by + 4 && y < by + 8 && x > bx && x < bx + 11 && rand(x >> 1, y + tick) > .5) return mix(c, HULL, .45);
  return c;
}

// The footer: the sun on the water, wide. 32 cells high.
function horizon(x, y, W, H) {
  const top = 12, cx = Math.round(W * .68), cy = top + 9 * (1 - up), r = 10.5;
  if (y < top) return Math.hypot(x - cx, y - cy) <= r ? SUN : null; // null leaves the page showing
  const t = (y - top) / (H - top) * BANDS.length, i = Math.min(BANDS.length - 1, Math.floor(t)), f = t - i;
  const j = i < BANDS.length - 1 && f > .5 && (f - .5) * 2 > dot(x, y) ? i + 1 : i; // dots where two bands meet
  let c = mix(DARK[j], BANDS[j], up);
  if (y < top + 7 && Math.abs(x - cx) <= r - 3 + (y - top) && rand(x >> 2, y + tick) > .62) c = mix(c, STAR, .55 * up);
  const bx = Math.round(W * .2 + tick * .5) % (W + 24) - 12; // the boat rows across, slowly
  if (up < .5 && x === bx + 5 && y === top + 7) return mix(STAR, SUN, .35); // the lantern
  return onBoat(x, y, bx, top + 6) ? HULL : c;
}

// Fills a canvas from a function that gives the colour of each cell.
function fill(canvas, cell) {
  const ctx = canvas.getContext("2d"), { width: W, height: H } = canvas, img = ctx.createImageData(W, H);
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) {
    const c = cell(x, y, W, H);
    if (c) { img.data[i] = c[0]; img.data[i + 1] = c[1]; img.data[i + 2] = c[2]; img.data[i + 3] = 255; }
  }
  ctx.putImageData(img, 0, 0);
}

const wide = document.querySelector(".horizon");
// ponytail: the cell count is set once. After a big resize the cells scale until the next load.
if (wide) wide.width = Math.max(64, Math.min(240, Math.round(innerWidth / 9)));
const scenes = [[document.querySelector(".scene canvas"), painting], [wide, horizon]].filter(([c]) => c);
const draw = () => scenes.forEach(([c, cell]) => fill(c, cell));

let frame;
function rise() {
  const goal = night() ? 0 : 1, from = up, t0 = performance.now();
  cancelAnimationFrame(frame);
  (function step(now) {
    const t = still ? 1 : Math.min(1, (now - t0) / 2600);
    up = from + (goal - from) * t * t * (3 - 2 * t);
    draw();
    if (t < 1) frame = requestAnimationFrame(step);
  })(t0);
}

const switches = document.querySelectorAll("[data-sky]");
const label = () => switches.forEach(b => b.title = b.ariaLabel = night() ? "Raise the sun. The page turns to day." : "Set the sun. The page turns to night.");
switches.forEach(b => b.onclick = () => {
  root.dataset.theme = night() ? "day" : "night";
  try { localStorage.theme = root.dataset.theme; } catch {}
  label();
  rise();
});
label();
rise();
if (!still) setInterval(() => { if (!document.hidden) { tick++; draw(); } }, 480);
