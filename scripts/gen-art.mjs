/**
 * Generates the eight isometric service illustrations.
 * Run: node scripts/gen-art.mjs
 *
 * Outputs
 *   public/art/<name>.svg   self-contained (animation CSS embedded) -> /art/<name>.svg plays on its own
 *   src/art/<name>.svg      bare markup (no <style>) -> inlined into the service cards
 *   src/styles/art-anim.css the shared motion system used by the inlined SVGs
 *
 * Style: 2:1 isometric scenes on a rounded platform - white/blue/aqua flat fills,
 * a single navy outline, a soft ground shadow and faint guide lines.
 * Motion: each scene has its own small choreography (a-float, a-blink, a-gear,
 * a-needle, a-rise, ...). The page pauses them off-screen via `.art.hold` and
 * turns them off for prefers-reduced-motion.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_PUBLIC = join(ROOT, "public", "art");
const OUT_SRC = join(ROOT, "src", "art");
const OUT_CSS = join(ROOT, "src", "styles", "art-anim.css");
for (const d of [OUT_PUBLIC, OUT_SRC, dirname(OUT_CSS)]) mkdirSync(d, { recursive: true });

const W = 310, H = 272, OX = 155, OY = 190, Z0 = 10;
const LINE = "#17367c";
const C = {
  line: LINE,
  white: ["#ffffff", "#eef4ff", "#d7e5fc"],
  pale: ["#f7faff", "#dfeafc", "#c8daf8"],
  ghost: ["#e9f1ff", "#d5e3fa", "#bfd3f5"],
  blue: ["#4f8cff", "#2a6bf5", "#155cee"],
  deep: ["#2b63e8", "#1c4fd6", "#0e3fc4"],
  sky: ["#b3d2ff", "#93bcff", "#74a7fb"],
  aqua: ["#93e8ec", "#5cd7de", "#33bcc7"],
  sun: ["#ffe08a", "#ffcf5c", "#f5b93a"],
};

/* ── Motion system: written to src/styles/art-anim.css and embedded in the
      standalone public/art/*.svg files. Class names all start with `a-`. ── */
const ANIM_CSS = `
.art svg { display: block; width: 100%; height: auto; overflow: visible; }
.art.hold, .art.hold * { animation-play-state: paused !important; }
.a-float { animation: aFloat var(--t, 4.6s) ease-in-out var(--d, 0s) infinite; }
.a-float2 { animation: aFloatSm var(--t, 3.8s) ease-in-out var(--d, 0s) infinite; }
.a-bob { animation: aBob var(--t, 5.4s) ease-in-out var(--d, 0s) infinite; }
.a-blink { animation: aBlink var(--t, 2.6s) ease-in-out var(--d, 0s) infinite; }
.a-pulse { animation: aPulse var(--t, 3s) ease-in-out var(--d, 0s) infinite; }
.a-spark, .a-twinkle { transform-box: fill-box; transform-origin: center; animation: aTwinkle var(--t, 3.4s) ease-in-out var(--d, 0s) infinite; }
.a-pop { transform-box: fill-box; transform-origin: center; animation: aPop .85s cubic-bezier(.22, 1, .36, 1) var(--d, 0s) both; }
.a-gear { transform-origin: 0 0; animation: aSpin var(--t, 18s) linear infinite; }
.a-needle { transform-origin: var(--ox, 0px) var(--oy, 0px); animation: aSway var(--t, 4s) ease-in-out infinite; }
.a-march { animation: aMarch 2.8s linear infinite; }
.a-growbar { transform-box: fill-box; transform-origin: 50% 100%; animation: aGrow var(--t, 3.4s) cubic-bezier(.22, 1, .36, 1) var(--d, 0s) infinite; }
.a-cursorpress { transform-box: fill-box; transform-origin: 0 0; animation: aCursor 3.6s ease-in-out infinite; }
.a-click { transform-box: fill-box; transform-origin: center; opacity: 0; animation: aClick 3.6s ease-out infinite; }
.a-rise { animation: aRise var(--t, 2.8s) ease-out var(--d, 0s) infinite; }
.a-heart { transform-box: fill-box; transform-origin: center; animation: aHeart 2.6s ease-in-out infinite; }
.a-drop { animation: aDrop var(--t, 2.4s) ease-in-out infinite; }
.a-globe { transform-box: fill-box; transform-origin: center; animation: aGlobe var(--t, 7s) ease-in-out infinite; }
.a-wiggle { transform-box: fill-box; transform-origin: 50% 80%; animation: aWiggle var(--t, 4.6s) ease-in-out infinite; }
.a-hover { opacity: 0; transform: scale(.4); transform-box: fill-box; transform-origin: center; transition: opacity .35s ease, transform .55s cubic-bezier(.22, 1, .36, 1); }
.cell:hover .a-hover, .cell:focus-visible .a-hover { opacity: 1; transform: none; }
.cell:hover .a-cursorpress, .cell:hover .a-click { animation-duration: 1.3s; }
.cell:hover .a-drop { animation-duration: 1.2s; }
@keyframes aFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@keyframes aFloatSm { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2.6px); } }
@keyframes aBob { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(2.5px, -5px); } }
@keyframes aBlink { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }
@keyframes aPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@keyframes aTwinkle { 0%, 100% { opacity: .35; transform: scale(.8) rotate(0deg); } 50% { opacity: 1; transform: scale(1.12) rotate(20deg); } }
@keyframes aPop { 0% { opacity: 0; transform: translateY(7px) scale(.82); } 60% { opacity: 1; transform: translateY(-2px) scale(1.03); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes aSpin { to { transform: rotate(360deg); } }
@keyframes aSway { 0%, 100% { transform: rotate(-16deg); } 50% { transform: rotate(20deg); } }
@keyframes aMarch { to { stroke-dashoffset: -12; } }
@keyframes aGrow { 0%, 100% { transform: scaleY(.78); } 50% { transform: scaleY(1); } }
@keyframes aCursor {
  0%, 42%, 100% { transform: translate(0, 0) scale(1); }
  48% { transform: translate(1.6px, 1.6px) scale(.88); }
  54% { transform: translate(0, 0) scale(1); }
}
@keyframes aClick {
  0%, 40% { transform: scale(.25); opacity: 0; }
  45% { opacity: .85; }
  70%, 100% { transform: scale(1.9); opacity: 0; }
}
@keyframes aRise { 0% { transform: translateY(4px); opacity: 0; } 25% { opacity: 1; } 100% { transform: translateY(-22px); opacity: 0; } }
@keyframes aHeart { 0%, 100% { transform: scale(1); } 14% { transform: scale(1.15); } 28% { transform: scale(1); } 42% { transform: scale(1.1); } 56% { transform: scale(1); } }
@keyframes aDrop { 0%, 100% { transform: translateY(-2px); } 50% { transform: translateY(3.5px); } }
@keyframes aGlobe { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
@keyframes aWiggle { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
@media (prefers-reduced-motion: reduce) {
  .a-float, .a-float2, .a-bob, .a-blink, .a-pulse, .a-spark, .a-twinkle, .a-pop, .a-gear, .a-needle, .a-march, .a-growbar, .a-cursorpress, .a-click, .a-rise, .a-heart, .a-drop, .a-globe, .a-wiggle { animation: none !important; }
  .a-click, .a-rise { opacity: 0 !important; }
  .a-hover { transition: none !important; }
}
html[data-still] .art, html[data-still] .art * { animation: none !important; transition: none !important; }
`;

