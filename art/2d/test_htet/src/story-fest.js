"use strict";
// Story sequence 4: THE LAST FESTIVAL NIGHT (storyboard section 7), 9 images in festival/.
// The young grandfather (FEST_02, FEST_07) is "htet_young": Htet's own head and face code (owner decision 2026-12-11) in his era's
// clothes (plain white shirt, checked longyi, slippers), with no camera, bag or jacket.
// Past-era villagers, young Daw Aye Kyi, Mi Mi, the photographer, the announcer and the clerk are
// undesigned: always from behind, faceless profile, silhouette, blurred, far, or cropped to a hand. Young Khin Mya uses the
// "khin_young" derivation of her own design (story-chars.js).
(() => {
const S = ST, { W, H, sh, R, E, line, glow, light, fig, bust, person, vfill, lin, hi } = ST, TAU = Math.PI * 2, h2 = UI.h2;
const DIR = "festival";
// the young grandfather: Htet's design, jacket recoloured into a plain white shirt, camera layer removed, checked longyi
const SAD_BROW = "M42.6 25.4 L47.6 24 M52.4 24 L57.4 25.4";
const YG = { cm: 170, shW: 0.94, layers: [], props: [], lower: { type: "longyi", col: "#4c5368", bands: [0.12, 0.3, 0.48, 0.66, 0.84], bandCol: "#737b96", checks: 6, knot: true }, feet: { type: "slipper", col: "#3B3A35", strap: "#2a2926" } };
YG.torso = function (g, ctx) { const { tone, RR, PD, P, group, ln } = KY.h, SH = "#EEE9DC", v = ctx.view; // plain white shirt with a small band collar
  if (v === "front") { group(g, [P(RR(34, 46, 32, 63, 7), SH)]); ln(g, "M44.6 46.4 Q50 50.6 55.4 46.4", tone(SH, -0.25), 0.9); ln(g, "M50 50 L50 108", tone(SH, -0.12), 0.6); }
  else if (v === "back") { group(g, [P(RR(33, 46, 34, 64.5, 7), SH, { vy: 0.2 })]); ln(g, "M41 48 Q50 45 59 48", tone(SH, -0.25), 0.8); }
  else { group(g, [P(RR(39, 46, 21, 63, 8), SH, { vy: 0.2 })]); ln(g, "M54 46.5 Q57.5 48.5 59.5 46.8", tone(SH, -0.25), 0.8); } };
const YGREP = [['J = "#5E6B3A", JD = "#4F5B30"', 'J = "#EEE9DC", JD = "#D6CEBB"'], ['NOTE = "#2F4A35"', 'NOTE = "#D6CEBB"']];
S.derive("htet", "htet_young", YGREP, Object.assign({}, YG, { face: { shape: "oval", mouth: "warm" } }));
S.derive("htet", "htet_young_offer", YGREP, Object.assign({}, YG, { face: { shape: "oval", mouth: "calm", brow: 0.75 }, armHook: (sd, an, q, al, be) => (sd === 1 ? [0.42, 0.42] : [al, be]) }));
S.derive("htet", "htet_young_down", YGREP, Object.assign({}, YG, { face: { shape: "oval", mouth: "gruff", lowered: true, browShape: SAD_BROW } }));
const FEST = ["#e8dcc4", "#d9cdb3", "#efe3cf", "#cfc3aa", "#e2d2c0", "#d8c8a8"], LON = ["#8a6a5a", "#7a7a62", "#6a5a6a", "#8a7a5a", "#5a6a7a", "#7a5a4a"];
const scribble = (g, x, y, w, h, rows, col = "rgba(50,40,30,0.5)", seed = 1, upto = 1) => { for (let r = 0; r < rows * upto; r++) { const yy = y + (r + 0.6) * (h / rows); let xx = x + 4; g.save(); g.strokeStyle = col; g.lineWidth = Math.max(1, h / rows / 7); g.beginPath(); g.moveTo(xx, yy); while (xx < x + w - 4) { const st = 3 + h2(r, xx, seed) * 5; g.quadraticCurveTo(xx + st / 2, yy - (h / rows) * 0.25 * (h2(xx, r, seed + 1) - 0.3), xx + st, yy); xx += st; if (h2(xx, r, seed + 2) < 0.08) { xx += 8; g.moveTo(xx, yy); } } g.stroke(); g.restore(); } };
S.scribble = scribble;
// a festival-era villager facing the camera, face lost to softness (front view, no features)
const villager = (g, x, y, h, i, o = {}) => person(g, x, y, h, Object.assign({ front: true, shirt: FEST[i % 6], longyi: LON[(i * 5) % 6], longyiStripe: "rgba(240,230,210,0.35)", hair: "#2e2620", skin: "#b08868", bun: i % 3 === 1, filter: `blur(${o.blur ?? 1.6}px)` }, o));
// the gathering outside the old building (FEST_03 layout; reused by FEST_09 and EPI_01); gap = index of the empty place in the back row
S.gathering = (g, o = {}) => {
  if (!o.noBg) { vfill(g, 0, 0, W, 470, o.sky || ["#c9a87a", "#e6c896", "#f0dcb0"]); vfill(g, 0, 460, W, H - 460, o.ground || ["#9a8462", "#6a5840"]); }
  S.oldBuilding(g, 640, 478, 0.78, { intact: true });
  if (o.bunting !== false) { S.put(g, "bunting_faded_1", 160, 70, 1.1); S.put(g, "bunting_faded_2", 860, 70, 1.1); }
  const b = o.blur ?? 1.6, gap = o.gap ?? -1; let k = 0;
  for (let i = 0; i < 17; i++) { const x = 130 + i * 64; if (i === gap || Math.abs(x - 640) < 40) { k++; continue; } villager(g, x, 468, 136, k++, { blur: b }); } // back row, standing
  for (let i = 0; i < 16; i++) { const x = 162 + i * 64; if (Math.abs(x - 640) < 40) { k++; continue; } villager(g, x, 500, 132, k++, { blur: b }); } // second row, standing
  for (let i = 0; i < 14; i++) villager(g, 200 + i * 68, 552, 118, k++, { blur: b }); // front row, seated on stools and mats
  sh(g, R(150, 518, 980, 36, 4), "#6a5440", 1.6); for (let i = 0; i < 14; i++) sh(g, E(200 + i * 68, 520, 22, 6), ["#4a6f8a", "#9C3B32", "#7a6a4a"][i % 3], 1.2);
  for (let i = 0; i < 16; i++) villager(g, 170 + i * 62, 586, 62, k++, { blur: b }); // children, cross-legged in front
  sh(g, R(140, 566, 1000, 22, 4), "#a89270", 1.4);
};
const doorway = (g, x, yb, s = 1, o = {}) => { g.save(); g.translate(x, yb); g.scale(s, s); const P = "M-120 0 L-120 -300 Q0 -400 120 -300 L120 0 L80 0 L80 -290 Q0 -350 -80 -290 L-80 0 Z"; sh(g, P, o.col || "#9a7a5e", 2.4); g.save(); g.clip(new Path2D(P)); for (let y = -400; y < 0; y += 16) line(g, `M-130 ${y} L130 ${y}`, "rgba(60,36,24,0.35)", 1.2); for (let y = -400; y < 0; y += 16) for (let xx = -130 + ((y / 16) % 2) * 14; xx < 130; xx += 28) line(g, `M${xx} ${y} L${xx} ${y + 16}`, "rgba(60,36,24,0.25)", 1); g.restore();
  if (o.vines !== false) { g.fillStyle = "#3f5a2c"; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(-110 + h2(i, 1, 3) * 40 + (i % 2) * 190, -30 - h2(i, 2, 3) * 260, 12, 7, h2(i, 3, 3) * 3, 0, TAU); g.fill(); } } g.restore(); };
S.doorway = doorway;
const longBoat = (g, x, y, len, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); sh(g, `M0 0 Q${len * 0.08} 30 ${len * 0.2} 34 L${len * 0.85} 34 Q${len * 0.96} 30 ${len} -6 Q${len * 0.5} 8 0 0 Z`, "#6e5038", 2.4); line(g, `M6 4 Q${len * 0.5} 14 ${len - 6} 0`, "rgba(240,220,180,0.3)", 2); g.restore(); };
const tornCorner = (g, corner = "tr") => { g.save(); if (corner === "tr") { g.translate(W, 0); g.scale(-1, 1); } g.fillStyle = "#1a130d"; g.beginPath(); g.moveTo(0, 0); g.lineTo(230, 0); for (let i = 0; i < 12; i++) g.lineTo(230 - i * 20 + (h2(i, 4, 1) - 0.5) * 14, i * 15 + (h2(i, 5, 1) - 0.5) * 10); g.lineTo(0, 190); g.closePath(); g.fill(); g.strokeStyle = "rgba(240,225,190,0.5)"; g.lineWidth = 2; g.stroke(); g.restore(); };

