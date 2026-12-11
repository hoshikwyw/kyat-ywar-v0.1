"use strict";
// Story sequence 2: MATCH FRAMING (storyboard section 5). No fixed traveler appears in any of these.
(() => {
const S = ST, { W, H, sh, R, E, line, glow, light, person, vfill, lin, hi } = ST, TAU = Math.PI * 2, h2 = UI.h2;
// shared: the faded festival gathering photo (villagers outside the old building, faces blurred)
const festPhoto = (g, w, h, o = {}) => {
  vfill(g, 0, 0, w, h, ["#d9c9a6", "#c4b08a"]); g.fillStyle = "#b39c76"; g.fillRect(0, h * 0.78, w, h * 0.22);
  S.oldBuilding(g, w * 0.5, h * 0.8, (h * 0.78) / 576, { intact: true });
  const n = o.n || 13; for (let i = 0; i < n; i++) { const row = i % 2, x = w * (0.08 + ((i * 0.84) / (n - 1))), y = h * (0.9 + row * 0.07); S.memFig(g, x, y, h * (0.34 + row * 0.04), i + (o.seed || 0), { side: 0, filter: "blur(1.5px)" }); }
  if (o.ghost) { const gx = w * o.ghost, gy = h * 0.93; g.save(); g.globalAlpha = 0.85; UI.charAt(g, "ghost", gx, gy, (h * 0.5) / 138, { dir: "down" }); g.restore();
    if (o.wash) { const gr = g.createLinearGradient(gx, gy - h * 0.55, gx, gy); gr.addColorStop(0, `rgba(236,226,204,${o.wash})`); gr.addColorStop(1, `rgba(236,226,204,${o.wash * 0.6})`); g.fillStyle = gr; g.beginPath(); g.ellipse(gx, gy - h * 0.28, w * 0.07, h * 0.34, 0, 0, TAU); g.fill(); } }
  g.fillStyle = "rgba(120,90,50,0.22)"; g.fillRect(0, 0, w, h); UI.vignette(g, w, h, "#5a4632", 0.5, 0.3);
};
S.festPhoto = festPhoto; S.square = (...a) => square(...a);
// shared: the square (houses, old building, well, loudspeaker pole, tea shop) in a given light
const square = (g, mode, o = {}) => {
  UI.sky(g, W, H, mode === "day" ? "dawn" : mode, 0.6); if (o.skyFix) o.skyFix(g); UI.farTrees(g, W, H, mode === "day" ? "dawn" : mode, 0.6);
  UI.village(g, W, H, mode, { ground: 0.64, scale: 0.55, festival: o.festival !== false, lamp: o.lamp, lit: o.lit });
  S.ground(g, 0.64 * H - 2, o.groundCols || ["#5a4c3a", "#2e271e"]);
  S.pole(g, 980, 470, 230, 1.1, o.poleCol || "#3a2e24");
  if (!o.noWell) S.well(g, 520, 530, 0.62);
};
// ---------- MATCH_START: night falls ----------
S.add("MATCH_START", "", (g) => {
  square(g, "dusk", { lit: true, groundCols: ["#3a3430", "#15120f"], poleCol: "#1a1512", skyFix: (x) => { vfill(x, 0, 0, W, 300, ["rgba(14,22,58,0.85)", "rgba(30,40,90,0.5)", "rgba(30,40,90,0)"]); line(x, "M0 404 Q640 392 1280 404", "rgba(242,150,70,0.6)", 6); } });
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(70,80,140,0.55)"; g.fillRect(0, 0, W, H); g.restore();
  // lanterns in doorways (one by one: two still dark)
  for (const [x, y, lit] of [[118, 452, 1], [300, 452, 1], [455, 446, 0], [800, 452, 1], [880, 452, 1], [1060, 448, 0]]) S.lantern(g, x, y, 0.9, !!lit, { big: true });
  S.stars(g, 26, 150, 0.45, 4);
  UI.fog(g, W, H, 3, 0.28, 0.55, 0.72); UI.fog(g, W, H, 8, 0.2, 0.6, 0.7);
  S.fin.modern(g, { cool: 0.12, vig: 0.45, calm: 0.62, seed: 201 });
});
// ---------- MATCH_MORNING_A: everyone is still here ----------
S.add("MATCH_MORNING_A", "", (g) => {
  square(g, "dawn", { lamp: false, groundCols: ["#6e604c", "#3a3126"] });
  g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = "rgba(128,128,128,0.45)"; g.fillRect(0, 0, W, H); g.restore();
  // muddy crossing footprints, some towards the misty river path (right) and back
  const pts = []; for (let i = 0; i < 16; i++) { const t = i / 15; pts.push([380 + t * 860, 560 - t * 90 + (i % 2) * 10, -0.3]); pts.push([1200 - t * 760, 486 + t * 70 + (i % 2) * 10, 2.8]); } for (let i = 0; i < 10; i++) pts.push([200 + i * 60, 600 + (i % 2) * 12, 1.4]);
  S.footprints(g, pts, 1.1, "rgba(50,38,26,0.45)");
  for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(90,74,54,0.35)"; g.beginPath(); g.ellipse(h2(i, 1, 5) * W, 520 + h2(i, 2, 5) * 60, 40 + h2(i, 3, 5) * 50, 6, 0, 0, TAU); g.fill(); }
  // burned-out lanterns, thin smoke
  for (const [x, y] of [[300, 452], [800, 452], [880, 452]]) { S.lantern(g, x, y, 0.9, false); for (let k = 0; k < 2; k++) line(g, `M${x + k * 3} ${y - 14} Q${x - 8 + k * 6} ${y - 40} ${x + 4} ${y - 64} Q${x + 14} ${y - 86} ${x + 2} ${y - 110}`, "rgba(220,220,220,0.3)", 2); }
  // tea-shop table set for a group, steam rising
  S.stool(g, 180, 600, 1.4, "#4a6f8a"); S.stool(g, 330, 606, 1.4, "#9C3B32");
  sh(g, R(150, 540, 220, 16, 4), "#8b6a48", 2); for (const x of [170, 355]) sh(g, R(x - 4, 556, 8, 46, 2), "#6b4a30", 1.4);
  for (const [x, st] of [[180, 1], [215, 0], [250, 1], [285, 1], [320, 0]]) S.cup(g, x, 528, 0.6, { full: true, steam: !!st });
  UI.fog(g, W, H, 5, 0.34, 0.5, 0.68); UI.fog(g, W, H, 12, 0.2, 0.62, 0.75);
  S.fin.modern(g, { cool: 0.1, vig: 0.38, calm: 0.55, seed: 202 });
});
// ---------- MATCH_MORNING_B: one cup too many ----------
S.add("MATCH_MORNING_B", "", (g) => {
  S.blur(g, 9, (x) => { square(x, "dawn", { lamp: false, festival: true }); UI.fog(x, W, H, 5, 0.4, 0.4, 0.7); });
  g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = "rgba(128,128,128,0.4)"; g.fillRect(0, 0, W, H); g.restore();
  // empty low stool behind the table
  S.stool(g, 820, 430, 3.4, "#9C3B32");
  // the table top in close-up (fills the middle, falls off before the subtitle band)
  sh(g, "M-20 420 L1300 420 L1300 600 L-20 600 Z", "#8b6a48", 0); for (let i = 0; i < 9; i++) line(g, `M-20 ${428 + i * 19} Q640 ${424 + i * 19 + (i % 3) * 3} 1300 ${430 + i * 19}`, "rgba(60,40,24,0.22)", 2);
  line(g, "M-20 420 L1300 420", "rgba(255,230,190,0.35)", 3); vfill(g, 0, 600, W, H - 600, ["#4a3424", "#1e140d"]);
  // used cups (dregs) and the one full, cold cup in front of the empty stool
  for (const [x, y, s] of [[210, 500, 2.0], [400, 470, 1.8], [560, 520, 2.1], [1040, 480, 1.9], [1170, 540, 2.2]]) { g.fillStyle = "rgba(40,26,16,0.25)"; g.beginPath(); g.ellipse(x + 6, y + 36 * s * 0.5, 30 * s * 0.55, 6 * s * 0.6, 0, 0, TAU); g.fill(); S.cup(g, x, y, s * 1.25); }
  S.cup(g, 820, 490, 2.9, { full: true });
  // a single drop sliding upward (trail below it)
  g.fillStyle = "rgba(60,40,24,0.35)"; g.beginPath(); g.moveTo(951, 588); g.quadraticCurveTo(946, 560, 941, 524); g.lineTo(961, 524); g.quadraticCurveTo(956, 560, 951, 588); g.fill(); g.fillStyle = "rgba(200,215,225,0.25)"; g.beginPath(); g.moveTo(951, 586); g.quadraticCurveTo(947, 560, 943, 526); g.lineTo(959, 526); g.quadraticCurveTo(955, 560, 951, 586); g.fill(); sh(g, "M951 500 Q963 500 963 513 Q962 524 951 536 Q940 524 939 513 Q939 500 951 500 Z", "rgba(215,228,236,0.9)", 1.4, "rgba(60,50,40,0.6)"); g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.ellipse(947, 508, 2.6, 3.4, 0, 0, TAU); g.fill();
  S.fin.modern(g, { cool: 0.12, vig: 0.42, calm: 0.6, seed: 203 });
});
// ---------- MATCH_BANISH: plate (portrait area left-centre, beside the signboard post) ----------
S.add("MATCH_BANISH", "", (g) => {
  vfill(g, 0, 0, W, 470, ["#8fa4b8", "#d9c49a", "#f0d6a6"]);
  S.hills(g, 360, 60, "#9a9478", 2); S.treeLine(g, 420, "#5a6040", 5, 0.8);
  // the road out into a wall of fog (right)
  vfill(g, 0, 430, W, H - 430, ["#7a6a4e", "#3a3024"]);
  sh(g, "M820 430 L940 430 L1280 640 L1280 720 L560 720 Z", "#b49a72", 0);
  for (const [x, s] of [[760, 1.1], [1000, 0.9], [1180, 1.3]]) { const F = window.TILES.foliage; line(g, `M${x} 440 L${x} ${330 - 60 * s}`, "#3a2e22", 10 * s); F(g, x, 300 - 80 * s, 90 * s, 110 * s, x, ["#4a5232", "#5a6a3a", "#6f7f46"]); }
  g.save(); g.globalCompositeOperation = "screen"; const gr = g.createRadialGradient(1010, 420, 20, 1010, 420, 380); gr.addColorStop(0, "rgba(255,255,252,0.95)"); gr.addColorStop(0.5, "rgba(245,245,240,0.6)"); gr.addColorStop(1, "rgba(245,245,240,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  UI.fog(g, W, H, 4, 0.5, 0.5, 0.66);
  // long shadows
  for (const [x, y, l] of [[300, 640, 380], [760, 470, 300], [1000, 450, 260]]) { g.fillStyle = "rgba(30,20,12,0.28)"; g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y); g.lineTo(x - l + 20, y + 40); g.lineTo(x - l - 10, y + 40); g.closePath(); g.fill(); }
  // the blank signboard: post at x=300; the portrait goes to the right of the post (left-centre), eye level
  S.signboard(g, 300, 640, 1.6, { tilt: 0.05 });
  // the post runs on up; the portrait print is pinned to it at eye level: area centre (330,215), about 176x216
  sh(g, R(287, 90, 26, 240, 3), "#6b4a30", 2.4); hi(g, R(287, 90, 26, 240, 3), 0.15, [287, 90, 313, 330]); sh(g, E(330, 116, 4.5, 4.5), "#8a8478", 1.6);
  light(g, 200, 60, 600, "#ffd79a", 0.18);
  S.fin.modern(g, { warm: 0.16, vig: 0.4, calm: 0.58, seed: 204 });
});
// ---------- MATCH_CAUGHT: plate (portrait floats in the puddle, lower centre) ----------
S.add("MATCH_CAUGHT", "", (g) => {
  vfill(g, 0, 0, W, H, ["#0b0f18", "#111822", "#0d1117"]);
  S.treeLine(g, 330, "#070a10", 3, 1.4); UI.fog(g, W, H, 6, 0.16, 0.35, 0.55);
  // river on the right, path along it
  vfill(g, 760, 360, 520, 360, ["#16202c", "#0c121a"]); for (let i = 0; i < 12; i++) line(g, `M${800 + h2(i, 1, 3) * 440} ${380 + h2(i, 2, 3) * 200} l${30 + h2(i, 3, 3) * 50} 0`, "rgba(150,170,190,0.15)", 2);
  sh(g, "M0 370 L760 360 Q820 500 900 720 L0 720 Z", "#2a241c", 0);
  // reeds
  for (let i = 0; i < 70; i++) { const x = (i < 40 ? 0 : 760) + h2(i, 4, 6) * (i < 40 ? 260 : 520), yb = 380 + h2(i, 5, 6) * 260, hh = 60 + h2(i, 6, 6) * 120; line(g, `M${x} ${yb} Q${x + 6} ${yb - hh * 0.6} ${x + 2 + (h2(i, 7, 6) - 0.5) * 30} ${yb - hh}`, "#0e1410", 3); }
  // the lantern on its side, beam along the path into the fog
  g.save(); g.globalCompositeOperation = "lighter"; const bx = 300, by = 450; const gr = g.createLinearGradient(bx, by, 1000, 380); gr.addColorStop(0, "rgba(255,200,120,0.5)"); gr.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(bx, by - 10); g.lineTo(1000, 290); g.lineTo(1000, 480); g.lineTo(bx, by + 12); g.closePath(); g.fill(); g.restore();
  UI.fog(g, W, H, 9, 0.18, 0.45, 0.62);
  S.lantern(g, 290, 448, 2.3, true, { rot: -Math.PI / 2 }); glow(g, 290, 450, 160, "#f2a45a", 0.3);
  S.risingDrops(g, 460, 300, 420, 140, 16, 7);
  // the puddle (empty surface for the portrait): centre (640,500), about 340x150
  const pd = new Path2D("M452 500 Q460 436 560 424 Q650 412 740 426 Q830 440 828 500 Q826 560 720 576 Q620 588 540 574 Q448 560 452 500 Z");
  g.save(); g.clip(pd); g.fillStyle = lin(g, 0, 420, 0, 580, ["#0a0e14", "#141c26"]); g.fillRect(440, 410, 400, 180); g.fillStyle = lin(g, 450, 0, 830, 0, ["rgba(255,190,110,0.28)", "rgba(255,190,110,0.04)"]); g.fillRect(440, 410, 400, 180); line(g, "M500 470 Q640 462 790 470", "rgba(255,210,150,0.12)", 2); light(g, 480, 480, 110, "#f2a45a", 0.22); g.restore();
  line(g, pd, "rgba(255,200,130,0.25)", 2.2); line(g, "M470 470 Q560 430 700 428", "rgba(255,220,170,0.35)", 1.6);
  S.fin.modern(g, { cool: 0.14, vig: 0.5, calm: 0.62, seed: 205 });
});
// ---------- LOST_VIEW: one of the lost (faded old print; living lights stay in colour) ----------
S.add("LOST_VIEW", "", (g) => {
  square(g, "day", { lamp: false, festival: true, groundCols: ["#a89070", "#7a6448"] });
  S.put(g, "bunting_faded_1", 300, 300, 1.2); S.put(g, "bunting_faded_2", 640, 300, 1.2);
  for (const [x, y, hh, sd] of [[150, 560, 150, 0], [270, 600, 170, 1], [420, 540, 140, -1], [700, 560, 150, 0], [830, 600, 168, 1], [1100, 580, 160, -1], [1210, 540, 140, 0]]) S.memFig(g, x, y, hh, x % 4, { side: sd, filter: "blur(2.4px)" });
  S.fin.old(g, { amt: 0.9, haze: 0.28, stains: 4, seed: 206 });
  // the living: small warm lights in full colour, moving (soft trails)
  for (const [x, y, dx] of [[520, 470, -1], [600, 480, 1], [760, 462, 1]]) { for (let k = 1; k <= 4; k++) light(g, x - dx * k * 10, y + k * 1.5, 16, "#f2a45a", 0.08); light(g, x, y, 60, "#f2a45a", 0.35); light(g, x, y, 10, "#fff0c0", 0.9); }
});
// ---------- TRAVELERS_WIN_A: the borrowed face fades from the print ----------
S.add("TRAVELERS_WIN_A", "", (g) => {
  vfill(g, 0, 0, W, H, ["#6b4a30", "#4a3220"]);
  for (let i = 0; i < 11; i++) { line(g, `M0 ${30 + i * 64} Q640 ${24 + i * 64 + (i % 3) * 6} 1280 ${34 + i * 64}`, "rgba(30,18,10,0.3)", 2.4); for (let k = 0; k < 6; k++) line(g, `M${h2(i, k, 2) * W} ${40 + i * 64} l${60 + h2(i, k, 3) * 120} 1`, "rgba(255,220,170,0.08)", 1.4); }
  UI.photoPrint(g, 300, 90, 680, 440, -0.04, (x, w, h) => festPhoto(x, w, h, { n: 12, seed: 3, ghost: 0.62, wash: 0.7 }), 0.6);
  // sun beams and dust
  g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 4; i++) { const x0 = -200 + i * 180; g.fillStyle = lin(g, x0, 0, x0 + 700, 720, ["rgba(255,226,170,0.14)", "rgba(255,226,170,0)"]); g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 + 90, 0); g.lineTo(x0 + 900, 720); g.lineTo(x0 + 700, 720); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,240,210,${0.2 + h2(i, 4, 2) * 0.4})`; g.beginPath(); g.arc(h2(i, 1, 2) * W, h2(i, 2, 2) * 520, 1 + h2(i, 3, 2) * 1.6, 0, TAU); g.fill(); }
  S.fin.modern(g, { warm: 0.22, vig: 0.4, calm: 0.6, seed: 207 });
});
// ---------- TRAVELERS_WIN_B: the road is open (backlit, unidentifiable) ----------
S.add("TRAVELERS_WIN_B", "", (g) => {
  vfill(g, 0, 0, W, 430, ["#6f87a8", "#e6c49a", "#ffd9a0"]);
  light(g, 680, 360, 420, "#ffd590", 0.5); light(g, 680, 360, 60, "#fff6d8", 0.9);
  S.hills(g, 380, 50, "#9a8a7a", 2); S.hills(g, 410, 30, "#7a6e5e", 6);
  vfill(g, 0, 400, W, H - 400, ["#5a5a3c", "#26241a"]);
  sh(g, "M640 400 L720 400 L1020 720 L280 720 Z", "#8a7454", 0); line(g, "M680 402 L640 720", "rgba(255,220,160,0.15)", 6);
  const F = window.TILES.foliage; for (const [x, s] of [[120, 1.4], [300, 1.0], [1000, 1.0], [1180, 1.5]]) { line(g, `M${x} ${470 + 60 * s} L${x} ${260 - 40 * s}`, "#2a2418", 14 * s); F(g, x, 230 - 60 * s, 110 * s, 140 * s, x, ["#2e3320", "#3a4228", "#46502e"]); }
  UI.fog(g, W, H, 2, 0.35, 0.5, 0.62);
  // dew glints
  for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(255,240,200,0.6)"; g.fillRect(h2(i, 1, 3) * W, 520 + h2(i, 2, 3) * 120, 2, 2); }
  // four small backlit silhouettes with bags
  for (const [x, y, hh, k] of [[640, 470, 74, 0], [680, 466, 70, 1], [610, 462, 64, 2], [712, 460, 62, 3]]) { const dark = "#191510"; person(g, x, y, hh, { shirt: dark, longyi: dark, hair: dark, skin: dark, bun: k === 2, basket: dark }); g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = "rgba(255,210,140,0.35)"; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y - hh * 0.92, hh * 0.08, hh * 0.09, 0, Math.PI, TAU); g.stroke(); g.restore(); g.fillStyle = "rgba(20,14,8,0.4)"; g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y); g.lineTo(x + 30, y + 120); g.lineTo(x + 10, y + 120); g.closePath(); g.fill(); }
  S.fin.modern(g, { warm: 0.18, vig: 0.4, calm: 0.58, seed: 208 });
});
// ---------- GHOST_WINS_A: the lanterns go out (right half already an old print) ----------
S.add("GHOST_WINS_A", "", (G) => { const old = S.off(G, (g) => {
  vfill(g, 0, 0, W, 380, ["#0b1020", "#1a2540"]); S.stars(g, 40, 260, 0.5, 6);
  S.treeLine(g, 330, "#0c1018", 7, 1.0);
  S.oldBuilding(g, 640, 360, 0.22);
  vfill(g, 0, 356, W, H - 356, ["#2a241c", "#120f0b"]); sh(g, "M610 356 L670 356 L1000 720 L280 720 Z", "#3c3428", 0);
  S.house(g, 140, 600, 0.82); S.house(g, 1140, 600, 0.82, { flip: true }); S.house(g, 380, 450, 0.42); S.house(g, 900, 450, 0.42, { flip: true });
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(40,50,90,0.7)"; g.fillRect(0, 0, W, H); g.restore();
  // lantern posts along the lane: only the nearest left one is still lit
  const posts = [[300, 640, 1.2], [470, 480, 0.75], [560, 410, 0.45], [980, 640, 1.2], [810, 480, 0.75], [720, 410, 0.45]];
  for (const [x, yb, s] of posts) { sh(g, R(x - 4 * s, yb - 200 * s, 8 * s, 200 * s, 2), "#3a2e22", 1.6); S.lantern(g, x, yb - 190 * s, 1.4 * s, x === 300, { big: true }); if (x !== 300) line(g, `M${x} ${yb - 196 * s} Q${x - 6 * s} ${yb - 230 * s} ${x + 3 * s} ${yb - 260 * s}`, "rgba(200,200,210,0.25)", 1.6 * s); }
  UI.fog(g, W, H, 11, 0.18, 0.45, 0.62); }); const g = G; S.blit(g, old);
  // the right part already a faded, water-damaged print (ragged boundary just right of centre)
  const edge = new Path2D(); edge.moveTo(W, 0); edge.lineTo(700, 0); for (let y = 0; y <= H; y += 12) edge.lineTo(700 + Math.sin(y * 0.021) * 34 + Math.sin(y * 0.09) * 8 + (h2(y, 3, 1) - 0.5) * 5, y); edge.lineTo(W, H); edge.closePath();
  g.save(); g.clip(edge); g.drawImage(old, 0, 0, W, H); g.globalCompositeOperation = "saturation"; g.fillStyle = "rgba(128,128,128,1)"; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "screen"; g.fillStyle = "rgba(120,92,60,0.42)"; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(220,190,140,1)"; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over"; g.fillStyle = "rgba(210,190,150,0.08)"; g.fillRect(0, 0, W, H); S.stains(g, 13, 3); for (let i = 0; i < 12; i++) { const x = 720 + h2(i, 9, 2) * 560; line(g, `M${x} 0 L${x + (h2(i, 3, 2) - 0.5) * 20} ${H}`, "rgba(250,240,220,0.12)", 1); } g.restore();
  line(g, edge, "rgba(240,225,190,0.12)", 3);
  S.fin.modern(g, { vig: 0.45, calm: 0.6, seed: 209 });
});
// ---------- GHOST_WINS_B: new faces (album by candlelight) ----------
S.add("GHOST_WINS_B", "", (g) => {
  vfill(g, 0, 0, W, H, ["#1e140d", "#120c08"]); for (let i = 0; i < 12; i++) line(g, `M0 ${i * 64 + 20} Q640 ${i * 64 + 14} 1280 ${i * 64 + 26}`, "rgba(0,0,0,0.3)", 2);
  // album: two pages, cloth cover edge
  sh(g, "M170 84 L1110 84 L1130 600 L150 600 Z", "#3a2a3a", 2.4); sh(g, "M190 98 L640 104 L640 586 L172 586 Z", "#e6dcc6", 2); sh(g, "M640 104 L1090 98 L1108 586 L640 586 Z", "#ebe2ce", 2);
  g.fillStyle = lin(g, 590, 0, 690, 0, ["rgba(60,40,20,0)", "rgba(60,40,20,0.35)", "rgba(60,40,20,0)"]); g.fillRect(590, 100, 100, 486);
  // the large festival print on the left page
  UI.photoPrint(g, 216, 150, 390, 290, -0.015, (x, w, h) => festPhoto(x, w, h, { n: 11, seed: 6 }), 0.9);
  for (const [cx, cy, dx, dy] of [[216, 150, 1, 1], [606, 150, -1, 1], [216, 440, 1, -1], [606, 440, -1, -1]]) { g.fillStyle = "#2a2420"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx * 22, cy); g.lineTo(cx, cy + dy * 22); g.closePath(); g.fill(); }
  // new photo corners on the right page holding small prints just starting to fade
  const slots = [[690, 150], [850, 150], [690, 330], [850, 330], [1000, 240]]; slots.forEach(([x, y], i) => { const w = 120, hh = 140; UI.photoPrint(g, x, y, w, hh, (h2(i, 1, 1) - 0.5) * 0.06, (gg, iw, ih) => { gg.fillStyle = lin(gg, 0, 0, 0, ih, ["#cfc6b4", "#bdb29c"]); gg.fillRect(0, 0, iw, ih); gg.fillStyle = `rgba(150,110,60,${0.15 + i * 0.06})`; gg.fillRect(0, 0, iw, ih); }, 0.4 + i * 0.1);
    for (const [cx, cy, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + hh, 1, -1], [x + w, y + hh, -1, -1]]) { g.fillStyle = "#1e1a16"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx * 14, cy); g.lineTo(cx, cy + dy * 14); g.closePath(); g.fill(); } });
  // a single drop of water on the page
  g.fillStyle = "rgba(200,190,170,0.5)"; g.beginPath(); g.ellipse(520, 510, 12, 8, 0, 0, TAU); g.fill(); g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(516, 507, 3, 2, 0, 0, TAU); g.fill();
  // candle (left), warm light and deep shadow
  sh(g, R(60, 380, 50, 170, 6), "#e8dcc0", 2); sh(g, E(85, 550, 60, 14), "#5a4632", 2); line(g, "M85 380 L85 368", LINE_, 2); sh(g, "M85 330 Q96 352 85 370 Q74 352 85 330 Z", "#ffd27a", 0); light(g, 85, 352, 40, "#fff2c0", 0.7);
  glow(g, 85, 350, 700, "#f2a45a", 0.25); g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = lin(g, 0, 0, W, 0, ["rgba(255,230,190,1)", "rgba(120,90,70,1)"]); g.fillRect(0, 0, W, H); g.restore();
  S.fin.modern(g, { warm: 0.18, vig: 0.55, calm: 0.62, seed: 210 });
});
const LINE_ = ST.LINE;
})();
