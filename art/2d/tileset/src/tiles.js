"use strict";
// Kyat Ywar village tileset. Ground tiles are painted per pixel from tileable value noise (period = 64 px), so every
// tile wraps seamlessly; terrain transitions use the same noise, so edges match between neighbours. Buildings and props
// are vector drawings in the same style as the characters (soft top-left light, thin dark outline, neutral lighting).
(() => {
const T = 64, LINE = "#1b1512", PI = Math.PI, TAU = 2 * PI;
// ---------- noise ----------
function h2(x, y, s) { let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function vn(x, y, P, s) { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), m = (a) => ((a % P) + P) % P;
  const a = h2(m(xi), m(yi), s), b = h2(m(xi + 1), m(yi), s), c = h2(m(xi), m(yi + 1), s), d = h2(m(xi + 1), m(yi + 1), s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
const fbm = (x, y, s) => vn(x / 16, y / 16, 4, s) * 0.5 + vn(x / 8, y / 8, 8, s + 1) * 0.3 + vn(x / 4, y / 4, 16, s + 2) * 0.2;
const fine = (x, y, s) => vn(x / 2, y / 2, 32, s);
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mixA = (a, b, t) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, t)));
const C = (h) => hx(h);
function pix(g, k, w, h, fn) { const W = Math.round(w * k), H = Math.round(h * k), id = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = fn(x / k, y / k), o = (y * W + x) * 4; id.data[o] = c[0]; id.data[o + 1] = c[1]; id.data[o + 2] = c[2]; id.data[o + 3] = c[3] ?? 255; }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(id, 0, 0); g.restore(); }
// ---------- ground colour functions (x, y in 0..64, wrap) ----------
const G = {
  earth: (s) => (x, y) => { const n = fbm(x, y, s), f = fine(x, y, s + 5); let c = mixA(C("#76583d"), C("#987753"), n); if (f > 0.8) c = mixA(c, C("#b39672"), 0.6); if (f < 0.12) c = mixA(c, C("#5a4230"), 0.5); return c; },
  path: (s) => (x, y) => { const n = fbm(x, y, s), f = fine(x, y, s + 5), r = Math.sin((y / 64) * TAU * 2 + s) * 0.5 + 0.5; let c = mixA(C("#a08260"), C("#bda075"), n); c = mixA(c, C("#8a6d4d"), r > 0.85 ? (r - 0.85) * 3 : 0); if (f > 0.82) c = mixA(c, C("#d2bb93"), 0.55); if (f < 0.1) c = mixA(c, C("#6f5640"), 0.5); return c; },
  grass: (s) => (x, y) => { const n = fbm(x, y, s), f = fine(x, y, s + 5), f2 = vn(x / 1.5, y / 3, 43, s + 9); let c = mixA(C("#55703a"), C("#6f8b46"), n); if (f2 > 0.74) c = mixA(c, C("#8aa35a"), 0.7); if (f2 < 0.2) c = mixA(c, C("#3c5429"), 0.6); if (f > 0.9) c = mixA(c, C("#a9a35e"), 0.5); return c; },
  mud: (s) => (x, y) => { const n = fbm(x, y, s), f = fine(x, y, s + 5); let c = mixA(C("#4c392a"), C("#665039"), n); if (n > 0.66) c = mixA(C("#4a4442"), C("#6f6a66"), (n - 0.66) * 4); if (f > 0.85 && n > 0.66) c = mixA(c, C("#a7a39a"), 0.5); return c; },
  bank: (s) => (x, y) => { const n = fbm(x, y, s), f = fine(x, y, s + 5); let c = mixA(C("#6a5a44"), C("#857258"), n); const w = vn(x / 10, y / 10, 6.4, s + 3); if (w > 0.55) c = mixA(c, C("#4b4334"), (w - 0.55) * 3); if (f > 0.86) c = mixA(c, C("#a39377"), 0.5); return c; },
  water: (s, t) => (x, y) => { const ox = Math.cos(t * TAU) * 8, oy = Math.sin(t * TAU) * 8; const n = fbm(x + ox, y + oy, s); const r = vn((x - ox) / 8, (y + oy * 0.5) / 4, 8, s + 4); let c = mixA(C("#2a4d58"), C("#3e6b70"), n); const band = Math.abs(r - 0.5); if (band < 0.035) c = mixA(c, C("#8fb1ac"), 0.65 * (1 - band / 0.035)); return c; },
  concrete: (s) => (x, y) => { const n = fbm(x, y, s), f = fine(x, y, s + 5); let c = mixA(C("#958f83"), C("#aca697"), n); if (f > 0.84) c = mixA(c, C("#c4beb0"), 0.5); if (f < 0.12) c = mixA(c, C("#7a7468"), 0.6); const st = vn(x / 12, y / 12, 5.333, s + 8); if (st > 0.7) c = mixA(c, C("#7f7462"), (st - 0.7) * 2); return c; },
};
// vector-drawn floors
function planks(g, s) { const r = (i) => h2(i, s, 7); for (let row = 0; row < 4; row++) { const y = row * 16, off = Math.floor(r(row) * 48);
  for (let b = -1; b < 2; b++) { const x0 = off + b * 48 - 48 * 0; const col = ["#8b6a48", "#7d5e3f", "#967453", "#86643f"][Math.floor(r(row * 5 + b + 3) * 4)];
    g.fillStyle = col; g.fillRect(x0, y, 48, 16); g.strokeStyle = "rgba(60,40,24,0.35)"; g.lineWidth = 0.8; for (let l = 0; l < 3; l++) { g.beginPath(); g.moveTo(x0, y + 4 + l * 4 + r(row + l) * 2); g.bezierCurveTo(x0 + 16, y + 3 + l * 4, x0 + 30, y + 6 + l * 4, x0 + 48, y + 4 + l * 4); g.stroke(); }
    g.fillStyle = "#3a2a1e"; g.fillRect(x0 + 47, y, 1.2, 16); g.fillStyle = "#2b211a"; g.fillRect(x0 + 3, y + 7, 1.4, 1.4); g.fillRect(x0 + 43, y + 7, 1.4, 1.4); }
  g.fillStyle = "#3a2a1e"; g.fillRect(0, y + 15.2, 64, 1); }
  // wrap: copy is implicit because boards are laid out with period 48 -> draw also shifted copies
}
function bricks(g, s) { g.fillStyle = "#b5a386"; g.fillRect(0, 0, 64, 64); for (let row = 0; row < 8; row++) for (let b = -1; b < 5; b++) { const x = b * 16 + (row % 2) * 8, y = row * 8, r = h2(b + 10 * row, s, 3);
  const col = r < 0.15 ? "#a76b51" : r < 0.55 ? "#8e4f3a" : r < 0.85 ? "#7d4433" : "#9b5d44"; if (h2(b, row + s * 3, 9) > 0.93) continue;
  g.fillStyle = col; g.fillRect(x + 0.7, y + 0.7, 14.6, 6.6); g.fillStyle = "rgba(255,240,220,0.12)"; g.fillRect(x + 0.7, y + 0.7, 14.6, 1.6); if (r > 0.7) { g.fillStyle = "rgba(200,180,150,0.25)"; g.fillRect(x + 4, y + 2, 6, 3); } } }
function wrapDraw(g, fn) { for (const dx of [-64, 0, 64]) { g.save(); g.translate(dx, 0); fn(); g.restore(); } }
// transitions: upper terrain where the bilinear corner mask + noise > 0.5
function trans(k, lower, upper, mask, edge, s) { const tl = mask & 1 ? 1 : 0, tr = mask & 2 ? 1 : 0, bl = mask & 4 ? 1 : 0, br = mask & 8 ? 1 : 0;
  return (x, y) => { const u = x / 64, v = y / 64, b = tl * (1 - u) * (1 - v) + tr * u * (1 - v) + bl * (1 - u) * v + br * u * v; const val = b + (fbm(x, y, 77) - 0.5) * 0.42;
    if (val > 0.5 + 0.05) return upper(x, y); if (val > 0.5) return edge ? mixA(upper(x, y), C(edge), 0.55) : upper(x, y); if (val > 0.47 && edge) return mixA(lower(x, y), C(edge), 0.35); return lower(x, y); }; }