const r1 = (n) => Math.round(n * 10) / 10;
const P = (x, y, z) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const pts = (p) => p.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L");
const path = (p, fill, o = {}) =>
  `<path${o.cls ? ` class="${o.cls}"` : ""} d="M${pts(p)}Z" fill="${fill}"${o.stroke === null ? "" : ` stroke="${o.stroke ?? LINE}" stroke-width="${o.sw ?? 1.7}" stroke-linejoin="round"`}${o.opacity ? ` opacity="${o.opacity}"` : ""}/>`;
const line = (a, b, o = {}) =>
  `<path${o.cls ? ` class="${o.cls}"` : ""} d="M${pts([a])}L${pts([b])}" fill="none" stroke="${o.stroke ?? LINE}" stroke-width="${o.sw ?? 1.7}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}${o.opacity ? ` opacity="${o.opacity}"` : ""}/>`;
const circle = (cx, cy, r, fill, o = {}) =>
  `<circle${o.cls ? ` class="${o.cls}"${o.style ? ` style="${o.style}"` : ""}` : ""} cx="${r1(cx)}" cy="${r1(cy)}" r="${r}" fill="${fill}"${o.stroke === null ? "" : ` stroke="${o.stroke ?? LINE}" stroke-width="${o.sw ?? 1.7}"`}${o.opacity ? ` opacity="${o.opacity}"` : ""}/>`;

const wrap = (cls, inner, style = "") => `<g class="${cls}"${style ? ` style="${style}"` : ""}>${inner}</g>`;
const wrapD = (cls, inner, delay) => wrap(cls, inner, `--d:${delay}s`);

// faces of an axis-aligned box
const fTop = (x, y, z, w, d) => [P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)];
const fRight = (x, y, z, w, d, h) => [P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)];
const fLeft = (x, y, z, w, d, h) => [P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)];
// rectangles painted on the two visible vertical faces
const onLeft = (x, yF, z, w, h) => [P(x, yF, z), P(x + w, yF, z), P(x + w, yF, z + h), P(x, yF, z + h)];
const onRight = (xR, y, z, d, h) => [P(xR, y, z), P(xR, y + d, z), P(xR, y + d, z + h), P(xR, y, z + h)];

function box({ x = 0, y = 0, z = 0, w = 20, d = 20, h = 20, col = C.white, sw = 1.7 }) {
  const [t, l, rr] = col;
  return (
    path(fRight(x, y, z, w, d, h), rr, { sw }) +
    path(fLeft(x, y, z, w, d, h), l, { sw }) +
    path(fTop(x, y, z + h, w, d), t, { sw })
  );
}