// ---------- FEST_01: the river village ----------
S.add("FEST_01", DIR, (g) => {
  vfill(g, 0, 0, W, 330, ["#9fb8c8", "#e6dcc4"]); S.hills(g, 210, 60, "#8a9a76", 2); S.hills(g, 250, 40, "#6f8a50", 5);
  S.oldBuilding(g, 700, 330, 0.42, { intact: true }); S.treeLine(g, 340, "#5a7040", 8, 0.55);
  // far bank: stilt houses along a curving bank, streamers between them
  for (let i = 0; i < 9; i++) { const t = i / 8, x = 60 + t * 1160, y = 420 - Math.sin(t * Math.PI) * 30; S.house(g, x, y, 0.3 + 0.03 * Math.sin(i * 2)); }
  for (let i = 0; i < 4; i++) S.put(g, i % 2 ? "bunting_faded_2" : "bunting_faded_1", 120 + i * 270, 300 - (i % 2) * 14, 0.7);
  vfill(g, 0, 404, W, 40, ["#9a8a62", "#7a8a5a"]);
  // the river
  vfill(g, 0, 440, W, H - 440, ["#8aa4b0", "#5a7480"]); for (let i = 0; i < 40; i++) line(g, `M${h2(i, 1, 6) * W} ${450 + h2(i, 2, 6) * 250} l${30 + h2(i, 3, 6) * 70} 0`, "rgba(255,255,255,0.25)", 2);
  // people washing and carrying baskets on the bank (small, no faces)
  for (const [x, pose, sd, bk] of [[160, "reach", 1, 0], [230, "carry", -1, 1], [420, "stand", 1, 1], [600, "reach", -1, 0], [880, "carry", 1, 1], [1010, "stand", 0, 0], [1120, "reach", -1, 0]]) person(g, x, 446, 54, { pose, side: sd, shirt: FEST[x % 6], longyi: LON[x % 6], bun: x % 2 === 0, basket: bk ? "#a07a4a" : null, pot: pose === "carry" ? "#9a6a4a" : null, filter: "blur(0.6px)" });
  // wooden boats
  S.put(g, "boat_small", 280, 500, 0.9); S.put(g, "boat_small", 820, 560, 1.1, { flip: true }); person(g, 420, 556, 60, { side: 1, shirt: "#d9cdb3", longyi: "#6a5a4a", pose: "reach", filter: "blur(0.8px)" }); line(g, "M440 520 L500 600", "#5a4030", 3);
  S.fin.old(g, { amt: 0.85, haze: 0.24, stains: 3, seed: 401 });
});
// ---------- FEST_02: the morning boat ----------
S.add("FEST_02", DIR, (g) => {
  vfill(g, 0, 0, W, 380, ["#c8c4b8", "#e8e0d0"]); S.treeLine(g, 330, "#9a9a88", 3, 0.6); vfill(g, 0, 330, W, H - 330, ["#a8b0b0", "#7a8488"]);
  for (let i = 0; i < 30; i++) line(g, `M${h2(i, 1, 2) * W} ${350 + h2(i, 2, 2) * 200} l${30 + h2(i, 3, 2) * 60} 0`, "rgba(255,255,255,0.3)", 2);
  UI.fog(g, W, H, 4, 0.4, 0.4, 0.6);
  // the long boat, closer now, pulling away to the right, with a cloth shade
  for (const x of [700, 920]) sh(g, R(x, 300, 7, 190, 2), "#5a4030", 1.4); sh(g, "M684 298 L936 298 L948 316 L672 316 Z", "#d8ccb0", 1.6);
  // the seat in the shade (a plank bench), and the feverish girl wrapped in a cloth on it (young Khin Mya), as before
  sh(g, R(706, 444, 212, 9, 2), "#6a4c34", 1.4); for (const x of [716, 904]) sh(g, R(x, 452, 6, 22, 1), "#5a4030", 1.2);
  g.save(); g.translate(-124, -33.6); g.scale(1.2, 1.2); g.save(); g.filter = "blur(0.8px)"; bust(g, "khin_young", 770, 328, 110); g.restore(); sh(g, "M736 394 Q770 352 806 394 L812 430 L730 430 Z", "#cfc0a0", 1.6); line(g, "M748 400 Q770 386 794 404", "rgba(100,80,60,0.4)", 1.4); g.restore();
  // a young woman with a basket (young Daw Aye Kyi) waving back, and other passengers: faceless profiles, soft
  person(g, 1010, 500, 150, { side: -1, pose: "wave", shirt: "#d8c8b8", longyi: "#7a5a6a", bun: true, basket: "#a07a4a", filter: "blur(1.2px)" });
  for (let i = 0; i < 3; i++) person(g, 1090 + i * 44, 498, 130, { side: -1, shirt: FEST[i + 2], longyi: LON[i], bun: i === 1, filter: "blur(1.6px)" });
  // the young grandfather (Htet's face), standing: he has given up his seat in the shade
  fig(g, "htet_young_offer", 625, 494, 2.35, { dir: "right" });
  longBoat(g, 380, 470, 880, 1.15);
  g.fillStyle = lin(g, 1000, 0, 1280, 0, ["rgba(240,236,228,0)", "rgba(240,236,228,0.45)"]); g.fillRect(1000, 0, 280, 560);
  // the jetty, and Mi Mi (from behind, ribbon in her braid) waving goodbye
  for (let i = 0; i < 5; i++) sh(g, R(-20 + i * 72, 566 - i * 3, 70, 40, 2), i % 2 ? "#8a7458" : "#7a6448", 1.6); for (const px of [30, 250]) sh(g, R(px, 600, 14, 120, 2), "#5a4a38", 1.6);
  person(g, 170, 584, 220, { pose: "wave", shirt: "#f0e8d8", longyi: "#3f6a8a", longyiStripe: "rgba(240,230,210,0.35)", hair: "#1c1612", skin: "#b88466", ribbon: "#d24a5a" }); line(g, "M170 380 Q174 414 170 440", "#1c1612", 7);
  S.fin.old(g, { amt: 0.84, haze: 0.2, stains: 3, seed: 402 });
});
// ---------- FEST_03: the gathering photograph ----------
S.add("FEST_03", DIR, (g) => {
  S.gathering(g, { gap: 12, blur: 1.8 }); light(g, 900, 80, 700, "#ffd890", 0.18);
  S.fin.old(g, { amt: 0.9, haze: 0.28, stains: 6, seed: 403 });
});
// ---------- FEST_04: festival night ----------
const squareNight = (g, o = {}) => {
  vfill(g, 0, 0, W, 360, ["#0e0c14", "#2a2030"]); S.treeLine(g, 300, "#0a0a0c", 6, 0.9); vfill(g, 0, 330, W, H - 330, ["#3a3024", "#1a140e"]);
  // the small village office with its window, and the loudspeaker pole above it
  sh(g, R(930, 210, 240, 190, 2), "#5a4a38", 2.4); sh(g, "M910 214 L1050 150 L1190 214 Z", "#3a3028", 2.4); sh(g, R(980, 260, 110, 80, 2), o.windowLit ? "#e8b860" : "#1a1612", 4, "#3a2e22");
  g.save(); if (o.lean) { g.translate(880, 400); g.rotate(o.lean); g.translate(-880, -400); } S.pole(g, 880, 400, 330, 1.0, "#3a2e22"); g.restore(); line(g, "M880 100 Q920 180 980 220", "#1a1612", 2);
  // the bamboo stage: posts, platform, cloth curtains (plain), a string of lanterns
  sh(g, R(80, 300, 380, 30, 2), "#7a6040", 2); for (const x of [90, 270, 440]) sh(g, R(x, 150, 12, 180, 2), "#8a7448", 1.6); sh(g, R(80, 140, 380, 14, 2), "#8a7448", 1.6);
  const cur = o.soaked ? "#4a2a2a" : "#9C3B32"; sh(g, o.soaked ? "M96 154 Q140 230 120 300 L102 300 Z M454 154 Q410 240 430 300 L452 300 Z" : "M96 154 Q150 200 140 300 L102 300 Z M454 154 Q400 200 410 300 L452 300 Z", cur, 1.6);
  sh(g, R(80, 330, 380, 40, 2), "#5a4630", 2);
};
S.add("FEST_04", DIR, (g) => {
  squareNight(g, { windowLit: true });
  // the announcer at an old microphone, reading from a paper list (a soft silhouette in the window)
  S.blur(g, 2.4, (x) => { x.fillStyle = "#2a1e14"; x.beginPath(); x.ellipse(1030, 286, 14, 16, 0, 0, TAU); x.fill(); x.fillRect(1010, 300, 42, 40); x.fillStyle = "#f0e8d0"; x.fillRect(1052, 302, 20, 26); x.fillStyle = "#2a2420"; x.beginPath(); x.ellipse(1006, 300, 6, 8, 0, 0, TAU); x.fill(); });
  for (let i = 0; i < 9; i++) S.lantern(g, 100 + i * 44, 140 + Math.sin(i * 0.7) * 6, 0.7, true, { big: false });
  // food stalls (right), families on mats (from behind), children running
  for (const x of [560, 740]) { sh(g, R(x, 330, 130, 60, 3), "#6a5440", 2); sh(g, `M${x - 10} 330 L${x + 140} 330 L${x + 120} 300 L${x + 10} 300 Z`, "#b8a070", 2); S.lantern(g, x + 65, 296, 0.6, true, { big: false }); }
  for (let i = 0; i < 6; i++) { const x = 120 + i * 150, y = 470 + (i % 2) * 40; sh(g, R(x - 70, y - 10, 140, 26, 3), ["#8a6a4a", "#6a7a5a", "#7a5a5a"][i % 3], 1.4); for (let k = 0; k < 3; k++) { g.save(); g.beginPath(); g.rect(0, 0, W, y + 4); g.clip(); person(g, x - 40 + k * 40, y + 50, 88 - k * 14, { shirt: FEST[(i + k) % 6], longyi: LON[k], bun: k === 0, hair: "#1e1a16", filter: "blur(1px)" }); g.restore(); } }
  for (const [x, y, sd] of [[620, 420, 1], [700, 430, -1], [480, 410, 1]]) person(g, x, y, 60, { side: sd, pose: "wave", shirt: FEST[x % 6], longyi: LON[x % 6], filter: "blur(1.4px)" });
  S.rain(g, 160, 0.22, 7);
  S.fin.old(g, { amt: 0.85, haze: 0.12, stains: 3, seed: 404 });
  for (let i = 0; i < 9; i++) light(g, 100 + i * 44, 156, 40, "#f0c080", 0.25); for (const x of [625, 805]) light(g, x, 310, 50, "#f0c080", 0.3); light(g, 1035, 300, 120, "#f0c080", 0.25);
});
// ---------- FEST_05: the flood (no people; water, objects, empty places, weather) ----------
S.add("FEST_05", DIR, (g) => {
  squareNight(g, { soaked: true, lean: 0.12 });
  // the office window: the microphone and the unfinished list on the table, rain blowing in
  g.save(); g.beginPath(); g.rect(980, 260, 110, 80); g.clip(); vfill(g, 980, 260, 110, 80, ["#3a3024", "#2a2018"]); sh(g, R(984, 318, 102, 20, 1), "#5a4630", 1); sh(g, R(1000, 300, 3, 20, 1), "#2a2420", 1); sh(g, E(1001, 296, 6, 8), "#3a3430", 1); sh(g, "M1030 316 L1076 314 L1078 332 L1032 334 Z", "#e8e0c8", 1); scribble(g, 1032, 316, 44, 16, 4, "rgba(60,50,40,0.6)", 9, 0.5); g.restore();
  // the river risen dark and fast at the edge of the square
  vfill(g, 0, 560, W, H - 560, ["#14181c", "#0a0c0e"]); for (let i = 0; i < 40; i++) line(g, `M${h2(i, 1, 3) * W} ${570 + h2(i, 2, 3) * 140} l${60 + h2(i, 3, 3) * 120} ${-4 - h2(i, 4, 3) * 6}`, "rgba(200,210,220,0.18)", 2);
  sh(g, "M0 560 Q320 540 640 556 Q960 572 1280 548 L1280 566 Q960 590 640 574 Q320 558 0 578 Z", "#3a4048", 0);
  // mats and a dropped lantern on the wet ground, puddles
  for (const [x, y, r] of [[200, 470, 0.1], [460, 500, -0.2], [760, 480, 0.25]]) { g.save(); g.translate(x, y); g.rotate(r); sh(g, R(-70, -14, 140, 28, 3), "#5a4a3a", 1.4); g.restore(); }
  S.lantern(g, 600, 520, 1.1, false, { rot: -1.4 }); for (const [x, y] of [[300, 520], [880, 500], [680, 450]]) { g.fillStyle = "rgba(160,170,180,0.18)"; g.beginPath(); g.ellipse(x, y, 70, 10, 0, 0, TAU); g.fill(); }
  S.rain(g, 420, 0.3, 9);
  S.fin.old(g, { amt: 0.92, haze: 0.14, stains: 7, seed: 405 }); S.stains(g, 51, 3); tornCorner(g, "tr");
});
// ---------- FEST_06: almost no one to give it to (darkroom; red safelight turned sepia) ----------
S.add("FEST_06", DIR, (g) => {
  vfill(g, 0, 0, W, H, ["#2a0c0a", "#140605"]); glow(g, 640, 40, 700, "#c03020", 0.45); sh(g, R(600, 20, 80, 30, 6), "#8a2a20", 2); light(g, 640, 36, 60, "#ff6040", 0.5);
  // drying line with prints and clips
  line(g, "M60 120 Q640 150 1220 120", "#2a1a14", 2); for (let i = 0; i < 9; i++) { const x = 100 + i * 128, y = 132 + Math.sin((i / 8) * Math.PI) * 14; sh(g, R(x, y, 90, 70, 2), "#d8b8a8", 1.4); g.fillStyle = "rgba(90,40,30,0.4)"; g.fillRect(x + 6, y + 6, 78, 58); sh(g, R(x + 38, y - 8, 12, 14, 2), "#3a2a24", 1); }
  // bench with trays
  sh(g, R(0, 470, W, 30, 2), "#3a1a14", 2); vfill(g, 0, 500, W, 220, ["#1e0a08", "#0c0404"]); for (const x of [120, 380, 900]) sh(g, R(x, 440, 200, 30, 3), "#5a2a24", 1.6);
  // the photographer from behind (rolled sleeves) holding the wet print up to the light: we see what he sees
  person(g, 640, 820, 520, { shirt: "#c8a090", longyi: "#2a1a18", hair: "#140c0a", skin: "#a06a50" });
  UI.photoPrint(g, 700, 200, 300, 200, 0.06, (x, w, h) => S.festPhoto(x, w, h, { n: 11, seed: 4 }), 0.5); g.fillStyle = "rgba(255,255,255,0.08)"; g.fillRect(700, 200, 300, 40);
  S.hand(g, 722, 384, -0.3, 150, 3.0, "#a06a50", "#c8a090", {}); S.hand(g, 986, 372, -0.25, 290, 3.0, "#a06a50", "#c8a090", {});
  S.fin.old(g, { amt: 0.85, haze: 0.18, stains: 3, seed: 406 });
});
// ---------- FEST_07: the young man who was in town ----------
S.add("FEST_07", DIR, (g) => {
  vfill(g, 0, 0, W, H, ["#c8b490", "#8a7454"]); for (let i = 0; i < 22; i++) line(g, `M${i * 60} 0 L${i * 60} 420`, "rgba(60,40,24,0.25)", 2); vfill(g, 820, 80, 300, 260, ["#e8e4d8", "#d8d0bc"]); sh(g, R(820, 80, 300, 260, 2), null, 10, "#6a5038");
  S.blur(g, 3, (x) => { for (let i = 0; i < 4; i++) person(x, 860 + i * 70, 330, 90, { side: i % 2 ? 1 : -1, shirt: FEST[i], longyi: LON[i], alpha: 0.7 }); });
  // the young grandfather (Htet's face), very still, eyes lowered, hands in his lap below the table, not looking at the print
  sh(g, R(800, 250, 200, 230, 6), "#5a3e28", 2); g.save(); g.translate(905, 470); g.rotate(0.05); g.translate(-905, -470); bust(g, "htet_young_down", 905, 196, 320); g.restore();
  // the table between them: the camera, and the print in a paper sleeve held out by the photographer (from behind, left)
  sh(g, "M200 470 L1080 470 L1120 560 L160 560 Z", "#7a5a3a", 2); vfill(g, 160, 560, 960, 160, ["#4a3424", "#1e140d"]);
  S.camera(g, 560, 520, 1.1, 0.08);
  person(g, 330, 900, 600, { shirt: "#d8d0c0", longyi: "#3a3a40", hair: "#1a1612", skin: "#9a6a4c" });
  sh(g, "M650 454 L750 448 L754 502 L654 508 Z", "#e6d8b8", 1.6); line(g, "M656 462 L748 457", "rgba(120,100,70,0.4)", 1.2); g.fillStyle = "rgba(90,70,50,0.35)"; g.fillRect(662, 472, 70, 26);
  S.hand(g, 664, 486, 0.4, 260, 3.4, "#9a6a4c", "#d8d0c0");
  S.fin.old(g, { amt: 0.88, haze: 0.26, stains: 3, seed: 407 });
});
// ---------- FEST_08: missing pages ----------
S.add("FEST_08", DIR, (g) => {
  vfill(g, 0, 0, W, H, ["#8a7458", "#5a4836"]); vfill(g, 840, 40, 360, 250, ["#d8d8d0", "#c8c0a8"]); sh(g, R(840, 40, 360, 250, 2), null, 10, "#4a3828"); line(g, "M1020 40 L1020 290", "#4a3828", 6);
  // through the window: survivors with bundles in a line, small, backs turned
  for (let i = 0; i < 7; i++) person(g, 870 + i * 46, 280, 70 - i * 2, { shirt: FEST[i % 6], longyi: LON[i % 6], bun: i % 2 === 0, basket: i % 3 === 0 ? "#a08a6a" : null, filter: "blur(1.2px)" });
  // loose sheets drying on a string
  line(g, "M40 70 Q400 100 780 70", "#3a2a1e", 2); for (let i = 0; i < 6; i++) { const x = 70 + i * 120; g.save(); g.translate(x, 86); g.rotate((h2(i, 1, 1) - 0.5) * 0.2); sh(g, R(0, 0, 90, 120, 2), "#e8dcc0", 1.4); scribble(g, 6, 8, 78, 100, 9, "rgba(60,50,40,0.35)", 30 + i); g.fillStyle = "rgba(120,90,50,0.2)"; g.beginPath(); g.ellipse(50, 70, 40, 30, 0, 0, TAU); g.fill(); g.restore(); }
  // the swollen ledger: ink run, pages torn out
  sh(g, "M0 400 L1280 400 L1280 600 L0 600 Z", "#5a4030", 0); vfill(g, 0, 600, W, H - 600, ["#3a2a1e", "#1a120c"]);
  sh(g, "M260 380 Q450 360 640 392 Q830 360 1020 380 L1040 560 Q830 540 640 570 Q450 540 240 560 Z", "#e2d4b4", 2); line(g, "M640 392 L640 570", "rgba(80,60,40,0.5)", 2);
  scribble(g, 280, 390, 340, 150, 12, "rgba(50,40,60,0.5)", 41); scribble(g, 660, 390, 340, 150, 12, "rgba(50,40,60,0.5)", 42);
  S.blur(g, 4, (x) => { for (let i = 0; i < 8; i++) { x.fillStyle = "rgba(60,50,80,0.35)"; x.beginPath(); x.ellipse(300 + h2(i, 1, 4) * 680, 420 + h2(i, 2, 4) * 120, 30 + h2(i, 3, 4) * 40, 10 + h2(i, 4, 4) * 20, 0, 0, TAU); x.fill(); } });
  for (let i = 0; i < 4; i++) sh(g, `M${648 + i * 6} 394 L${660 + i * 6} 392 L${662 + i * 6} 420 L${650 + i * 6} 424 Z`, "#d8c8a4", 1); // torn-out page stubs
  // the clerk's hand with a pen, hesitating above the page
  S.hand(g, 860, 450, -2.4, 260, 3.6, "#a87a5a", "#d8d0c0"); line(g, "M866 440 L900 400", "#1a1614", 4);
  S.fin.old(g, { amt: 0.85, haze: 0.24, stains: 4, seed: 408 });
});
// ---------- FEST_09: what Kyat Ywar is now (present, with the replay as a faded double exposure) ----------
S.add("FEST_09", DIR, (g) => {
  vfill(g, 0, 0, W, H, ["#0a0e18", "#121a24"]); S.stars(g, 50, 260, 0.5, 11);
  const F = window.TILES.foliage; S.treeLine(g, 330, "#0c1210", 3, 1.4);
  vfill(g, 0, 470, W, H - 470, ["#1a2018", "#0c100c"]);
  // ruined foundations and the lone doorway among trees
  for (const [x, y, w] of [[260, 500, 260], [760, 510, 300], [1040, 490, 180]]) { sh(g, R(x, y, w, 26, 2), "#4a4038", 1.6); g.fillStyle = "#26301e"; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x + h2(i, x, 1) * w, y, 18, 10, 0, 0, TAU); g.fill(); } }
  doorway(g, 640, 500, 0.85, { col: "#5a4a40" });
  for (const x of [120, 400, 900, 1180]) F(g, x, 360, 120, 150, x, ["#0e160e", "#142014", "#1a281a"]);
  // the village, standing again, faded sepia, lantern-lit, the people waiting in rows (double exposure)
  const ghost = S.off(g, (x) => { S.gathering(x, { blur: 2.6 }); for (let i = 0; i < 6; i++) S.lantern(x, 160 + i * 190, 200, 0.9, true, { big: false }); S.fin.old(x, { amt: 0.95, haze: 0.3, stains: 2, seed: 409 }); });
  S.blit(g, ghost, { alpha: 0.42, comp: "screen" });
  for (let i = 0; i < 6; i++) light(g, 160 + i * 190, 216, 50, "#e0a060", 0.25);
  UI.fog(g, W, H, 7, 0.28, 0.55, 0.75);
  S.fin.modern(g, { cool: 0.12, vig: 0.5, calm: 0.62, seed: 409 });
});
})();