// ---------- vector helpers for props ----------
function sh(g, path, fill, o = {}) { const p = typeof path === "string" ? new Path2D(path) : path; g.save(); g.fillStyle = fill; g.fill(p);
  if (o.bb) { const [x0, y0, x1, y1] = o.bb, gr = g.createLinearGradient(x0, y0, x1, y0 + (y1 - y0) * 0.4); gr.addColorStop(0, `rgba(255,246,228,${o.hi ?? 0.12})`); gr.addColorStop(0.45, "rgba(255,246,228,0)"); gr.addColorStop(0.6, "rgba(24,14,30,0)"); gr.addColorStop(1, `rgba(24,14,30,${o.lo ?? 0.28})`); g.fillStyle = gr; g.fill(p); }
  if (o.lw !== 0) { g.strokeStyle = o.stroke || LINE; g.lineWidth = o.lw ?? 1.6; g.lineJoin = "round"; g.stroke(p); } g.restore(); }
const R = (x, y, w, h, r = 0) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const E = (x, y, rx, ry) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, 0, 0, TAU); return p; };
const L = (g, d, col, w, a = 1) => { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.stroke(new Path2D(d)); g.restore(); };
function clip(g, p, fn) { g.save(); g.clip(typeof p === "string" ? new Path2D(p) : p); fn(); g.restore(); }
function weave(g, x, y, w, h) { clip(g, R(x, y, w, h), () => { for (let yy = y; yy < y + h; yy += 6) for (let xx = x; xx < x + w; xx += 6) { const o = ((yy - y) / 6 + (xx - x) / 6) % 2; g.fillStyle = o ? "rgba(90,60,30,0.18)" : "rgba(255,240,200,0.12)"; g.fillRect(xx, yy, 6, 3); g.fillRect(xx + (o ? 3 : 0), yy + 3, 3, 3); } }); }
function corrugated(g, p, bb, base, rust) { sh(g, p, base, { bb }); clip(g, p, () => { for (let x = bb[0]; x < bb[2]; x += 6) L(g, `M${x} ${bb[1]} L${x} ${bb[3]}`, "rgba(40,30,25,0.22)", 1.4); for (let i = 0; i < 9; i++) { const rx = bb[0] + h2(i, 3, 1) * (bb[2] - bb[0]), ry = bb[1] + h2(i, 4, 1) * (bb[3] - bb[1]); g.fillStyle = rust; g.globalAlpha = 0.35; g.beginPath(); g.ellipse(rx, ry, 10 + h2(i, 5, 1) * 22, 6 + h2(i, 6, 1) * 10, 0, 0, TAU); g.fill(); g.globalAlpha = 1; } }); g.save(); g.strokeStyle = LINE; g.lineWidth = 1.6; g.stroke(p); g.restore(); }
function brickWall(g, p, bb, base = "#8e4f3a") { sh(g, p, base, { bb }); clip(g, p, () => { for (let y = bb[1]; y < bb[3]; y += 8) for (let x = bb[0] - 16; x < bb[2]; x += 16) { const xx = x + ((y - bb[1]) / 8 % 2) * 8; g.strokeStyle = "rgba(200,180,150,0.5)"; g.lineWidth = 0.8; g.strokeRect(xx, y, 16, 8); if (h2(xx | 0, y | 0, 2) > 0.85) { g.fillStyle = "rgba(60,30,20,0.25)"; g.fillRect(xx, y, 16, 8); } } }); g.save(); g.strokeStyle = LINE; g.lineWidth = 1.6; g.stroke(p); g.restore(); }
function foliage(g, cx, cy, rx, ry, seed, cols = ["#3f5a2c", "#55703a", "#6f8b46"]) { // lumpy canopy
  const blobs = []; for (let i = 0; i < 26; i++) { const a = h2(i, seed, 1) * TAU, d = Math.sqrt(h2(i, seed, 2)); blobs.push([cx + Math.cos(a) * d * rx * 0.75, cy + Math.sin(a) * d * ry * 0.7, (0.28 + h2(i, seed, 3) * 0.18) * Math.min(rx, ry) * 1.2]); }
  g.save(); g.strokeStyle = LINE; g.lineWidth = 3.2; for (const [x, y, r] of blobs) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); } g.restore();
  for (const [x, y, r] of blobs) { g.fillStyle = cols[1]; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  for (const [x, y, r] of blobs) { g.fillStyle = cols[2]; g.beginPath(); g.arc(x - r * 0.25, y - r * 0.3, r * 0.6, 0, TAU); g.fill(); }
  for (const [x, y, r] of blobs) { if (y < cy) continue; g.fillStyle = cols[0]; g.globalAlpha = 0.55; g.beginPath(); g.arc(x + r * 0.2, y + r * 0.35, r * 0.55, 0, TAU); g.fill(); g.globalAlpha = 1; } }
function shadow(g, cx, cy, rx, ry, a = 0.22) { g.save(); const gr = g.createRadialGradient(cx, cy, 0, cx, cy, rx); gr.addColorStop(0, `rgba(20,14,10,${a})`); gr.addColorStop(1, "rgba(20,14,10,0)"); g.fillStyle = gr; g.scale(1, ry / rx); g.beginPath(); g.arc(cx, cy * rx / ry, rx, 0, TAU); g.fill(); g.restore(); }

const P = (window.PIECES = []);
window.TILES = { G, pix, trans, props: P, foliage, shadow };
const tile = (name, dir, fn) => P.push({ name, w: T, h: T, dir, draw: (g, i, n, k) => fn(g, k) });
// ground
for (const [nm, key, seeds] of [["earth", "earth", [1, 2, 3]], ["dirt_path", "path", [11, 12, 13]], ["grass", "grass", [21, 22, 23]], ["mud", "mud", [31, 32, 33]], ["riverbank_wet", "bank", [41, 42, 43]], ["teashop_concrete", "concrete", [51, 52, 53]]])
  seeds.forEach((s, j) => tile(`ground_${nm}_${j + 1}`, "ground", (g, k) => pix(g, k, T, T, G[key](s))));
P.push({ name: "ground_river_water_anim", w: T, h: T, frames: 4, dir: "ground", draw: (g, i, n, k) => pix(g, k, T, T, G.water(61, i / n)) });
[1, 2].forEach((j) => P.push({ name: `ground_river_water_${j}`, w: T, h: T, dir: "ground", draw: (g, i, n, k) => pix(g, k, T, T, G.water(61 + j, 0)) }));
[1, 2, 3].forEach((j) => tile(`ground_wood_planks_${j}`, "ground", (g) => wrapDraw(g, () => planks(g, j))));
[1, 2, 3].forEach((j) => tile(`ground_brick_floor_${j}`, "ground", (g) => bricks(g, j)));
// terrain transitions: 16 tiles, frame index = corner mask (TL=1, TR=2, BL=4, BR=8 set where the UPPER terrain is)
P.push({ name: "terrain_grass_over_path", w: T, h: T, frames: 16, dir: "terrain", draw: (g, i, n, k) => pix(g, k, T, T, trans(k, G.path(11), G.grass(21), i, "#4a5f30")) });
P.push({ name: "terrain_bank_over_water", w: T, h: T, frames: 16, dir: "terrain", draw: (g, i, n, k) => pix(g, k, T, T, trans(k, G.water(61, 0), G.bank(41), i, "#c9d3c8")) });
P.push({ name: "terrain_grass_over_bank", w: T, h: T, frames: 16, dir: "terrain", draw: (g, i, n, k) => pix(g, k, T, T, trans(k, G.bank(41), G.grass(21), i, "#4a5f30")) });