// floating iso cylinder (database)
function cylinder(cx, cy, r, z0, z1, col = C.aqua, sw = 1.7) {
  const rx = r * 1.2247, ry = r * 0.7071;
  const [, y0] = P(cx, cy, 0);
  const ty = y0 - z1, by = y0 - z0; // higher z = smaller y on screen
  const L = OX + rx, R = OX - rx;
  const body = `M${r1(L)} ${r1(ty)}L${r1(L)} ${r1(by)}A${r1(rx)} ${r1(ry)} 0 0 0 ${r1(R)} ${r1(by)}L${r1(R)} ${r1(ty)}A${r1(rx)} ${r1(ry)} 0 0 1 ${r1(L)} ${r1(ty)}Z`;
  return (
    `<path d="${body}" fill="${col[1]}" stroke="${LINE}" stroke-width="${sw}" stroke-linejoin="round"/>` +
    `<ellipse cx="${OX}" cy="${r1(ty)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${col[0]}" stroke="${LINE}" stroke-width="${sw}"/>`
  );
}

// ground: soft shadow + marching dotted guides
function ground(id) {
  const shadow = [P(-62, -62, 0), P(62, -62, 0), P(62, 62, 0), P(-62, 62, 0)];
  const guide1 = [P(-88, -20, 0), P(88, 20, 0)];
  const guide2 = [P(-20, -88, 0), P(20, 88, 0)];
  let s = `<defs><radialGradient id="${id}-gs" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#dfeaff"/><stop offset="1" stop-color="#eef4ff" stop-opacity=".2"/></radialGradient></defs>`;
  s += line(guide1[0], guide1[1], { stroke: "#c9d9f2", sw: 1.4, dash: "1 5", cls: "a-march" });
  s += line(guide2[0], guide2[1], { stroke: "#c9d9f2", sw: 1.4, dash: "1 5", cls: "a-march" });
  s += path(shadow, `url(#${id}-gs)`, { stroke: null });
  return s;
}

function plus(x, y, size = 4, color = "#9fb9ea", d = 0) {
  return `<path class="a-twinkle" style="--d:${d}s" d="M${x - size} ${y}H${x + size}M${x} ${y - size}V${y + size}" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>`;
}

function star(x, y, r, fill = C.sun[1], cls = "", style = "") {
  const k = r * 0.3;
  const p = [[x, y - r], [x + k, y - k], [x + r, y], [x + k, y + k], [x, y + r], [x - k, y + k], [x - r, y], [x - k, y - k]];
  return `<path${cls ? ` class="${cls}"` : ""}${style ? ` style="${style}"` : ""} d="M${p.map(([px, py]) => `${r1(px)} ${r1(py)}`).join("L")}Z" fill="${fill}" stroke="${LINE}" stroke-width="1.4" stroke-linejoin="round"/>`;
}

// pair of sparkles that fade/scale in when the card is hovered or focused
function hoverStars(a, b) {
  return star(a[0], a[1], a[2] ?? 5.5, C.sun[1], "a-hover") + star(b[0], b[1], b[2] ?? 4, C.aqua[0], "a-hover", "transition-delay:.07s");
}

function platform() {
  let s = "";
  s += path(fTop(-48, -48, Z0, 96, 96), C.pale[0], { sw: 1.8 });
  s += path(fTop(-41, -41, Z0, 82, 82), "none", { stroke: "#c6d9f6", sw: 1.2 });
  s += path(fRight(-48, -48, 0, 96, 96, Z0), C.pale[2], { sw: 1.8 });
  s += path(fLeft(-48, -48, 0, 96, 96, Z0), C.pale[1], { sw: 1.8 });
  const p1 = P(48, -22, 5), p2 = P(48, -8, 5);
  s += `<ellipse cx="${r1(p1[0])}" cy="${r1(p1[1])}" rx="2" ry="2.6" fill="#8fb4f5"/>`;
  s += `<ellipse cx="${r1(p2[0])}" cy="${r1(p2[1])}" rx="2" ry="2.6" fill="#b9cff7"/>`;
  return s;
}

function cursor(x, y, s = 1, fill = C.deep[2]) {
  const d = `M${x} ${y}l${9 * s} ${21 * s} ${3.6 * s} ${-8.6 * s} ${9 * s} ${-2.6 * s}z`;
  return `<path d="${d}" fill="${fill}" stroke="#fff" stroke-width="${2.2 * s}" stroke-linejoin="round" paint-order="stroke"/>`;
}

function gear(r, col, teeth = 8) {
  let d = "";
  const outer = r, inner = r * 0.76;
  for (let i = 0; i < teeth * 4; i++) {
    const a0 = (i / (teeth * 4)) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / (teeth * 4)) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 4 < 2 ? outer : inner;
    const rr1 = (i + 1) % 4 < 2 ? outer : inner;
    const p0 = [Math.cos(a0) * rr, Math.sin(a0) * rr];
    const p1 = [Math.cos(a1) * rr1, Math.sin(a1) * rr1];
    d += `${i === 0 ? "M" : "L"}${r1(p0[0])} ${r1(p0[1])}L${r1(p1[0])} ${r1(p1[1])}`;
  }
  return (
    `<path d="${d}Z" fill="${col[0]}" stroke="${LINE}" stroke-width="1.7" stroke-linejoin="round"/>` +
    `<circle cx="0" cy="0" r="${r1(r * 0.34)}" fill="#fff" stroke="${LINE}" stroke-width="1.7"/>`
  );
}