// ---------- buildings (body and roof are the same canvas size and line up; origin = bottom centre) ----------
const prop = (name, w, h, draw, dir = "props") => P.push({ name, w, h, dir, draw: (g, i, n, k) => draw(g, i, n, k) });
// raised wooden village house: stilts, woven bamboo walls, ladder stairs; roof: rusty corrugated metal
prop("house_body", 448, 512, (g) => {
  shadow(g, 224, 492, 210, 22, 0.25);
  sh(g, R(56, 70, 336, 84), "#6f5034", { bb: [56, 70, 392, 154] }); for (let x = 60; x < 390; x += 22) L(g, `M${x} 72 L${x} 152`, "rgba(40,26,16,0.35)", 1); // interior floor (seen when roof fades)
  sh(g, R(64, 74, 120, 30, 3), "#8b6a48", { bb: [64, 74, 184, 104] }); sh(g, R(300, 80, 60, 26, 3), "#a0824f", { bb: [300, 80, 360, 106] }); // mat + chest
  for (const x of [60, 132, 204, 276, 348, 384]) sh(g, R(x, 330, 12, 168, 2), "#5e4129", { bb: [x, 330, x + 12, 498] }); // stilts
  L(g, "M66 420 L390 420", "#4f3622", 5); L(g, "M72 360 L196 440 M196 360 L72 440", "#4f3622", 3, 0.7);
  sh(g, R(36, 318, 376, 18, 2), "#6b4a2e", { bb: [36, 318, 412, 336] }); // floor beam
  sh(g, R(48, 150, 352, 170), "#c9a96e", { bb: [48, 150, 400, 320] }); weave(g, 48, 150, 352, 170);
  for (const x of [48, 222, 392]) sh(g, R(x, 146, 9, 176, 2), "#6b4a30", { bb: [x, 146, x + 9, 322] });
  sh(g, R(44, 146, 360, 10, 2), "#6b4a30", { bb: [44, 146, 404, 156] });
  sh(g, R(250, 196, 66, 124, 2), "#3b2a1e"); sh(g, R(316, 196, 26, 124, 1), "#8b6a48", { bb: [316, 196, 342, 320] }); // open door + door leaf
  sh(g, R(98, 192, 84, 58, 2), "#3b2a1e"); sh(g, R(82, 190, 18, 62, 1), "#8b6a48", { bb: [82, 190, 100, 252] }); sh(g, R(180, 190, 18, 62, 1), "#8b6a48", { bb: [180, 190, 198, 252] });
  L(g, "M98 210 L182 210 M98 230 L182 230", "#6b4a30", 2);
  for (let j = 0; j < 7; j++) { const y = 340 + j * 24, x = 280 + j * 9; sh(g, R(x, y, 70, 7, 2), "#7a5a3a", { bb: [x, y, x + 70, y + 7] }); } // ladder stairs
  L(g, "M278 334 L338 500 M352 334 L412 500", "#5e4129", 6);
});
prop("house_roof", 448, 512, (g) => {
  const p = new Path2D("M14 196 L434 196 L392 50 L56 50 Z"); corrugated(g, p, [14, 50, 434, 196], "#8f8b80", "#9a5a36");
  L(g, "M56 50 L392 50", "#6d6a62", 5); sh(g, R(14, 192, 420, 9, 2), "#6d6a62", { bb: [14, 192, 434, 201] });
});
// tea shop: open front, low tables and small stools; awning roof separate
prop("teashop_body", 512, 384, (g) => {
  shadow(g, 256, 368, 240, 16, 0.2);
  sh(g, R(24, 150, 464, 214), "#a39d90", { bb: [24, 150, 488, 364] }); for (let y = 170; y < 364; y += 40) L(g, `M24 ${y} L488 ${y}`, "rgba(80,74,64,0.25)", 1);
  sh(g, R(24, 40, 464, 112), "#c2b49a", { bb: [24, 40, 488, 152] }); weave(g, 24, 40, 464, 112);
  sh(g, R(60, 70, 160, 10, 1), "#6b4a30"); for (let j = 0; j < 6; j++) sh(g, R(66 + j * 25, 52, 16, 18, 3), ["#c9a24b", "#9c3b32", "#6f7f5e", "#d9d2bf", "#5a4632", "#9c3b32"][j], { lw: 1.2 });
  sh(g, R(290, 96, 170, 56, 4), "#7a5a3a", { bb: [290, 96, 460, 152] }); sh(g, R(290, 90, 170, 12, 3), "#8b6a48"); // counter
  sh(g, R(318, 66, 22, 30, 5), "#b9b9b4", { bb: [318, 66, 340, 96] }); sh(g, R(352, 70, 18, 26, 4), "#7a8f8a"); sh(g, R(380, 74, 26, 22, 4), "#c9a24b");
  const table = (x, y) => { sh(g, R(x - 34, y - 22, 68, 40, 5), "#8b6a48", { bb: [x - 34, y - 22, x + 34, y + 18] }); sh(g, R(x - 34, y + 14, 68, 8, 2), "#6b4a30"); sh(g, E(x - 10, y - 4, 7, 4), "#e9e4d6", { lw: 1 }); sh(g, E(x + 12, y - 2, 6, 3.5), "#e9e4d6", { lw: 1 }); };
  const stool = (x, y, c) => { sh(g, R(x - 3, y, 6, 16), c, { lw: 1.2 }); sh(g, E(x, y, 13, 7), c, { bb: [x - 13, y - 7, x + 13, y + 7] }); };
  for (const [x, y] of [[110, 230], [250, 260], [400, 230]]) { stool(x - 50, y - 6, "#4a6f8a"); stool(x + 50, y - 4, "#9c3b32"); table(x, y); stool(x, y + 40, "#6f7f5e"); }
  for (const x of [26, 250, 478]) sh(g, R(x, 120, 9, 244, 2), "#6b4a30", { bb: [x, 120, x + 9, 364] });
});
prop("teashop_roof", 512, 384, (g) => { const p = new Path2D("M0 170 L512 170 L488 16 L24 16 Z"); corrugated(g, p, [0, 16, 512, 170], "#8c8a84", "#8f5534"); sh(g, R(0, 166, 512, 10, 2), "#6d6a62"); });
// record office: plastered, door, barred window; inside: shelves of files
prop("record_office_body", 320, 352, (g) => {
  shadow(g, 160, 340, 150, 12, 0.2);
  sh(g, R(20, 50, 280, 130), "#8f877a", { bb: [20, 50, 300, 180] }); // floor
  for (let s = 0; s < 3; s++) { const x = 36 + s * 88; sh(g, R(x, 54, 76, 50, 2), "#6b4a30", { bb: [x, 54, x + 76, 104] }); for (let r = 0; r < 3; r++) for (let b = 0; b < 7; b++) { const c = ["#c2a77a", "#8b6a48", "#d9cfb6", "#a0824f"][Math.floor(h2(b + s * 9, r, 4) * 4)]; g.fillStyle = c; g.fillRect(x + 4 + b * 10, 57 + r * 16, 8, 13); g.strokeStyle = LINE; g.lineWidth = 0.8; g.strokeRect(x + 4 + b * 10, 57 + r * 16, 8, 13); } }
  sh(g, R(110, 126, 100, 34, 3), "#7a5a3a", { bb: [110, 126, 210, 160] }); for (let j = 0; j < 4; j++) sh(g, R(122 + j * 20, 130, 14, 10, 1), "#e9e4d6", { lw: 0.8 });
  sh(g, R(14, 176, 292, 164, 2), "#cfc4ad", { bb: [14, 176, 306, 340] }); // front wall
  clip(g, R(14, 176, 292, 164), () => { g.fillStyle = "rgba(120,100,70,0.22)"; for (let j = 0; j < 7; j++) { g.beginPath(); g.ellipse(30 + h2(j, 1, 9) * 260, 300 + h2(j, 2, 9) * 40, 30, 14, 0, 0, TAU); g.fill(); } g.fillStyle = "rgba(156,59,50,0.12)"; g.fillRect(14, 176, 292, 18); });
  sh(g, R(14, 324, 292, 16), "#9a9282"); L(g, "M60 200 L70 236 L64 262", "rgba(80,66,50,0.6)", 1.2);
  sh(g, R(128, 226, 64, 114, 2), "#4f6b5a", { bb: [128, 226, 192, 340] }); L(g, "M160 230 L160 336", "#3a4f43", 1.4); sh(g, E(150, 284, 3, 3), "#c9a24b", { lw: 0.8 });
  for (const x of [40, 216]) { sh(g, R(x, 224, 64, 56, 2), "#3b3530"); for (let b = 1; b < 5; b++) L(g, `M${x + b * 13} 224 L${x + b * 13} 280`, "#5a5652", 2); sh(g, R(x - 4, 280, 72, 6, 1), "#b8ad96"); }
});
prop("record_office_roof", 320, 352, (g) => { sh(g, R(6, 36, 308, 150, 3), "#b5ad9c", { bb: [6, 36, 314, 186] }); sh(g, R(6, 176, 308, 12, 2), "#9d9585"); clip(g, R(6, 36, 308, 150), () => { g.fillStyle = "rgba(60,70,50,0.25)"; for (let j = 0; j < 6; j++) { g.beginPath(); g.ellipse(40 + h2(j, 7, 3) * 240, 60 + h2(j, 8, 3) * 100, 34, 18, 0, 0, TAU); g.fill(); } }); L(g, "M20 44 L300 44", "rgba(255,255,255,0.25)", 2); });
// old colonial building: two storeys, damaged; roof separate; stairs separate
prop("old_building_body", 512, 576, (g) => {
  shadow(g, 256, 560, 250, 16, 0.25);
  sh(g, R(36, 60, 440, 100), "#6e5a48", { bb: [36, 60, 476, 160] }); for (let j = 0; j < 9; j++) sh(g, E(80 + h2(j, 1, 5) * 360, 90 + h2(j, 2, 5) * 60, 10 + h2(j, 3, 5) * 12, 5 + h2(j, 4, 5) * 5), "#8e4f3a", { lw: 1 }); // debris floor
  const wall = new Path2D("M28 150 L484 150 L484 560 L28 560 Z"); brickWall(g, wall, [28, 150, 484, 560], "#8a5440");
  clip(g, wall, () => { g.fillStyle = "rgba(214,200,170,0.55)"; g.fillRect(28, 150, 456, 410); g.fillStyle = "rgba(120,100,80,0.3)"; for (let j = 0; j < 8; j++) { g.beginPath(); g.ellipse(50 + h2(j, 5, 2) * 420, 170 + h2(j, 6, 2) * 360, 40, 22, 0, 0, TAU); g.fill(); } g.clearRect(0, 0, 0, 0); });
  // exposed brick where plaster fell
  clip(g, "M28 150 L150 150 L120 210 L60 260 L28 250 Z", () => brickWall(g, new Path2D("M28 150 L150 150 L120 210 L60 260 L28 250 Z"), [28, 150, 150, 260], "#8a5440"));
  sh(g, R(22, 340, 468, 16, 2), "#c8bca2", { bb: [22, 340, 490, 356] }); sh(g, R(22, 144, 468, 14, 2), "#c8bca2", { bb: [22, 144, 490, 158] });
  for (let j = 0; j < 4; j++) { const x = 66 + j * 104; sh(g, new Path2D(`M${x} 330 L${x} 220 Q${x + 34} 186 ${x + 68} 220 L${x + 68} 330 Z`), "#3b3530"); const bro = j === 2; sh(g, R(x - 6, 228, 12, 100, 1), "#5c6b58", { bb: [x - 6, 228, x + 6, 328] }); if (!bro) sh(g, R(x + 62, 228, 12, 100, 1), "#5c6b58", { bb: [x + 62, 228, x + 74, 328] }); else sh(g, new Path2D(`M${x + 66} 300 L${x + 90} 296 L${x + 92} 330 L${x + 70} 334 Z`), "#5c6b58"); }
  for (let j = 0; j < 3; j++) { const x = 80 + j * 136; sh(g, new Path2D(`M${x} 560 L${x} 440 Q${x + 48} 392 ${x + 96} 440 L${x + 96} 560 Z`), "#2e2925"); }
  L(g, "M300 360 L318 410 L306 450 L326 520", "rgba(50,35,25,0.8)", 1.8); L(g, "M470 160 L440 200 L452 240", "rgba(50,35,25,0.8)", 1.6);
  for (const [x, y] of [[40, 540], [470, 330], [250, 150]]) { g.fillStyle = "#55703a"; for (let j = 0; j < 7; j++) { g.beginPath(); g.ellipse(x + (j - 3) * 5, y - Math.abs(j - 3) * -2 - 6, 5, 9, (j - 3) * 0.3, 0, TAU); g.fill(); } }
});
prop("old_building_roof", 512, 576, (g) => {
  const p = new Path2D("M10 168 L502 168 L452 30 L60 30 Z"); sh(g, p, "#9a5a40", { bb: [10, 30, 502, 168] });
  clip(g, p, () => { for (let y = 34; y < 168; y += 12) L(g, `M0 ${y} L512 ${y}`, "rgba(60,30,20,0.4)", 1.2); for (let y = 34; y < 168; y += 12) for (let x = ((y / 12) % 2) * 9; x < 512; x += 18) L(g, `M${x} ${y} L${x} ${y + 12}`, "rgba(60,30,20,0.3)", 1); g.fillStyle = "rgba(200,190,160,0.18)"; g.fillRect(0, 30, 512, 140); });
  sh(g, new Path2D("M300 60 L350 52 L372 90 L330 110 L296 92 Z"), "#2a221d"); L(g, "M300 60 L320 92 M350 52 L340 96", "#5e4129", 3);
  sh(g, R(10, 164, 492, 10, 2), "#c8bca2");
});
prop("old_building_stairs", 128, 192, (g) => { shadow(g, 64, 182, 60, 8); for (let j = 0; j < 8; j++) { const y = 20 + j * 20; sh(g, R(14, y, 100, 22, 2), j === 5 ? "#6b4a30" : "#9a8a72", { bb: [14, y, 114, y + 22] }); L(g, `M16 ${y + 4} L112 ${y + 4}`, "rgba(255,240,220,0.25)", 2); } sh(g, R(6, 14, 10, 172, 2), "#6b4a30", { bb: [6, 14, 16, 186] }); L(g, "M60 120 L74 132 L66 140", "rgba(40,30,20,0.7)", 1.4); });

// ---------- props ----------
prop("well", 192, 208, (g) => {
  shadow(g, 96, 192, 84, 12, 0.25);
  const side = new Path2D("M36 116 L36 176 Q96 206 156 176 L156 116 Z"); brickWall(g, side, [36, 110, 156, 200], "#8e5a44");
  sh(g, E(96, 116, 60, 28), "#a87458", { bb: [36, 88, 156, 144] }); sh(g, E(96, 116, 46, 20), "#1c2a2c", { lw: 1.2 }); sh(g, E(100, 120, 30, 11), "#2a4d58", { lw: 0 });
  for (const x of [30, 152]) sh(g, R(x, 34, 10, 96, 2), "#6b4a30", { bb: [x, 34, x + 10, 130] });
  sh(g, R(24, 28, 144, 10, 3), "#7a5a3a", { bb: [24, 28, 168, 38] }); sh(g, E(96, 40, 8, 8), "#5e4129"); L(g, "M96 46 L96 98", "#c2a77a", 1.6);
  sh(g, new Path2D("M84 98 L108 98 L105 116 L87 116 Z"), "#7a6a58", { bb: [84, 98, 108, 116] }); L(g, "M85 99 Q96 90 107 99", "#4a3d30", 1.4);
});
prop("lantern_post", 80, 240, (g) => { shadow(g, 40, 232, 22, 5); sh(g, R(34, 22, 10, 212, 2), "#6b4a30", { bb: [34, 22, 44, 234] }); sh(g, R(34, 22, 40, 7, 2), "#5e4129"); L(g, "M68 29 L68 40", "#2b2b2b", 1.6); sh(g, R(28, 226, 22, 10, 2), "#5e4129"); });
prop("lantern_lamp", 48, 64, (g) => { L(g, "M24 2 L24 10", "#2b2b2b", 1.6); sh(g, R(14, 8, 20, 6, 2), "#3a3a3a"); sh(g, E(24, 32, 12, 16), "#f2dfa6", { bb: [12, 16, 36, 48], hi: 0.3, lo: 0.15 }); L(g, "M14 24 L34 24 M14 40 L34 40 M24 16 L24 48", "#3a3a3a", 1.4, 0.8); sh(g, R(12, 48, 24, 7, 2), "#3a3a3a"); sh(g, E(24, 34, 2.5, 5), "#e8a24b", { lw: 0 }); });
prop("banyan_trunk", 384, 320, (g) => {
  shadow(g, 192, 300, 170, 20, 0.25);
  sh(g, new Path2D("M120 310 Q150 250 160 140 L150 20 L236 20 L224 140 Q236 250 270 310 Q230 296 214 300 Q196 290 178 300 Q160 292 120 310 Z"), "#6e5c4a", { bb: [120, 20, 270, 310] });
  for (const [x0, x1] of [[60, 120], [312, 260], [96, 150], [290, 240]]) sh(g, new Path2D(`M${x1} 250 Q${(x0 + x1) / 2} 270 ${x0} 312 L${x0 + 14} 314 Q${(x0 + x1) / 2 + 8} 280 ${x1 + 6} 262 Z`), "#5e4e40");
  for (const x of [80, 110, 278, 306, 140, 248]) L(g, `M${x} 0 Q${x + 4} 160 ${x - 2} 300`, "#5a4a3c", 3, 0.9);
  L(g, "M172 60 Q176 180 168 290 M200 40 Q206 160 196 296 M218 70 Q214 200 230 296", "rgba(40,30,22,0.45)", 2.4);
});
prop("banyan_canopy", 512, 400, (g) => foliage(g, 256, 210, 250, 190, 5));
[1, 2].forEach((j) => {
  prop(`tree_small_trunk_${j}`, 96, 176, (g) => { shadow(g, 48, 166, 40, 8); sh(g, new Path2D("M38 170 Q42 120 40 10 L56 10 Q54 120 60 170 Z"), j === 1 ? "#6b5644" : "#5c4a3a", { bb: [38, 10, 60, 170] }); L(g, "M44 60 Q48 100 46 150", "rgba(40,30,22,0.4)", 1.6); });
  prop(`tree_small_canopy_${j}`, 208, 192, (g) => foliage(g, 104, 100, 98, 86, 20 + j, j === 1 ? ["#3f5a2c", "#55703a", "#6f8b46"] : ["#4a5a2a", "#647440", "#7f8f50"]));
});
prop("bamboo_clump", 208, 336, (g) => { shadow(g, 104, 322, 80, 12, 0.22); for (let j = 0; j < 11; j++) { const x = 50 + j * 10 + h2(j, 1, 1) * 8, top = 30 + h2(j, 2, 1) * 50, lean = (j - 5) * 6; L(g, `M${x} 330 Q${x + lean * 0.3} 200 ${x + lean} ${top}`, LINE, 7); L(g, `M${x} 330 Q${x + lean * 0.3} 200 ${x + lean} ${top}`, j % 3 ? "#8a9a4a" : "#a3a65a", 4.6); for (let n = 0; n < 6; n++) { const y = 300 - n * 42; if (y > top) L(g, `M${x - 3 + lean * (1 - y / 330) * 0.6} ${y} l6 0`, "#5c6a30", 1.4); } }
  for (let j = 0; j < 46; j++) { const x = 20 + h2(j, 3, 1) * 170, y = 20 + h2(j, 4, 1) * 170, a = (h2(j, 5, 1) - 0.5) * 2.4; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = LINE; g.beginPath(); g.ellipse(0, 0, 15, 4.4, 0, 0, TAU); g.fill(); g.fillStyle = j % 2 ? "#6f8b46" : "#55703a"; g.beginPath(); g.ellipse(0, 0, 14, 3.2, 0, 0, TAU); g.fill(); g.restore(); } });