function cloud(cx, cy, s, fill) {
  const d = `M${cx - 22 * s} ${cy + 8 * s}
    a${11 * s} ${11 * s} 0 0 1 ${-1 * s} ${-21 * s}
    a${14 * s} ${14 * s} 0 0 1 ${25 * s} ${-9 * s}
    a${12 * s} ${12 * s} 0 0 1 ${20 * s} ${11 * s}
    a${10 * s} ${10 * s} 0 0 1 ${-2 * s} ${19 * s}Z`;
  return `<path d="${d}" fill="${fill}" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"/>`;
}

function heart(cy0, s, fill) {
  const d = `M0 ${cy0 + 11 * s}C${-16 * s} ${cy0 - 2 * s} ${-12 * s} ${cy0 - 15 * s} 0 ${cy0 - 6 * s}C${12 * s} ${cy0 - 15 * s} ${16 * s} ${cy0 - 2 * s} 0 ${cy0 + 11 * s}Z`;
  return `<path d="${d}" fill="${fill}" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"/>`;
}

/* ────────────────────────────────────────────────────────────────
   Scenes
   ──────────────────────────────────────────────────────────────── */

// 1 ─ Frontend: floating browser window, pulsing content tiles, clicking cursor
function frontend() {
  let s = ground("fe") + platform();
  s += wrap("a-float2", box({ x: 26, y: -36, z: Z0, w: 16, d: 16, h: 16, col: C.sky }), "--t:5.2s;--d:-.6s");

  const x = -32, y = -8, w = 56, d = 6, h = 62, yF = y + d, z = Z0;
  let win = box({ x, y, z, w, d, h, col: C.white, sw: 1.8 });
  win += path(onLeft(x, yF, z + h - 9, w, 9), C.blue[2], { sw: 1.4 });
  [x + 6, x + 11, x + 16].forEach((dx, i) => {
    const [cx, cy] = P(dx, yF, z + h - 4.5);
    win += circle(cx, cy, 1.5, i === 0 ? "#fff" : "#9cc2ff", { stroke: null });
  });
  win += path(onLeft(x + 5, yF, z + 28, 24, 20), C.aqua[0], { sw: 1.3 });
  win += wrap("a-pulse", path(onLeft(x + 8, yF, z + 31, 8, 8), "#ffffff", { sw: null }), "--t:3.6s;--d:-.4s");
  win += path(onLeft(x + 18, yF, z + 31, 8, 3), "#ffffff", { sw: null, opacity: 0.85 });
  win += path(onLeft(x + 34, yF, z + 44, 17, 4), C.blue[0], { sw: 1.2 });
  win += path(onLeft(x + 34, yF, z + 36, 13, 3.4), C.sky[0], { sw: 1.2 });
  win += path(onLeft(x + 34, yF, z + 29, 15, 3.4), C.ghost[1], { sw: 1.2 });
  // three content tiles: sequential pulse like cards loading one after another
  const tileCols = [C.blue, C.aqua, C.pale];
  [0, 1, 2].forEach((i) => {
    const tx = x + 5 + i * 16.5;
    let tile = path(onLeft(tx, yF, z + 7, 13, 15), tileCols[i][0], { sw: 1.3 });
    tile += path(onLeft(tx + 3, yF, z + 18, 7, 2), "#fff", { sw: null, opacity: 0.9 });
    tile += path(onLeft(tx + 3, yF, z + 14, 5, 2), "#fff", { sw: null, opacity: 0.65 });
    win += wrap("a-pulse", tile, `--t:3.8s;--d:${(i * 0.28).toFixed(2)}s`);
  });
  s += wrap("a-float", win, "--t:5.6s");

  s += wrap("a-float2", box({ x: 10, y: 20, z: Z0, w: 15, d: 15, h: 15, col: C.aqua }), "--t:4.8s;--d:-1.6s");
  s += wrap("a-float2", box({ x: -34, y: 20, z: Z0, w: 11, d: 11, h: 11, col: C.blue }), "--t:4.2s;--d:-2.4s");

  // cursor + click ring
  const [cx, cy] = P(22, 8, 26);
  const tx = cx - 3.2, ty = cy + 5.2;
  s += `<circle class="a-click" cx="${r1(tx)}" cy="${r1(ty)}" r="6" fill="none" stroke="${C.blue[2]}" stroke-width="2"/>`;
  s += wrap("a-cursorpress", cursor(tx, ty, 0.95));

  s += plus(262, 70, 4, "#9fb9ea", 0.2);
  s += plus(38, 122, 3.5, "#9fb9ea", 1.2);
  s += hoverStars([246, 52, 6], [58, 152, 4.5]);
  return s;
}

// 2 ─ Backend: server stack with blinking LEDs, floating database, rising data packets
function backend() {
  let s = ground("be") + platform();
  const sx = -30, sy = -22, sw = 44, sd = 20;
  const unit = 17, gap = 3;
  for (let i = 0; i < 3; i++) {
    const z = Z0 + i * (unit + gap);
    s += box({ x: sx, y: sy, z, w: sw, d: sd, h: unit, col: i === 2 ? C.blue : C.white, sw: 1.7 });
    const yF = sy + sd;
    const barCol = i === 2 ? "#cfe0ff" : C.sky[0];
    s += path(onLeft(sx + 5, yF, z + 6.5, 18, 4), barCol, { sw: 1.1 });
    [sw - 16, sw - 10, sw - 4].forEach((dx, n) => {
      const [X, Y] = P(sx + dx, yF, z + 8.5);
      const col = i === 2 ? (n === 0 ? "#8ff2f5" : "#fff") : n === 0 ? C.aqua[2] : n === 1 ? C.blue[0] : C.sky[1];
      s += circle(X, Y, 1.7, col, { stroke: null, cls: "a-blink", style: `--t:${(2.2 + n * 0.5).toFixed(1)}s;--d:${(i * 0.35 + n * 0.4).toFixed(2)}s` });
    });
    for (let v = 0; v < 2; v++) {
      s += path(onRight(sx + sw, sy + 5 + v * 6.5, z + 6, 4, 4), i === 2 ? C.deep[2] : C.ghost[1], { sw: null });
    }
  }
  // database cylinder, floating gently
  let db = cylinder(24, 24, 15, Z0, Z0 + 46, C.aqua);
  [Z0 + 15, Z0 + 30].forEach((z) => {
    const [X, Y] = P(24, 24, z);
    db += `<path d="M${r1(X - 18.4)} ${r1(Y)}A18.4 10.6 0 0 0 ${r1(X + 18.4)} ${r1(Y)}" fill="none" stroke="${LINE}" stroke-width="1.4" stroke-linecap="round"/>`;
  });
  s += wrap("a-float2", db, "--t:5s;--d:-.9s");
  // rising data packets above the database
  const [tx, ty] = P(24, 24, Z0 + 46);
  [[-8, -3, 0], [1, -5, 0.55], [8, -1, 1.1]].forEach(([dx, dy, d]) => {
    s += `<circle class="a-rise" style="--t:2.8s;--d:${d}s" cx="${r1(tx + dx)}" cy="${r1(ty + dy)}" r="2.1" fill="${C.aqua[0]}" stroke="${LINE}" stroke-width="1.2"/>`;
  });
  s += wrap("a-float2", box({ x: -32, y: 22, z: Z0, w: 15, d: 15, h: 15, col: C.blue }), "--t:4.4s;--d:-1.8s");
  s += plus(258, 92, 4, "#9fb9ea", 0.4);
  s += plus(42, 96, 3.5, "#9fb9ea", 1.5);
  s += hoverStars([250, 128, 5.5], [52, 70, 4.5]);
  return s;
}

// 3 ─ WordPress / CMS: editor window, pulsing tiles, spinning gear, popping content card
function wordpress() {
  let s = ground("wp") + platform();
  const x = -30, y = -14, w = 50, d = 6, h = 64, yF = y + d, z = Z0;
  s += box({ x, y, z, w, d, h, col: C.white, sw: 1.8 });
  s += path(onLeft(x, yF, z + h - 10, w, 10), C.blue[2], { sw: 1.4 });
  s += path(onLeft(x + 5, yF, z + h - 6.5, 14, 3), "#fff", { sw: null, opacity: 0.95 });
  // publish button blinks like a live status
  s += wrap("a-blink", path(onLeft(x + 39, yF, z + h - 7.5, 6, 5), C.aqua[0], { sw: null }), "--t:3s;--d:-.2s");
  s += path(onLeft(x + 5, yF, z + 43, 22, 5), LINE, { sw: null, opacity: 0.85 });
  s += path(onLeft(x + 5, yF, z + 35, 38, 3.2), C.ghost[1], { sw: 1.1 });
  s += path(onLeft(x + 5, yF, z + 29, 33, 3.2), C.ghost[1], { sw: 1.1 });
  s += path(onLeft(x + 5, yF, z + 23, 36, 3.2), C.ghost[1], { sw: 1.1 });
  // media tiles pulse in sequence
  s += wrap("a-pulse", path(onLeft(x + 5, yF, z + 4, 14, 14), C.aqua[0], { sw: 1.2 }), "--t:3.8s;--d:0s");
  s += wrap("a-pulse", path(onLeft(x + 22, yF, z + 4, 10, 14), C.sky[0], { sw: 1.2 }), "--t:3.8s;--d:.26s");
  s += wrap("a-pulse", path(onLeft(x + 35, yF, z + 4, 10, 14), C.ghost[1], { sw: 1.2 }), "--t:3.8s;--d:.52s");

  // front content card floats in
  const cx0 = 4, cy0 = 16, cF = cy0 + 6;
  let card = box({ x: cx0, y: cy0, z: Z0, w: 32, d: 6, h: 24, col: C.pale, sw: 1.6 });
  card += path(onLeft(cx0 + 4, cF, Z0 + 16, 16, 4), C.blue[0], { sw: null });
  card += path(onLeft(cx0 + 4, cF, Z0 + 10, 24, 3), C.sky[0], { sw: null });
  card += path(onLeft(cx0 + 4, cF, Z0 + 5, 20, 3), C.sky[0], { sw: null });
  s += wrap("a-float2", wrapD("a-pop", card, 0.25), "--t:4.6s;--d:-.8s");

  // floating gear: rotates around its own centre, pops in on reveal
  const [gx, gy] = P(28, -10, 78);
  s += `<g transform="translate(${r1(gx)} ${r1(gy)})">` + wrap("a-gear", wrapD("a-pop", gear(13, C.aqua), 0.3), "--t:18s") + `</g>`;
  s += wrap("a-float2", box({ x: -34, y: 22, z: Z0, w: 14, d: 14, h: 14, col: C.blue }), "--t:4.2s;--d:-1.4s");
  s += plus(264, 82, 4, "#9fb9ea", 0.5);
  s += plus(36, 104, 3.5, "#9fb9ea", 1.4);
  s += hoverStars([246, 52, 6], [62, 164, 4.5]);
  return s;
}