prop("toddy_palm_trunk", 96, 400, (g) => { shadow(g, 48, 390, 34, 7); sh(g, new Path2D("M38 396 Q36 200 42 8 L56 8 Q62 200 60 396 Z"), "#5a4a3e", { bb: [36, 8, 62, 396] }); for (let y = 20; y < 390; y += 14) L(g, `M40 ${y} Q49 ${y + 4} 58 ${y}`, "rgba(30,22,16,0.45)", 1.2); });
prop("toddy_palm_crown", 240, 208, (g) => { for (let j = 0; j < 16; j++) { const a = -PI + (j / 15) * PI * 1.0 + (j % 2) * 0.05 - 0.05, r = 96; g.save(); g.translate(120, 120); g.rotate(a); const p = new Path2D(`M0 0 L${r} -26 Q${r + 10} 0 ${r} 26 Z`); sh(g, p, j % 2 ? "#5d7a3a" : "#4d6a32", { lw: 1.4 }); for (let f = 0; f < 5; f++) L(g, `M8 0 L${r} ${-22 + f * 11}`, "rgba(30,40,20,0.4)", 0.8); g.restore(); } for (let j = 0; j < 6; j++) { g.save(); g.translate(120, 120); g.rotate(PI * 0.15 + j * 0.13); sh(g, new Path2D("M0 0 L70 -18 Q76 0 70 18 Z"), "#a39363", { lw: 1.2 }); g.restore(); } sh(g, E(120, 122, 14, 11), "#4a3d30"); });
// fences, low walls, rocks, reeds, boat, sign, bunting, fog
prop("fence_bamboo_straight", 64, 64, (g) => { L(g, "M0 26 L64 26 M0 44 L64 44", LINE, 6); L(g, "M0 26 L64 26 M0 44 L64 44", "#b9a067", 3.8); for (const x of [8, 40]) { sh(g, R(x, 12, 7, 50, 2), "#a38a58", { bb: [x, 12, x + 7, 62] }); } });
prop("fence_bamboo_post", 64, 64, (g) => { L(g, "M0 26 L32 26 M0 44 L32 44", LINE, 6); L(g, "M0 26 L32 26 M0 44 L32 44", "#b9a067", 3.8); sh(g, R(28, 6, 9, 56, 2), "#8b734a", { bb: [28, 6, 37, 62] }); });
prop("fence_bamboo_broken", 64, 64, (g) => { L(g, "M0 26 L28 30 M0 44 L22 58", LINE, 6); L(g, "M0 26 L28 30 M0 44 L22 58", "#b9a067", 3.8); sh(g, R(8, 12, 7, 50, 2), "#a38a58", { bb: [8, 12, 15, 62] }); sh(g, R(44, 40, 7, 22, 2), "#a38a58"); });
const lowWall = (name, broken, end) => prop(name, 64, 64, (g) => { const w = end ? 40 : 64; brickWall(g, new Path2D(`M0 30 L${w} 30 L${w} 60 L0 60 Z`), [0, 30, w, 60], "#8e5a44"); sh(g, R(0, 20, w, 12, 1), "#b5a386", { bb: [0, 20, w, 32] }); if (broken) { g.save(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.moveTo(30, 18); g.lineTo(64, 18); g.lineTo(64, 50); g.lineTo(50, 40); g.lineTo(40, 32); g.closePath(); g.fill(); g.restore(); sh(g, R(44, 54, 10, 6, 2), "#8e5a44", { lw: 1 }); } });
lowWall("low_wall_straight", false, false); lowWall("low_wall_end", false, true); lowWall("low_wall_broken", true, false);
[1, 2, 3, 4].forEach((j) => prop(`rock_${j}`, 64, 64, (g) => { const r = (i) => h2(i, j, 6); shadow(g, 32, 52, 26, 6); const pts = Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * TAU, rr = (10 + r(i) * 10) * (j === 4 ? 1.3 : 1); return [32 + Math.cos(a) * rr * 1.2, 40 + Math.sin(a) * rr * 0.75]; }); sh(g, new Path2D("M" + pts.map((p) => p.join(" ")).join(" L") + " Z"), j % 2 ? "#8a857a" : "#7a756c", { bb: [8, 20, 56, 56] }); }));
prop("rock_large", 128, 96, (g) => { shadow(g, 64, 82, 56, 10); sh(g, new Path2D("M14 78 Q10 44 40 30 Q70 16 100 34 Q122 50 116 78 Q64 90 14 78 Z"), "#837d71", { bb: [10, 16, 122, 90] }); L(g, "M44 40 Q60 50 58 70", "rgba(40,36,30,0.4)", 1.6); });
[1, 2, 3].forEach((j) => prop(`reeds_${j}`, 64, 96, (g) => { for (let n = 0; n < 9 + j * 2; n++) { const x = 10 + h2(n, j, 2) * 44, top = 10 + h2(n, j, 3) * 40, lean = (h2(n, j, 4) - 0.5) * 18; L(g, `M${x} 92 Q${x + lean * 0.3} 60 ${x + lean} ${top}`, LINE, 3.2); L(g, `M${x} 92 Q${x + lean * 0.3} 60 ${x + lean} ${top}`, n % 2 ? "#7d8a4a" : "#9a9a5a", 1.8); if (n % 3 === 0) sh(g, E(x + lean, top + 4, 2.4, 7), "#6b4a30", { lw: 1 }); } }));
prop("boat_small", 288, 128, (g) => { shadow(g, 144, 104, 130, 14); const p = new Path2D("M14 64 Q60 30 144 30 Q228 30 276 64 Q230 104 144 104 Q58 104 14 64 Z"); sh(g, p, "#6e5038", { bb: [14, 30, 276, 104] }); sh(g, new Path2D("M34 64 Q74 42 144 42 Q214 42 256 64 Q214 90 144 90 Q74 90 34 64 Z"), "#4f3826"); for (const x of [104, 184]) sh(g, R(x, 46, 12, 40, 2), "#8b6a48"); L(g, "M60 52 Q144 46 228 52", "rgba(255,240,220,0.2)", 2); L(g, "M240 80 Q262 100 250 124", "#c2a77a", 1.6); });
prop("village_sign_broken", 160, 208, (g) => { shadow(g, 80, 198, 64, 8); sh(g, R(30, 70, 10, 130, 2), "#6b4a30", { bb: [30, 70, 40, 200] }); sh(g, new Path2D("M118 200 L118 120 L124 112 L128 122 L128 200 Z"), "#6b4a30"); g.save(); g.translate(80, 92); g.rotate(0.22); sh(g, R(-66, -30, 132, 56, 4), "#b8a27a", { bb: [-66, -30, 66, 26] }); g.fillStyle = "rgba(90,70,50,0.35)"; for (let j = 0; j < 5; j++) { g.beginPath(); g.ellipse(-40 + j * 20, -4 + (j % 2) * 6, 7, 10, 0.3, 0, TAU); g.fill(); } g.fillStyle = "rgba(156,59,50,0.3)"; g.fillRect(-62, -26, 124, 8); g.restore(); sh(g, R(100, 180, 40, 10, 3), "#6b4a30"); });
const flagCols = ["#b8705f", "#c9a24b", "#d9cfb6", "#7f8f6a", "#a07a8a"];
[1, 2].forEach((j) => prop(`bunting_faded_${j}`, 256, 96, (g) => { const y = (x) => 18 + Math.sin((x / 256) * PI) * 30; L(g, `M0 18 Q128 78 256 18`, "#8a7a62", 1.4); for (let n = 0; n < 11; n++) { if (j === 2 && n % 4 === 3) continue; const x = 12 + n * 22, yy = 18 + Math.sin((x / 256) * PI) * 30 * 1.0; g.save(); g.globalAlpha = 0.85; sh(g, new Path2D(`M${x - 8} ${yy} L${x + 8} ${yy} L${x + (j === 2 && n % 3 === 1 ? 4 : 0)} ${yy + 22 - (n % 3 === 2 ? 6 : 0)} Z`), flagCols[(n + j) % 5], { lw: 1.2 }); g.restore(); } }));
prop("paper_lanterns_faded", 256, 128, (g) => { L(g, "M0 14 Q128 50 256 14", "#8a7a62", 1.4); for (let n = 0; n < 4; n++) { const x = 34 + n * 62, yy = 14 + Math.sin((x / 256) * PI) * 18; L(g, `M${x} ${yy} L${x} ${yy + 12}`, "#5a4632", 1.2); sh(g, E(x, yy + 34, 16, 22), ["#c98f7a", "#d9c48f", "#c98f7a", "#cfc4ad"][n], { bb: [x - 16, yy + 12, x + 16, yy + 56], hi: 0.2 }); for (const dx of [-8, 0, 8]) L(g, `M${x + dx} ${yy + 14} Q${x + dx * 1.6} ${yy + 34} ${x + dx} ${yy + 54}`, "rgba(90,60,40,0.35)", 0.8); sh(g, R(x - 7, yy + 10, 14, 4, 1), "#5a4632", { lw: 0.8 }); sh(g, R(x - 7, yy + 54, 14, 4, 1), "#5a4632", { lw: 0.8 }); } });
for (const [nm, w, h] of [["fog_patch", 256, 160], ["fog_patch_large", 512, 288]]) prop(nm, w, h, (g) => { for (let j = 0; j < 14; j++) { const x = w * (0.2 + h2(j, w, 1) * 0.6), y = h * (0.3 + h2(j, w, 2) * 0.4), r = Math.min(w, h) * (0.22 + h2(j, w, 3) * 0.2); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(214,218,214,0.20)"); gr.addColorStop(1, "rgba(214,218,214,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }, "effects");

// ---------- preview: a corner of the village with two characters ----------
// the old white minivan (same van as the lobby/INTRO art), parked facing left, seen 3/4 from the front-left so the cracked windscreen shows.
// Body box: near side 375 px long (~4.7 m), 140 px tall; depth (width ~1.9 m) drawn up-left by (-40,-66), so the front face shows on the left.
prop("van", 448, 256, (g) => {
  const x0 = 60, x1 = 435, yb = 222, yt = 82, dx = -40, dy = -66, F = (u, v) => [x0 + dx * u, yt + dy * u + (yb - yt) * v], PT = (a) => a.map((q) => q.join(" ")).join(" L");
  shadow(g, 228, 232, 214, 20, 0.3);
  // top (roof), lightest
  sh(g, new Path2D("M" + PT([[x0, yt], [x1, yt], [x1 + dx, yt + dy], [x0 + dx, yt + dy]]) + " Z"), "#e6e2d6", { bb: [x0, yt + dy, x1 + dx, yt], hi: 0.18, lo: 0.08 });
  for (let i = 1; i < 6; i++) L(g, "M" + (x0 + 8 + dx * 0.12 + i * 62) + " " + (yt + dy * 0.12) + " L" + (x0 + 8 + dx * 0.88 + i * 62) + " " + (yt + dy * 0.88), "rgba(120,110,95,0.35)", 1.4);
  g.fillStyle = "rgba(120,100,70,0.25)"; g.beginPath(); g.ellipse(300, 52, 26, 9, -0.2, 0, TAU); g.ellipse(150, 40, 18, 6, -0.2, 0, TAU); g.fill();
  // front face (faces left, towards the light)
  const fr = new Path2D("M" + PT([F(0, 0), F(1, 0), F(1, 1), F(0, 1)]) + " Z"); sh(g, fr, "#dedad0", { bb: [x0, yt + dy, x0 + dx, yb], hi: 0.16 });
  const ws = new Path2D("M" + PT([F(0.08, 0.06), F(0.92, 0.06), F(0.92, 0.44), F(0.08, 0.44)]) + " Z"); sh(g, ws, "#5d6d72", { lw: 1.4 });
  clip(g, ws, () => { g.fillStyle = "rgba(220,235,240,0.18)"; g.fill(new Path2D("M" + PT([F(0.08, 0.06), F(0.4, 0.06), F(0.08, 0.3)]) + " Z")); const c = F(0.38, 0.22); for (const [u, v] of [[0.1, 0.12], [0.75, 0.1], [0.62, 0.4], [0.2, 0.42], [0.9, 0.3]]) { const e = F(u, v); L(g, "M" + c.join(" ") + " L" + ((c[0] + e[0]) / 2 + 2) + " " + ((c[1] + e[1]) / 2 - 2) + " L" + e.join(" "), "rgba(245,245,245,0.9)", 1.2); } L(g, "M" + PT([F(0.3, 0.18), F(0.46, 0.2), F(0.42, 0.3), F(0.3, 0.27), F(0.3, 0.18)]), "rgba(245,245,245,0.7)", 1); });
  for (const u of [0.18, 0.82]) sh(g, new Path2D("M" + PT([F(u - 0.1, 0.58), F(u + 0.1, 0.58), F(u + 0.1, 0.68), F(u - 0.1, 0.68)]) + " Z"), "#e9e2b8", { lw: 1.2 });
  sh(g, new Path2D("M" + PT([F(0.33, 0.58), F(0.67, 0.58), F(0.67, 0.7), F(0.33, 0.7)]) + " Z"), "#4a4842", { lw: 1.2 });
  for (let i = 1; i < 4; i++) { const a = F(0.33, 0.58 + i * 0.03), b = F(0.67, 0.58 + i * 0.03); L(g, "M" + a.join(" ") + " L" + b.join(" "), "#8a8a84", 0.8); }
  sh(g, new Path2D("M" + PT([F(-0.02, 0.84), F(1.0, 0.84), F(1.0, 0.95), F(-0.02, 0.95)]) + " Z"), "#6a6862", { lw: 1.4 });
  // near side
  sh(g, R(x0, yt, x1 - x0, yb - yt, 3), "#d0ccc0", { bb: [x0, yt, x1, yb], lo: 0.26 });
  sh(g, R(x0 + 8, yt + 12, 82, 48, 3), "#5d6d72", { lw: 1.4 }); L(g, "M" + (x0 + 14) + " " + (yt + 16) + " L" + (x0 + 40) + " " + (yt + 40), "rgba(220,235,240,0.35)", 3);
  for (const [a, b] of [[152, 222], [230, 300], [308, 378], [386, 426]]) sh(g, R(a, yt + 12, b - a, 48, 3), "#4d5a5e", { lw: 1.4 });
  g.fillStyle = "rgba(156,59,50,0.55)"; g.fillRect(x0 + 2, yt + 86, x1 - x0 - 4, 7);
  for (const x of [146, 228]) L(g, "M" + x + " " + (yt + 6) + " L" + x + " " + (yb - 8), "rgba(43,33,26,0.55)", 1.4); L(g, "M308 " + (yt + 64) + " L378 " + (yt + 64), "rgba(43,33,26,0.4)", 1.2);
  sh(g, R(x0 - 8, yt + 22, 10, 18, 2), "#3a3a36", { lw: 1.2 }); sh(g, R(x1 - 6, yt + 76, 8, 14, 1), "#9C3B32", { lw: 1.2 });
  g.fillStyle = "rgba(120,100,70,0.3)"; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(80 + i * 54, yb - 12, 16, 6, 0, 0, TAU); g.fill(); }
  for (const wx of [126, 368]) { sh(g, E(wx, yb - 6, 34, 30), "#3a3632", { lw: 0 }); sh(g, E(wx, yb, 25, 25), "#232323"); sh(g, E(wx, yb, 10, 10), "#8a8a84", { lw: 1.2 }); }
  sh(g, R(x0 - 4, yb - 18, 16, 10, 2), "#6a6862", { lw: 1.2 });
});
// tall wooden village pole with two old horn loudspeakers on a crossbar and a cable down to a junction box (~6 m)
prop("loudspeaker_pole", 128, 500, (g) => {
  shadow(g, 64, 490, 22, 6, 0.3);
  sh(g, new Path2D("M58 30 L70 30 L72 490 L56 490 Z"), "#5a4330", { bb: [56, 30, 72, 490] }); for (let y = 80; y < 480; y += 70) L(g, "M60 " + y + " Q63 " + (y + 14) + " 61 " + (y + 30), "rgba(30,20,12,0.35)", 1);
  sh(g, R(26, 50, 76, 8, 2), "#4f3a28", { bb: [26, 50, 102, 58] }); sh(g, new Path2D("M40 58 L60 84 L58 88 L36 60 Z"), "#4f3a28", { lw: 1.2 });
  for (const [x, d] of [[38, -1], [90, 1]]) { sh(g, new Path2D("M" + x + " 52 L" + (x + d * 30) + " 26 L" + (x + d * 36) + " 52 L" + (x + d * 8) + " 60 Z"), "#8a8a80", { bb: [Math.min(x, x + d * 36), 26, Math.max(x, x + d * 36), 60], hi: 0.2 }); sh(g, E(x + d * 33, 39, 5, 14), "#3a3a36", { lw: 1.2 }); sh(g, R(x - 4, 44, 8, 12, 2), "#6a6a62", { lw: 1 }); }
  L(g, "M38 58 Q50 70 70 72 L71 300", "#1e1a16", 2.4); L(g, "M90 58 Q80 66 71 74", "#1e1a16", 2.4);
  sh(g, R(70, 296, 18, 24, 2), "#6a6a62", { bb: [70, 296, 88, 320] }); L(g, "M79 320 Q84 400 74 486", "#1e1a16", 2.4);
});
// ---------- milestone 12: interiors (Record Office, Old Building) ----------
// Back-wall faces tile horizontally (64 wide); the wall's base row is solid in the game.
const backWall = (name, kind, win) => prop(name, 64, 128, (g) => {
  const plaster = kind === "plaster";
  sh(g, R(0, 0, 64, 14), plaster ? "#5e554a" : "#4a3a30", { lw: 0 }); L(g, "M0 13.5 L64 13.5", LINE, 1.6); // wall top
  const face = new Path2D("M0 14 L64 14 L64 116 L0 116 Z");
  if (plaster) { sh(g, face, "#c9bea6", { bb: [0, 14, 64, 116], lw: 0 }); clip(g, face, () => { g.fillStyle = "rgba(120,100,70,0.18)"; for (let j = 0; j < 4; j++) { g.beginPath(); g.ellipse(h2(j, 1, 31) * 64, 30 + h2(j, 2, 31) * 70, 14, 8, 0, 0, TAU); g.fill(); } g.fillStyle = "rgba(90,110,80,0.15)"; g.fillRect(0, 96, 64, 20); }); }
  else { brickWall(g, face, [0, 14, 64, 116], "#7d4a38"); clip(g, face, () => { g.fillStyle = "rgba(214,200,170,0.6)"; g.beginPath(); g.moveTo(0, 14); g.lineTo(64, 14); g.lineTo(64, 40 + h2(1, 1, 33) * 30); g.lineTo(30, 70 + h2(2, 1, 33) * 20); g.lineTo(0, 50); g.closePath(); g.fill(); g.fillStyle = "rgba(40,30,20,0.18)"; g.fillRect(0, 100, 64, 16); }); L(g, "M40 30 L46 52 L42 70", "rgba(50,35,25,0.7)", 1.2); }
  if (win) { sh(g, R(14, 30, 36, 44, 2), "#2b3440", { bb: [14, 30, 50, 74] }); g.fillStyle = "rgba(170,190,220,0.35)"; g.fillRect(17, 33, 30, 38); for (let b = 1; b < 4; b++) L(g, `M${14 + b * 9} 30 L${14 + b * 9} 74`, "#3b3530", 2.2); sh(g, R(10, 72, 44, 5, 1), plaster ? "#b8ad96" : "#9a8a72"); }
  sh(g, R(0, 112, 64, 8), plaster ? "#6b4a30" : "#5a4a3e", { lw: 0 }); L(g, "M0 112 L64 112", LINE, 1.2); // skirting
  shadow(g, 32, 124, 40, 6, 0.25);
});
backWall("interior_wall_plaster", "plaster", false);
backWall("interior_wall_plaster_window", "plaster", true);
backWall("interior_wall_brick", "brick", false);
backWall("interior_wall_brick_window", "brick", true);
// tall archive shelf full of file boxes and tied bundles
prop("file_shelf", 128, 160, (g) => {
  shadow(g, 64, 150, 64, 10, 0.3);
  sh(g, R(6, 8, 116, 146, 2), "#6b4a30", { bb: [6, 8, 122, 154] });
  for (let r = 0; r < 4; r++) { const y = 14 + r * 34; sh(g, R(12, y, 104, 30, 1), "#3e2c1f", { lw: 0.8 });
    let x = 14; for (let b = 0; x < 112; b++) { const w = 7 + Math.floor(h2(b, r, 41) * 8), hh = 18 + h2(b, r, 42) * 10, c = ["#c2a77a", "#8b6a48", "#d9cfb6", "#a0824f", "#7f8f6a"][Math.floor(h2(b, r, 43) * 5)];
      if (h2(b, r, 44) > 0.9) { x += w; continue; } const ww = Math.min(w, 114 - x); sh(g, R(x, y + 30 - hh, ww, hh, 0.5), c, { lw: 0.7 }); if (h2(b, r, 45) > 0.6) L(g, `M${x} ${y + 30 - hh / 2} L${x + ww} ${y + 30 - hh / 2}`, "#9b3b32", 1); x += ww + 0.5; } }
  sh(g, R(4, 146, 120, 8, 1), "#5e4129");
});
// metal filing cabinet, one drawer pulled out
prop("filing_cabinet", 64, 112, (g) => {
  shadow(g, 32, 104, 32, 7, 0.3);
  sh(g, R(8, 10, 48, 92, 2), "#7d8478", { bb: [8, 10, 56, 102], hi: 0.2 });
  for (let d = 0; d < 3; d++) { const y = 16 + d * 28, out = d === 1; sh(g, R(out ? 6 : 11, y + (out ? 4 : 0), out ? 52 : 42, 24, 1.5), out ? "#8f978a" : "#737a6e", { lw: 1 }); sh(g, R(27, y + 9 + (out ? 6 : 0), 10, 3, 1), "#c9c3b0", { lw: 0.6 }); if (out) for (let j = 0; j < 6; j++) sh(g, R(10 + j * 7, y - 2, 5, 9, 0.5), j % 2 ? "#d9cfb6" : "#c2a77a", { lw: 0.5 }); }
  g.fillStyle = "rgba(140,70,40,0.25)"; g.beginPath(); g.ellipse(18, 92, 8, 4, 0, 0, TAU); g.fill();
});
// clerk's desk: ledgers, a record page, an unlit oil lamp
prop("office_desk", 160, 112, (g) => {
  shadow(g, 80, 102, 78, 10, 0.3);
  sh(g, R(8, 26, 144, 40, 3), "#7a5a3a", { bb: [8, 26, 152, 66] }); sh(g, R(8, 62, 144, 12, 2), "#5e4129");
  for (const x of [14, 138]) sh(g, R(x, 72, 8, 30, 1), "#4f3a28");
  sh(g, R(22, 30, 36, 26, 1), "#5a4a3e", { lw: 1 }); sh(g, R(25, 32, 30, 22, 1), "#8b6a48", { lw: 0.6 }); // ledger
  sh(g, new Path2D("M66 34 L98 30 L102 56 L70 60 Z"), "#ece6d6", { lw: 0.9 }); for (let j = 0; j < 6; j++) L(g, `M${71 + j * 0.6} ${38 + j * 3.4} L${96 + j * 0.6} ${34.5 + j * 3.4}`, "rgba(60,50,40,0.45)", 0.7);
  sh(g, E(124, 46, 9, 5), "#6a6a62"); sh(g, R(119, 20, 10, 24, 3), "rgba(230,220,180,0.55)", { lw: 1 }); sh(g, R(121, 16, 6, 5, 1), "#3a3a36");
  sh(g, R(108, 52, 12, 6, 1), "#2b2b2b", { lw: 0.6 }); L(g, "M114 52 Q116 44 112 40", "#3a3a36", 1.2);
});
// loose record pages on the floor (no collision)
prop("paper_scatter", 128, 64, (g) => { for (let j = 0; j < 9; j++) { const x = 14 + h2(j, 1, 51) * 92, y = 10 + h2(j, 2, 51) * 38, a = (h2(j, 3, 51) - 0.5) * 1.6; g.save(); g.translate(x, y); g.rotate(a); sh(g, R(-9, -6, 18, 12, 0.5), j % 3 ? "#e3dccb" : "#cfc2a3", { lw: 0.7 }); for (let l = 0; l < 3; l++) L(g, `M-6 ${-3 + l * 3} L6 ${-3 + l * 3}`, "rgba(60,50,40,0.4)", 0.6); g.restore(); } });
// fallen bricks and plaster
prop("rubble_pile", 128, 80, (g) => { shadow(g, 64, 62, 60, 12, 0.3); for (let j = 0; j < 22; j++) { const x = 18 + h2(j, 1, 61) * 92, y = 34 + h2(j, 2, 61) * 30 - Math.max(0, 20 - Math.abs(x - 64) * 0.4) * 0.6, w = 8 + h2(j, 3, 61) * 10, a = (h2(j, 4, 61) - 0.5);
  g.save(); g.translate(x, y); g.rotate(a); sh(g, R(-w / 2, -4, w, 8, 1), ["#8e4f3a", "#a76b51", "#c8bca2", "#7d4433"][Math.floor(h2(j, 5, 61) * 4)], { lw: 0.9 }); g.restore(); }
  g.fillStyle = "rgba(214,200,170,0.35)"; g.beginPath(); g.ellipse(64, 58, 44, 9, 0, 0, TAU); g.fill(); });
// a roof beam fallen across the floor
prop("fallen_beam", 192, 64, (g) => { shadow(g, 96, 50, 92, 9, 0.3); g.save(); g.translate(96, 38); g.rotate(-0.12); sh(g, R(-86, -10, 172, 20, 2), "#6b4a30", { bb: [-86, -10, 86, 10] }); for (let j = 0; j < 4; j++) L(g, `M${-80 + j * 44} -6 Q${-60 + j * 44} 0 ${-40 + j * 44} -4`, "rgba(40,28,18,0.5)", 1); sh(g, new Path2D("M86 -10 L94 -4 L88 2 L94 8 L86 10 Z"), "#5e4129", { lw: 1 }); g.restore(); sh(g, R(18, 46, 12, 8, 1), "#a76b51", { lw: 0.8 }); });
// old teak wardrobe, one door ajar (something could stand behind it)
prop("wardrobe_old", 96, 176, (g) => { shadow(g, 48, 166, 48, 9, 0.3); sh(g, R(8, 10, 80, 152, 3), "#5e4129", { bb: [8, 10, 88, 162] }); sh(g, R(4, 6, 88, 10, 2), "#4f3a28");
  sh(g, R(13, 20, 34, 132, 2), "#6b4a30", { bb: [13, 20, 47, 152] }); sh(g, new Path2D("M49 20 L84 14 L84 158 L49 152 Z"), "#7a5a3a", { bb: [49, 14, 84, 158] }); sh(g, R(49, 20, 6, 132), "#1e1712", { lw: 0 });
  sh(g, E(43, 86, 2.4, 2.4), "#c9a24b", { lw: 0.6 }); for (const y of [40, 120]) L(g, `M18 ${y} L42 ${y}`, "rgba(255,240,220,0.15)", 2); sh(g, R(10, 158, 8, 8, 1), "#3e2c1f"); sh(g, R(78, 158, 8, 8, 1), "#3e2c1f"); });
// the doorway: a tall colonial arch on the upper floor's back wall, faded festival paper still pinned around it
prop("doorway_arch", 128, 192, (g) => {
  sh(g, R(4, 14, 120, 166, 2), "#c8bca2", { bb: [4, 14, 124, 180], lw: 0 });
  const arch = new Path2D("M28 176 L28 70 Q64 18 100 70 L100 176 Z"); sh(g, arch, "#14100e", { lw: 0 });
  clip(g, arch, () => { const gr = g.createLinearGradient(64, 40, 64, 176); gr.addColorStop(0, "rgba(60,70,90,0.15)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(28, 30, 72, 150); });
  sh(g, new Path2D("M20 178 L20 68 Q64 4 108 68 L108 178 L100 178 L100 70 Q64 18 28 70 L28 178 Z"), "#a99c82", { bb: [20, 10, 108, 178] });
  for (let j = 0; j < 9; j++) { const t = j / 8, x = 22 + t * 84, y = 66 - Math.sin(t * PI) * 50 + 6, c = ["#b8705f", "#c9a24b", "#d9cfb6", "#7f8f6a", "#a07a8a"][j % 5]; if (j === 6) continue; g.save(); g.translate(x, y); g.rotate((t - 0.5) * 1.4); sh(g, new Path2D("M-5 0 L5 0 L0 9 Z"), c, { lw: 0.6 }); g.globalAlpha = 0.5; g.restore(); }
  L(g, "M110 120 L118 128 L114 140", "rgba(50,35,25,0.7)", 1.2); sh(g, R(0, 176, 128, 8, 1), "#5a4a3e", { lw: 0 });
});
// a hole in the upper floor: broken planks, darkness below
prop("floor_hole", 128, 96, (g) => { sh(g, new Path2D("M14 44 Q20 14 60 12 Q108 10 116 40 Q122 74 80 84 Q30 92 14 64 Z"), "#0d0b0a", { lw: 1.8 });
  for (const [x1, y1, x2, y2] of [[10, 30, 40, 36], [96, 20, 126, 30], [8, 70, 46, 64], [86, 86, 124, 70]]) L(g, `M${x1} ${y1} L${x2} ${y2}`, "#7d5e3f", 7); for (const [x, y] of [[40, 36], [96, 20], [46, 64], [86, 86]]) sh(g, new Path2D(`M${x - 3} ${y - 4} L${x + 4} ${y} L${x - 2} ${y + 4} Z`), "#7d5e3f", { lw: 0.8 });
  g.fillStyle = "rgba(255,220,160,0.06)"; g.beginPath(); g.ellipse(66, 52, 24, 14, 0, 0, TAU); g.fill(); });
// worn threshold inside a door: where you leave
prop("exit_mat", 96, 32, (g) => { sh(g, R(6, 6, 84, 20, 3), "#6b4a30", { bb: [6, 6, 90, 26] }); clip(g, R(6, 6, 84, 20, 3), () => { for (let x = 6; x < 90; x += 5) L(g, `M${x} 6 L${x + 3} 26`, "rgba(30,20,12,0.35)", 1); }); g.fillStyle = "rgba(255,236,190,0.18)"; g.beginPath(); g.ellipse(48, 22, 40, 8, 0, 0, TAU); g.fill(); });
P.push({ name: "tileset_preview", w: 960, h: 640, scales: [["", 1]], dir: "", draw: (g, i, n, k) => {
  const cols = 15, rows = 10, map = [];
  for (let r = 0; r < rows; r++) { map.push([]); for (let c = 0; c < cols; c++) map[r].push(r >= 8 ? "water" : r === 7 ? "bankw" : c >= 6 && c <= 7 ? "path" : "grass"); }
  const cv = document.createElement("canvas"); cv.width = cv.height = 64; const cg = cv.getContext("2d");
  const draw = (fn, x, y) => { pix(cg, 1, 64, 64, fn); g.drawImage(cv, x, y); };
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const t = map[r][c], x = c * 64, y = r * 64;
    if (t === "water") draw(G.water(61, 0), x, y); else if (t === "bankw") draw(trans(1, G.water(61, 0), G.bank(41), 3, "#c9d3c8"), x, y); else if (t === "path") draw(G.path(11 + ((r + c) % 3)), x, y); else if (r === 6) draw(trans(1, G.bank(41), G.grass(21), 3, "#4a5f30"), x, y); else draw(G.grass(21 + ((r * 7 + c) % 3)), x, y); }
  const put = (name, x, y) => { const p = P.find((q) => q.name === name); g.save(); g.translate(x, y); p.draw(g, 0, 1, 1); g.restore(); };
  put("house_body", 0, -40); put("well", 560, 200); put("tree_small_trunk_1", 820, 150); put("reeds_1", 180, 420); put("reeds_2", 700, 430); put("boat_small", 300, 470); put("lantern_post", 480, 120); put("lantern_lamp", 524, 150); put("fence_bamboo_straight", 640, 360); put("fence_bamboo_post", 704, 360); put("rock_2", 900, 380);
  if (window.KY && KY.chars.htet) { for (const [id, x, y, dir] of [["htet", 430, 210, "down"], ["may_thu", 650, 270, "left"]]) { const c = KY.render(KY.cfg(id), dir, "idle", 0, 6, "full", 1); g.drawImage(c, x, y); } }
  put("house_roof", 0, -40); put("tree_small_canopy_1", 764, 40);
} });
})();