// 4 ─ Hosting: server rack with blinking LEDs, bobbing cloud, bouncing download arrow
function hosting() {
  let s = ground("ho") + platform();
  const x = -30, y = -14, w = 36, d = 24, h = 68, yF = y + d;
  s += box({ x, y, z: Z0, w, d, h, col: C.white, sw: 1.8 });
  for (let i = 0; i < 3; i++) {
    const z = Z0 + 6 + i * 20;
    s += path(onLeft(x + 5, yF, z, 26, 15), i === 0 ? C.blue[2] : C.ghost[0], { sw: 1.4 });
    s += path(onLeft(x + 9, yF, z + 9, 10, 3), i === 0 ? "#bcd6ff" : C.sky[0], { sw: null });
    [24, 20, 16].forEach((dx, n) => {
      const [X, Y] = P(x + dx, yF, z + 5);
      const col = i === 0 ? (n === 0 ? "#8ff2f5" : "#fff") : n === 0 ? C.aqua[2] : C.sky[1];
      s += circle(X, Y, 1.5, col, { stroke: null, cls: "a-blink", style: `--t:${(2.4 + i * 0.3).toFixed(1)}s;--d:${(i * 0.3 + n * 0.42).toFixed(2)}s` });
    });
  }
  s += wrap("a-float2", box({ x: -34, y: 22, z: Z0, w: 16, d: 16, h: 16, col: C.blue }), "--t:4.6s;--d:-1.2s");

  // cloud bobs, pops in
  const [cx, cy] = P(22, -6, 86);
  const cloudG = cloud(cx + 4, cy - 2, 1.0, C.blue[0]) + cloud(cx, cy, 1.0, "#ffffff");
  s += wrap("a-bob", wrapD("a-pop", cloudG, 0.2), "--t:5.6s");
  // download arrow drops
  const [ax, ay] = P(28, 6, 70);
  const arrow = `<path d="M${r1(ax)} ${r1(ay - 6)}V${r1(ay + 4)}M${r1(ax - 4.5)} ${r1(ay)}L${r1(ax)} ${r1(ay + 4.5)}L${r1(ax + 4.5)} ${r1(ay)}" fill="none" stroke="${C.blue[2]}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += wrap("a-drop", arrow, "--t:2.4s");

  s += plus(264, 96, 4, "#9fb9ea", 0.3);
  s += plus(38, 100, 3.5, "#9fb9ea", 1.3);
  s += hoverStars([238, 50, 6], [74, 150, 4.5]);
  return s;
}

// 5 ─ Performance: swinging gauge needle, growing bars, floating bolt
function speed() {
  let s = ground("sp") + platform();
  const x = -30, y = -8, w = 46, d = 6, h = 58, yF = y + d, z = Z0;
  s += box({ x, y, z, w, d, h, col: C.white, sw: 1.8 });
  const arcPts = [];
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI * (1 - i / 14);
    arcPts.push(P(x + w / 2 + Math.cos(a) * 17, yF, z + 28 + Math.sin(a) * 16));
  }
  s += `<path d="M${pts(arcPts)}" fill="none" stroke="${C.ghost[1]}" stroke-width="5" stroke-linecap="round"/>`;
  const arcPts2 = [];
  for (let i = 0; i <= 9; i++) {
    const a = Math.PI * (1 - i / 9);
    arcPts2.push(P(x + w / 2 + Math.cos(a) * 17, yF, z + 28 + Math.sin(a) * 16));
  }
  s += `<path class="a-blink" style="--t:3.4s" d="M${pts(arcPts2)}" fill="none" stroke="${C.blue[2]}" stroke-width="5" stroke-linecap="round"/>`;
  // needle swings around its hub
  const needle = P(x + w / 2 + Math.cos(Math.PI * 0.28) * 12, yF, z + 28 + Math.sin(Math.PI * 0.28) * 11);
  const base = P(x + w / 2, yF, z + 28);
  s += wrap("a-needle", line(base, needle, { stroke: C.deep[2], sw: 3 }), `--ox:${r1(base[0])}px;--oy:${r1(base[1])}px;--t:4.2s`);
  s += circle(base[0], base[1], 4.2, "#fff");
  s += circle(base[0] + 0.2, base[1], 1.8, C.deep[2], { stroke: null });
  s += path(onLeft(x + 12, yF, z + 6, 22, 3.4), C.sky[0], { sw: null });

  // rising bars grow one after another
  const bx = 8, by = 22;
  [
    { dx: 0, h: 16, col: C.sky },
    { dx: 11, h: 26, col: C.blue },
    { dx: 22, h: 38, col: C.aqua },
  ].forEach((b, i) => {
    s += wrap("a-growbar", box({ x: bx + b.dx, y: by, z: Z0, w: 9, d: 9, h: b.h, col: b.col, sw: 1.6 }), `--t:3.6s;--d:${(i * 0.22).toFixed(2)}s`);
  });

  // bolt floats and pops in
  const [lx, ly] = P(30, -10, 86);
  const bolt = `<path d="M${r1(lx + 3)} ${r1(ly - 18)}L${r1(lx - 11)} ${r1(ly + 1)}H${r1(lx - 1)}L${r1(lx - 4)} ${r1(ly + 18)}L${r1(lx + 11)} ${r1(ly - 2)}H${r1(lx + 1)}Z" fill="${C.sun[1]}" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"/>`;
  s += wrap("a-float", wrapD("a-pop", bolt, 0.25), "--t:4.8s;--d:-.8s");

  s += wrap("a-float2", box({ x: -34, y: 22, z: Z0, w: 12, d: 12, h: 12, col: C.blue }), "--t:4.2s;--d:-1.6s");
  s += plus(262, 84, 4, "#9fb9ea", 0.2);
  s += plus(38, 96, 3.5, "#9fb9ea", 1.1);
  s += hoverStars([246, 52, 6], [70, 150, 4.5]);
  return s;
}

// 6 ─ Support: floating chat bubbles with typing dots, heart beating
function support() {
  let s = ground("su") + platform();
  // back bubble (white) with typing dots
  const x = -34, y = -16, w = 42, d = 6, h = 30, z = Z0 + 20, yF = y + d;
  let b1 = box({ x, y, z, w, d, h, col: C.white, sw: 1.8 });
  [0, 1, 2].forEach((i) => {
    const [dx, dy] = P(x + 11 + i * 9, yF, z + 15);
    b1 += circle(dx, dy, 2.6, i === 1 ? C.aqua[2] : C.blue[0], { stroke: null, cls: "a-blink", style: `--t:1.8s;--d:${(i * 0.24).toFixed(2)}s` });
  });
  b1 += path([P(x + 6, yF, z), P(x + 15, yF, z), P(x + 5, yF, z - 7)], C.white[0], { sw: 1.8 });
  s += wrap("a-float2", b1, "--t:5.2s;--d:-.5s");

  // front bubble (blue)
  const x2 = -6, y2 = 14, w2 = 40, d2 = 6, h2 = 24, z2 = Z0 + 4, yF2 = y2 + d2;
  let b2 = box({ x: x2, y: y2, z: z2, w: w2, d: d2, h: h2, col: C.blue, sw: 1.8 });
  b2 += path(onLeft(x2 + 6, yF2, z2 + 14, 24, 3.2), "#fff", { sw: null, opacity: 0.95 });
  b2 += path(onLeft(x2 + 6, yF2, z2 + 8, 16, 3.2), "#cfe0ff", { sw: null, opacity: 0.9 });
  b2 += path([P(x2 + w2 - 14, yF2, z2), P(x2 + w2 - 5, yF2, z2), P(x2 + w2 - 5, yF2, z2 - 6)], C.blue[2], { sw: 1.8 });
  s += wrap("a-float", b2, "--t:4.4s;--d:-1.2s");

  // beating heart badge
  const [hx, hy] = P(26, -12, 82);
  s += `<g transform="translate(${r1(hx)} ${r1(hy)})">` + wrap("a-heart", heart(0, 1.15, C.aqua[0])) + `</g>`;

  s += wrap("a-float2", box({ x: 26, y: -36, z: Z0, w: 14, d: 14, h: 14, col: C.aqua }), "--t:5s;--d:-1.4s");
  s += plus(260, 92, 4, "#9fb9ea", 0.4);
  s += plus(40, 100, 3.5, "#9fb9ea", 1.3);
  s += hoverStars([250, 46, 6], [64, 168, 4.5]);
  return s;
}

// 7 ─ Product: stacked cubes, aqua block levitating, twinkling spark
function product() {
  let s = ground("pr") + platform();
  // back pale tower
  let tower = box({ x: 6, y: -30, z: Z0, w: 22, d: 22, h: 32, col: C.pale });
  tower += path(onLeft(11, -8, Z0 + 20, 11, 3.4), C.sky[0], { sw: null });
  tower += path(onLeft(11, -8, Z0 + 13, 8, 3.4), C.ghost[1], { sw: null });
  s += wrap("a-float2", tower, "--t:5.4s;--d:-.5s");
  // blue base cube
  s += box({ x: -34, y: -14, z: Z0, w: 30, d: 30, h: 28, col: C.blue });
  s += path(onLeft(-27, 16, Z0 + 15, 16, 3.6), "#cfe0ff", { sw: null, opacity: 0.9 });
  s += path(onLeft(-27, 16, Z0 + 8, 10, 3.6), "#cfe0ff", { sw: null, opacity: 0.6 });
  // aqua cube levitates above the blue one
  s += wrap("a-float", box({ x: -27, y: -8, z: Z0 + 28 + 4, w: 17, d: 17, h: 17, col: C.aqua }), "--t:4.2s;--d:-.6s");
  // white cube front-right, with blinking detail bars
  let white = box({ x: 2, y: 12, z: Z0, w: 24, d: 24, h: 24, col: C.white });
  white += wrap("a-blink", path(onLeft(8, 36, Z0 + 14, 12, 3.4), C.blue[0], { sw: null }), "--t:3.4s;--d:-.3s");
  white += path(onLeft(8, 36, Z0 + 8, 8, 3.4), C.ghost[1], { sw: null });
  s += white;
  s += wrap("a-float2", box({ x: -34, y: 22, z: Z0, w: 12, d: 12, h: 12, col: C.sky }), "--t:4.6s;--d:-1.7s");

  // spark
  const [sx, sy] = P(26, -12, 80);
  s += wrap("a-spark", star(sx, sy, 9, C.sun[1]), "--t:3.8s");
  s += plus(260, 94, 4, "#9fb9ea", 0.4);
  s += plus(40, 98, 3.5, "#9fb9ea", 1.2);
  s += hoverStars([244, 58, 6], [72, 150, 4.5]);
  return s;
}

// 8 ─ Domains / DNS: rocking globe, popping shield, wiggling envelope
function dns() {
  let s = ground("dn") + platform();
  s += wrap("a-float2", box({ x: 24, y: -34, z: Z0, w: 14, d: 14, h: 14, col: C.blue }), "--t:5s;--d:-.7s");

  // globe badge
  const [gx, gy] = P(-2, 2, 62);
  const R = 36;
  let gl = `<defs><clipPath id="dn-gc"><circle cx="${r1(gx)}" cy="${r1(gy)}" r="${R}"/></clipPath></defs>`;
  gl += `<circle cx="${r1(gx)}" cy="${r1(gy)}" r="${R}" fill="${C.sky[0]}" stroke="${LINE}" stroke-width="1.9"/>`;
  gl += `<g clip-path="url(#dn-gc)" fill="none" stroke="${C.blue[1]}" stroke-width="1.5" opacity=".75">`;
  gl += `<ellipse cx="${r1(gx)}" cy="${r1(gy)}" rx="${R * 0.62}" ry="${R}"/>`;
  gl += `<ellipse cx="${r1(gx)}" cy="${r1(gy)}" rx="${R * 0.24}" ry="${R}"/>`;
  gl += `<path d="M${r1(gx - R)} ${r1(gy)}H${r1(gx + R)}"/>`;
  gl += `<path d="M${r1(gx - R * 0.92)} ${r1(gy - R * 0.5)}H${r1(gx + R * 0.92)}"/>`;
  gl += `<path d="M${r1(gx - R * 0.92)} ${r1(gy + R * 0.5)}H${r1(gx + R * 0.92)}"/>`;
  gl += `</g>`;
  gl += `<ellipse cx="${r1(gx - 12)}" cy="${r1(gy - 16)}" rx="11" ry="6" fill="#fff" opacity=".45" transform="rotate(-25 ${r1(gx - 12)} ${r1(gy - 16)})"/>`;
  s += wrap("a-globe", wrapD("a-pop", gl, 0.1), "--t:7s");

  // shield badge floats and pops in
  const [sx, sy] = [gx + 30, gy + 26];
  const shield =
    `<path d="M${r1(sx)} ${r1(sy - 20)}l16 5.6v11.2c0 9.4-6.4 17.4-16 20.6-9.6-3.2-16-11.2-16-20.6V${r1(sy - 14.4)}z" fill="#fff" stroke="${LINE}" stroke-width="1.9" stroke-linejoin="round"/>` +
    `<path d="M${r1(sx - 6.4)} ${r1(sy + 1)}l4.8 4.8 8.6-9" fill="none" stroke="${C.blue[2]}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += wrap("a-float2", wrapD("a-pop", shield, 0.35), "--t:4.8s;--d:-1.1s");

  // envelope wiggles
  const ex = -24, ey = 18, ez = Z0, ef = ey + 6;
  let env = box({ x: ex, y: ey, z: ez, w: 24, d: 6, h: 16, col: C.aqua, sw: 1.7 });
  env += `<path d="M${pts([P(ex + 2, ef, ez + 13)])}L${pts([P(ex + 12, ef, ez + 7)])}L${pts([P(ex + 22, ef, ez + 13)])}" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += wrap("a-wiggle", env, "--t:4.8s");

  s += plus(262, 86, 4, "#9fb9ea", 0.3);
  s += plus(38, 100, 3.5, "#9fb9ea", 1.2);
  s += hoverStars([242, 44, 6], [64, 170, 4.5]);
  return s;
}

const scenes = { frontend, backend, wordpress, hosting, speed, support, product, dns };

for (const [name, fn] of Object.entries(scenes)) {
  const inner = fn();
  const open = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-hidden="true">`;
  const inlineSvg = `${open}${inner}</svg>\n`;
  const standalone = `${open}<style>${ANIM_CSS}</style>${inner}</svg>\n`;
  writeFileSync(join(OUT_SRC, `${name}.svg`), inlineSvg);
  writeFileSync(join(OUT_PUBLIC, `${name}.svg`), standalone);
  console.log(`${name}.svg  inline ${(inlineSvg.length / 1024).toFixed(1)} KB  |  standalone ${(standalone.length / 1024).toFixed(1)} KB`);
}
writeFileSync(OUT_CSS, ANIM_CSS.trimStart());
console.log(`art-anim.css  ${(ANIM_CSS.length / 1024).toFixed(1)} KB`);
