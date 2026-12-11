"use strict";
// Story sequence 3: CHARACTER STORIES (storyboard section 6), 27 images in characters/<char>/.
// Undesigned people (Thazin, Thura, grandfather, Daw Aye Kyi, Ma Yin, Mi Mi, Kaung's sister, the supervisor, villagers)
// are only ever seen from behind, as a faceless profile, out of focus, cropped to hands, or as tiny blurred figures in a photo.
(() => {
const S = ST, { W, H, sh, R, E, line, glow, light, fig, bust, person, vfill, lin, hi } = ST, TAU = Math.PI * 2, h2 = UI.h2;
// young Daw Khin Mya at 14 (same face, bun, comb and colours; black hair, smaller, no shawl/bag/glasses, no age lines)
S.derive("daw_khin_mya", "khin_young", [['HAIR = "#9A958E"', 'HAIR = "#231d19"']], { cm: 140, layers: [], overlay: null,
  face: { shape: "round", mouth: "warm", thanaka: true, lines: false, dark: "#2A2420", browCol: "#2a2420", brow: 0.9 } });
// Htet with a quiet sad face (HTET_05 only)
S.derive("htet", "htet_sad", [], { face: { shape: "oval", mouth: "gruff", heavy: true, wet: true, browShape: "M42.6 25.5 L47.6 24.1 M52.4 24.1 L57.4 25.5" } });
// Zaw frightened and close to tears (MAY_03 only): his own face settings, wide eyes, inner brows drawn up hard, tense down-turned mouth, wet line, softer stubble
S.derive("zaw", "zaw_afraid", [], { face: { shape: "square", mouth: "gruff", mouthPath: "M46.2 36.2 Q50 34.6 53.8 36.2", brow: 1.8, stubble: 0.12, dark: "#1F1B18", wide: true, wet: 0.9, browShape: "M42 25.4 L47.8 22.6 M52.2 22.6 L58 25.4" } });
// Daw Khin Mya moved to tears (HTET_05 only): her own face settings plus inner brow drawn up, softened lid, wet eye, one small tear
S.derive("daw_khin_mya", "khin_teary", [], { face: { shape: "round", mouth: "warm", thanaka: true, lines: true, dark: "#2A2420", browCol: "#6E6862", brow: 0.9, sideTeary: true, tearK: 2.6, glintK: 1.35, sideBrow: "M56.2 25.3 L60.8 23.7" } });
const SK = { htet: "#B27B55", may: "#C48C66", zaw: "#8E5A3C", su: "#B98060", khin: "#C29070", kaung: "#A87050", old: "#b98d6e" };
const CL = { jacket: "#5E6B3A", teal: "#3F7F7A", card: "#EFE6D2", shirt: "#8A4A35", wj: "#4F4A3E", navy: "#243556", orange: "#F07F1E", blouse: "#F2EBDD", yellow: "#F2C230" };
const dir = (c) => "characters/" + c;
// page / screen helpers (never readable)
const scribble = (g, x, y, w, h, rows, col = "rgba(50,40,30,0.55)", seed = 1, blankCorner = false) => { for (let r = 0; r < rows; r++) { const yy = y + (r + 0.6) * (h / rows); let xx = x + 4; const end = blankCorner && r < rows * 0.4 ? x + w * 0.5 : x + w - 4; g.save(); g.strokeStyle = col; g.lineWidth = Math.max(1, h / rows / 7); g.beginPath(); g.moveTo(xx, yy); while (xx < end) { const step = 3 + h2(r, xx, seed) * 5; g.quadraticCurveTo(xx + step / 2, yy - (h / rows) * 0.25 * (h2(xx, r, seed + 1) - 0.3), xx + step, yy); xx += step; if (h2(xx, r, seed + 2) < 0.08) { xx += 8; g.moveTo(xx, yy); } } g.stroke(); g.restore(); } };
const graph = (g, w, h, seed = 1) => { g.fillStyle = "#0c1a14"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(127,209,160,0.18)"; g.lineWidth = 1; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(0, (h * i) / 5); g.lineTo(w, (h * i) / 5); g.stroke(); }
  g.strokeStyle = "#7FD1A0"; g.lineWidth = Math.max(1.4, h / 70); g.beginPath(); for (let x = 0; x <= w; x += 2) { const ph = (x / w) * 3, sp = Math.abs(ph - Math.round(ph)) < 0.02; const y = h * 0.7 - (sp ? h * 0.55 : (h2(x, seed, 1) - 0.5) * h * 0.08); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
const wood = (g, x, y, w, h, base = "#6b4a30", seed = 1) => { g.fillStyle = base; g.fillRect(x, y, w, h); for (let i = 0; i < h / 22; i++) line(g, `M${x} ${y + i * 22 + 11} Q${x + w / 2} ${y + i * 22 + 8 + h2(i, seed, 1) * 6} ${x + w} ${y + i * 22 + 12}`, "rgba(30,18,10,0.25)", 1.6); };
const planks = (g, x, y, w, h, base = "#4a3424", seed = 2) => { g.fillStyle = base; g.fillRect(x, y, w, h); for (let i = 0; i < w / 60; i++) { line(g, `M${x + i * 60} ${y} L${x + i * 60} ${y + h}`, "rgba(0,0,0,0.3)", 2); g.fillStyle = `rgba(255,220,170,${0.03 + h2(i, seed, 1) * 0.04})`; g.fillRect(x + i * 60 + 4, y, 50, h); } };
const twoHands = (g, x, y, s, skin, sleeve, o = {}) => { S.hand(g, x - 6 * s, y, -0.15, 70, s, skin, sleeve, o.l || {}); S.hand(g, x + 6 * s, y + 4 * s, Math.PI + 0.15, 70, s, skin, sleeve, o.r || {}); };
// draw a scene into a layer, then replace the outer edges with an old-print version of it (memory showing through)
const edgeFade = (g, drawFn, o = {}) => { const base = S.off(g, drawFn); S.blit(g, base);
  const old = S.off(g, (x) => { x.drawImage(base, 0, 0, W, H); S.fin.old(x, { amt: 0.9, haze: 0.3, stains: 3, seed: o.seed || 41 }); x.globalCompositeOperation = "destination-in"; const gr = x.createRadialGradient(W / 2, H * 0.45, H * (o.inner || 0.34), W / 2, H * 0.45, W * 0.62); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,1)"); x.fillStyle = gr; x.fillRect(0, 0, W, H); });
  S.blit(g, old); };
const lanternRoom = (g, lx = 200, ly = 120) => { vfill(g, 0, 0, W, H, ["#2a2018", "#16110c"]); planks(g, 0, 0, W, 520, "#3a2a1e", 4); g.fillStyle = "rgba(10,8,6,0.35)"; g.fillRect(0, 0, W, 520); vfill(g, 0, 520, W, 200, ["#2a1e15", "#120d09"]); line(g, `M${lx} 0 L${lx} ${ly - 12}`, "#1a1410", 2); S.lantern(g, lx, ly, 1.6, true); glow(g, lx, ly + 20, 700, "#f2a45a", 0.28); };

// ================= HTET =================
S.add("HTET_01", dir("htet"), (g) => {
  wood(g, 0, 0, W, H, "#4a3222", 3); glow(g, 1040, 40, 760, "#f2b45a", 0.35);
  // album open across the desk
  sh(g, "M150 110 L1090 92 L1120 586 L130 600 Z", "#2f3a2c", 2.4); sh(g, "M168 124 L620 116 L622 584 L150 590 Z", "#e6dcc6", 2); sh(g, "M620 116 L1074 108 L1102 576 L622 584 Z", "#ebe2ce", 2);
  g.fillStyle = lin(g, 580, 0, 660, 0, ["rgba(60,40,20,0)", "rgba(60,40,20,0.3)", "rgba(60,40,20,0)"]); g.fillRect(580, 110, 80, 480);
  const corners = (x, y, w, h, c = "#2a2420", k = 12) => { for (const [cx, cy, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) { g.fillStyle = c; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx * k, cy); g.lineTo(cx, cy + dy * k); g.closePath(); g.fill(); } };
  const print = (x, y, w, h, seed) => { UI.photoPrint(g, x, y, w, h, (h2(seed, 1, 1) - 0.5) * 0.03, (gg, iw, ih) => { gg.fillStyle = lin(gg, 0, 0, 0, ih, ["#cdbf9f", "#a8977a"]); gg.fillRect(0, 0, iw, ih); gg.fillStyle = "rgba(90,74,54,0.5)"; gg.fillRect(0, ih * 0.62, iw, ih * 0.38); for (let i = 0; i < 3; i++) { gg.fillStyle = "rgba(70,56,40,0.45)"; gg.beginPath(); gg.ellipse(iw * (0.2 + i * 0.3), ih * 0.56, iw * 0.12, ih * 0.2, 0, 0, TAU); gg.fill(); } }, 0.8); corners(x, y, w, h); };
  print(210, 150, 170, 130, 1); print(400, 150, 170, 130, 2); print(660, 140, 170, 130, 4); print(860, 138, 170, 130, 5); print(880, 330, 170, 130, 6);
  // the gap: empty corners and a blank label
  corners(670, 330, 170, 130, "#2a2420", 14); sh(g, R(700, 478, 110, 26, 2), "#f4efe2", 1.4, "rgba(60,50,40,0.5)");
  // the camera lying on the left page
  S.camera(g, 380, 420, 1.4, -0.12);
  // Htet's hand resting beside the album (sleeve pushed up)
  S.hand(g, 1000, 520, -2.5, 300, 4.2, SK.htet, SK.htet, { band: CL.jacket });
  // phone face-up, unreadable message glow
  S.phone(g, 1180, 300, 92, 176, 0.18, (x, w, h) => S.blurShapes(x, w, h, 6, ["#1c2a3a", "#7aa0d0", "#c9d8f0", "#5a7aa8"]), { glowCol: "#9fc0ff" });
  S.fin.modern(g, { warm: 0.14, vig: 0.5, calm: 0.6, seed: 301 });
});
S.add("HTET_02", dir("htet"), (g) => {
  lanternRoom(g, 150, 110);
  // ledgers stacked, dusty
  for (let i = 0; i < 6; i++) { const y = 540 - i * 34; sh(g, R(930 + h2(i, 1, 2) * 20, y - 30, 250, 32, 3), ["#5a3a2a", "#4a3a2a", "#6a4a32"][i % 3], 2); line(g, `M${940 + h2(i, 1, 2) * 20} ${y - 14} l230 0`, "rgba(220,200,160,0.2)", 1.4); } g.fillStyle = "rgba(200,190,170,0.12)"; g.fillRect(930, 340, 280, 200);
  // Htet (side view) looking down at his phone
  bust(g, "htet", 430, 60, 560, { dir: "right", variant: "night" });
  // phone held in both hands, screen turned a little to us: his photo of a record page, one corner blank
  S.hand(g, 630, 500, -0.6, 200, 4.4, SK.htet, CL.jacket); S.hand(g, 770, 470, -0.62, 250, 4.4, SK.htet, CL.jacket);
  S.phone(g, 690, 420, 150, 250, 0.12, (x, w, h) => { x.fillStyle = "#e9dfc6"; x.fillRect(0, 0, w, h); scribble(x, 8, 10, w - 16, h - 20, 12, "rgba(60,46,30,0.6)", 7, true); x.strokeStyle = "rgba(60,46,30,0.4)"; x.lineWidth = 1; x.strokeRect(6, 6, w - 12, h - 12); }, { glowCol: "#fff2d0" });
  // notebook open on the floor with columns of notes
  sh(g, "M120 560 L460 548 L478 612 L110 624 Z", "#2F4A35", 2); sh(g, "M132 556 L292 552 L296 606 L126 612 Z", "#efe6d2", 1.4); sh(g, "M292 552 L452 548 L468 602 L296 606 Z", "#efe6d2", 1.4);
  scribble(g, 140, 560, 140, 42, 5, "rgba(50,40,30,0.45)", 3); scribble(g, 304, 556, 70, 42, 5, "rgba(50,40,30,0.45)", 4); scribble(g, 384, 556, 70, 42, 5, "rgba(50,40,30,0.45)", 5);
  S.fin.modern(g, { warm: 0.16, vig: 0.5, calm: 0.5, seed: 302 });
});
S.add("HTET_03", dir("htet"), (g) => {
  vfill(g, 0, 0, W, H, ["#2a1e15", "#140e0a"]);
  sh(g, "M180 70 L1100 70 L1130 590 L150 590 Z", "#2F4A35", 2.6); sh(g, "M200 86 L640 86 L640 576 L176 576 Z", "#efe6d2", 2); sh(g, "M640 86 L1080 86 L1104 576 L640 576 Z", "#f2ead8", 2);
  for (let i = 0; i < 18; i++) { line(g, `M200 ${110 + i * 26} L630 ${110 + i * 26}`, "rgba(120,140,170,0.2)", 1); line(g, `M650 ${110 + i * 26} L1090 ${110 + i * 26}`, "rgba(120,140,170,0.2)", 1); }
  scribble(g, 220, 100, 380, 60, 2, "rgba(50,40,30,0.4)", 9); scribble(g, 680, 500, 380, 60, 2, "rgba(50,40,30,0.4)", 10);
  const bld = (x, w, h, night) => { if (night) { vfill(x, 0, 0, w, h, ["#0e1426", "#26324e"]); } else vfill(x, 0, 0, w, h, ["#8fb0cc", "#dfe4dc"]); x.fillStyle = night ? "#1a1c20" : "#7d8a5a"; x.fillRect(0, h * 0.86, w, h * 0.14); S.oldBuilding(x, w / 2, h * 0.9, (h * 0.86) / 576, { squared: night }); if (night) { x.fillStyle = "rgba(20,30,60,0.35)"; x.fillRect(0, 0, w, h); } };
  UI.photoPrint(g, 290, 150, 300, 330, -0.05, (x, w, h) => bld(x, w, h, false), 0); UI.photoPrint(g, 690, 150, 300, 330, 0.04, (x, w, h) => bld(x, w, h, true), 0);
  S.hand(g, 330, 500, -1.75, 260, 4.6, SK.htet, CL.jacket); S.hand(g, 950, 500, -1.35, 260, 4.6, SK.htet, CL.jacket);
  glow(g, 640, 40, 700, "#f2a45a", 0.3);
  S.fin.modern(g, { warm: 0.18, vig: 0.5, calm: 0.55, seed: 303 });
});
S.add("HTET_04", dir("htet"), (g) => {
  S.square(g, "night", { lamp: false, lit: false, noWell: true, groundCols: ["#2a2820", "#121210"] });
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(90,100,140,0.45)"; g.fillRect(0, 0, W, H); g.restore();
  // a lantern on a post at the left: light comes from the left
  sh(g, R(196, 300, 8, 200, 2), "#2a2018", 1.6); S.lantern(g, 200, 300, 1.2, true);
  // the well with its proper shadow (to the right) and Su Lae beside it with her shadow falling towards the light
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(640, 534, 90, 10, 0, 0, TAU); g.fill();
  S.well(g, 560, 532, 0.95);
  g.fillStyle = "rgba(0,0,0,0.45)"; g.beginPath(); g.moveTo(708, 556); g.lineTo(732, 556); g.lineTo(560, 590); g.lineTo(510, 584); g.closePath(); g.fill();
  fig(g, "su_lae", 720, 556, 2.3, { dir: "up", variant: "night" }); S.meter(g, 756, 430, 1.0, "dead", 0.1);
  UI.fog(g, W, H, 4, 0.3, 0.62, 0.74);
  S.fin.viewfinder(g, { seed: 304 });
});
S.add("HTET_05", dir("htet"), (g) => {
  lanternRoom(g, 1120, 100);
  bust(g, "htet_sad", 470, 70, 560, { variant: "night" });
  // Daw Khin Mya: lower than Htet, profile turned to him with her chin lifted, looking up at his face; hand at her mouth
  g.save(); g.translate(880, 580); g.rotate(0.19); g.translate(-880, -580);
  bust(g, "khin_teary", 880, 168, 500, { dir: "left", variant: "night" });
  S.hand(g, 806, 406, -0.9, 170, 3.9, SK.khin, "#A0525B");
  g.restore();
  // the phone held towards us: Thazin's photo, the same gathering as FEST_03; the glare falls on the empty back-row place
  S.hand(g, 500, 560, -1.1, 200, 4.4, SK.htet, CL.jacket); S.hand(g, 740, 560, -2.0, 200, 4.4, SK.htet, CL.jacket);
  const photo = S.off(g, (x) => { S.gathering(x, { gap: 12, blur: 1.8 }); light(x, 900, 80, 700, "#ffd890", 0.18); S.fin.old(x, { amt: 0.9, haze: 0.28, stains: 2, seed: 403 }); });
  S.phone(g, 620, 470, 300, 180, -0.03, (x, w, h) => { x.drawImage(photo, 0, 0, w, h); x.save(); x.globalCompositeOperation = "screen"; const gx = w * (898 / 1280), gy = h * (400 / 720), gr = x.createRadialGradient(gx, gy, 1, gx, gy, w * 0.11); gr.addColorStop(0, "rgba(255,250,235,0.6)"); gr.addColorStop(1, "rgba(255,250,235,0)"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.restore(); }, { glowCol: "#fff2d0" });
  S.fin.modern(g, { warm: 0.16, vig: 0.5, calm: 0.5, seed: 305 });
});

// ================= MAY THU =================
S.add("MAY_01", dir("may_thu"), (g) => {
  vfill(g, 0, 0, W, H, ["#1e2228", "#111318"]);
  // window with rain on the glass
  vfill(g, 820, 60, 380, 300, ["#0e1420", "#1c2638"]); S.rain(g, 120, 0.25, 6, 820, 380); sh(g, R(820, 60, 380, 300, 2), null, 10, "#2a2c30"); line(g, "M1010 60 L1010 360", "#2a2c30", 6);
  // bedside lamp
  sh(g, R(120, 300, 120, 14, 3), "#5a4a3a", 2); line(g, "M180 300 L180 210", "#3a3028", 5); sh(g, "M130 210 L230 210 L210 160 L150 160 Z", "#e8d8b8", 2); glow(g, 180, 240, 560, "#f2b45a", 0.42);
  // bed, pillow (her face out of frame, in shadow), blanket
  sh(g, "M-20 330 L620 330 L640 600 L-20 600 Z", "#dfe3e2", 2); sh(g, "M-40 300 Q60 280 160 300 L170 360 Q60 380 -40 370 Z", "#f0f0ea", 2); g.fillStyle = "rgba(10,10,14,0.55)"; g.beginPath(); g.ellipse(40, 320, 120, 60, 0, 0, TAU); g.fill();
  sh(g, "M60 380 Q300 360 600 400 L620 600 L40 600 Z", "#9fb4b8", 2); for (let i = 0; i < 5; i++) line(g, `M${90 + i * 100} 390 Q${130 + i * 100} 480 ${110 + i * 100} 590`, "rgba(40,60,70,0.25)", 2);
  // May Thu beside the bed, facing it
  bust(g, "may_thu", 880, 110, 520, { dir: "left" });
  // Daw Aye Kyi's hands press the bundle into May Thu's
  S.hand(g, 604, 444, 0.15, 260, 4.0, SK.old, "#c9d6dc"); S.hand(g, 612, 478, 0.05, 260, 4.0, SK.old, "#c9d6dc");
  S.bundle(g, 640, 456, 2.1);
  S.hand(g, 672, 438, Math.PI - 0.1, 240, 4.2, SK.may, CL.teal); S.hand(g, 666, 480, Math.PI + 0.05, 240, 4.2, SK.may, CL.teal, { watch: true });
  S.fin.modern(g, { warm: 0.08, vig: 0.5, calm: 0.6, seed: 311 });
});
S.add("MAY_02", dir("may_thu"), (g) => {
  vfill(g, 0, 0, W, H, ["#c99a62", "#8a6040"]); planks(g, 0, 0, W, 560, "#8a6a48", 6);
  // doorway behind, Ma Yin standing in it, out of focus (face unreadable), basket of flowers
  sh(g, R(760, 60, 300, 500, 2), "#2a2018", 8, "#5a4028");
  S.blur(g, 7, (x) => { person(x, 910, 560, 420, { front: true, shirt: "#efe6d6", longyi: "#7a5a6a", longyiStripe: "rgba(240,220,210,0.4)", hair: "#1c1612", bun: true, skin: "#c08a68", pose: "carry", basket: "#a07a4a" }); for (let i = 0; i < 7; i++) { x.fillStyle = ["#e8c84a", "#f0f0e0", "#e06a5a"][i % 3]; x.beginPath(); x.arc(895 + (i % 4) * 10, 300 + Math.floor(i / 4) * 8, 6, 0, TAU); x.fill(); } });
  light(g, 300, 120, 700, "#ffcf8a", 0.22);
  // veranda floor
  vfill(g, 0, 540, W, 180, ["#6b4a30", "#2e2014"]);
  bust(g, "may_thu", 430, 70, 480);
  // the bundle open on her knees: comb and the folded letter
  sh(g, "M250 560 Q430 520 610 560 L620 620 L240 620 Z", "#26345a", 2.4);
  sh(g, "M262 556 Q440 500 600 552 L620 600 Q430 630 248 600 Z", "#c9b58f", 2); line(g, "M300 560 Q430 540 570 560", "rgba(120,90,50,0.4)", 1.6);
  sh(g, "M300 548 Q330 532 372 538 L376 556 Q336 552 304 566 Z", "#8a4a2a", 1.6); for (let i = 0; i < 9; i++) line(g, `M${312 + i * 7} ${556 - i * 1.2} l2 12`, "#5a2a18", 1.4); g.fillStyle = "rgba(240,190,110,0.35)"; g.beginPath(); g.ellipse(340, 544, 14, 4, -0.2, 0, TAU); g.fill();
  sh(g, "M420 530 L560 524 L566 586 L424 592 Z", "#efe7d2", 1.6); line(g, "M492 528 L494 590", "rgba(120,100,70,0.35)", 1.2); scribble(g, 428, 534, 60, 50, 6, "rgba(60,50,70,0.35)", 12); scribble(g, 498, 532, 60, 50, 6, "rgba(60,50,70,0.3)", 13);
  S.fin.modern(g, { warm: 0.2, vig: 0.4, calm: 0.5, seed: 312 });
});
S.add("MAY_03", dir("may_thu"), (g) => {
  vfill(g, 0, 0, W, H, ["#0c0f16", "#14161c"]);
  S.blur(g, 5, (x) => { S.square(x, "night", { lamp: false, lit: false, groundCols: ["#1a1a18", "#0e0e0c"] }); x.fillStyle = "rgba(6,8,14,0.6)"; x.fillRect(0, 0, W, H); });
  // tea-shop posts and one hanging lantern
  for (const x of [120, 1160]) sh(g, R(x, 0, 22, 600, 2), "#2a2018", 2); sh(g, R(0, 0, W, 40, 0), "#1e1712", 0); line(g, "M640 40 L640 70", "#1a1410", 2); S.lantern(g, 640, 82, 1.4, true); glow(g, 640, 120, 640, "#f2a45a", 0.3);
  bust(g, "zaw_afraid", 520, 132, 470, { variant: "night" });
  bust(g, "may_thu", 830, 150, 440, { dir: "left", variant: "night" });
  // his big hands clasped tight; hers resting beside them
  sh(g, R(380, 530, 300, 40, 6), "#3a2a1e", 2);
  S.hand(g, 540, 540, -0.25, 170, 4.8, SK.zaw, CL.wj); S.hand(g, 500, 556, Math.PI + 0.3, 170, 4.8, SK.zaw, CL.wj); g.fillStyle = "rgba(60,30,20,0.4)"; g.beginPath(); g.ellipse(520, 546, 22, 10, 0, 0, TAU); g.fill();
  S.hand(g, 612, 566, Math.PI - 0.08, 220, 4.0, SK.may, CL.card, { watch: true });
  S.fin.modern(g, { warm: 0.1, vig: 0.5, calm: 0.62, seed: 313 });
});
S.add("MAY_04", dir("may_thu"), (g) => {
  edgeFade(g, (x) => {
    vfill(x, 0, 0, W, 400, ["#3a3e5c", "#9a6a6a", "#e0a070"]); S.hills(x, 330, 40, "#5a4a52", 3); S.treeLine(x, 380, "#2e2a2a", 5, 0.8);
    // where the river should be: a wide dry, grassy hollow with reeds and mist
    vfill(x, 0, 380, W, H - 380, ["#5a5240", "#2a2418"]); sh(x, "M0 430 Q640 400 1280 440 L1280 540 Q640 510 0 540 Z", "#6a6a4a", 0); UI.reeds(x, W, H, "dusk"); UI.fog(x, W, H, 3, 0.3, 0.55, 0.7);
    sh(x, "M180 720 L520 560 L720 560 L620 720 Z", "#4a4030", 0);
    // May Thu a step behind, Ma Yin from behind holding the comb, looking out
    fig(x, "may_thu", 420, 640, 2.3, { dir: "right" });
    person(x, 700, 600, 300, { shirt: "#efe6d6", longyi: "#6a4a5a", longyiStripe: "rgba(240,220,210,0.35)", hair: "#1c1612", bun: true, skin: "#c08a68" });
    sh(x, "M742 468 Q752 460 764 462 L766 470 Q754 470 744 476 Z", "#8a4a2a", 1.4);
  }, { seed: 314, inner: 0.3 });
  S.fin.modern(g, { warm: 0.12, vig: 0.3, calm: 0.55, seed: 314 });
});

// ================= ZAW =================
S.add("ZAW_01", dir("zaw"), (g) => {
  vfill(g, 0, 0, W, H, ["#06080c", "#0e1218"]);
  g.save(); g.clip(new Path2D("M60 30 L1220 30 L1260 470 L20 470 Z"));
  S.treeLine(g, 300, "#0a0e0c", 3, 1.6); sh(g, "M300 470 L590 300 L700 300 L1000 470 Z", "#2a2a22", 0);
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = lin(g, 0, 470, 0, 260, ["rgba(240,230,190,0.35)", "rgba(240,230,190,0.05)"]); g.beginPath(); g.moveTo(240, 470); g.lineTo(560, 260); g.lineTo(760, 260); g.lineTo(1060, 470); g.closePath(); g.fill(); g.restore();
  for (let i = 0; i < 9; i++) { const x = 380 + i * 70 + h2(i, 1, 4) * 30; line(g, `M${x} 330 L${x + 4} 180`, "#0c100c", 10 + h2(i, 2, 4) * 10); }
  // the pale figure far off between the trunks (a blur), and Thura from behind with the torch
  S.blur(g, 5, (x) => { x.fillStyle = "rgba(220,215,200,0.55)"; x.beginPath(); x.ellipse(700, 250, 10, 46, 0, 0, TAU); x.fill(); x.beginPath(); x.ellipse(700, 196, 7, 8, 0, 0, TAU); x.fill(); });
  person(g, 600, 420, 150, { shirt: "#3a3a40", longyi: "#2a2a2e", hair: "#141210", skin: "#6a4a34" });
  S.torch(g, 618, 352, 1.1, -0.5, 200);
  line(g, "M260 80 L340 150 L330 230 M340 150 L430 130 M340 150 L380 210", "rgba(230,235,240,0.6)", 1.6);
  g.restore(); sh(g, "M60 30 L1220 30 L1260 470 L20 470 Z", null, 18, "#0a0a0a");
  vfill(g, 0, 470, W, 250, ["#141210", "#070605"]);
  // the wheel and Zaw's hands gripping it
  line(g, "M400 720 Q420 480 640 470 Q860 480 880 720", "#1a1816", 26); line(g, "M400 720 Q420 480 640 470 Q860 480 880 720", "rgba(255,255,255,0.06)", 3);
  S.hand(g, 470, 520, -2.2, 260, 4.8, SK.zaw, CL.shirt); S.hand(g, 810, 520, -0.94, 260, 4.8, SK.zaw, CL.shirt);
  UI.fadeRegion(g, W, H, 0.35); S.grain(g, 0.1, 321, 40);
  S.fin.modern(g, { cool: 0.1, vig: 0.45, calm: 0.55, grain: 0.12, seed: 321 });
});
S.add("ZAW_02", dir("zaw"), (g) => {
  vfill(g, 0, 0, W, H, ["#b8d0a0", "#6a8a4a"]); const F = window.TILES.foliage;
  // far roofs at the end of each path, and the van at the village entrance
  for (const [x, s] of [[170, 0.28], [250, 0.24], [1060, 0.28], [1140, 0.24]]) S.house(g, x, 380, s);
  g.save(); g.translate(1010, 0); g.scale(-1, 1); UI.van(g, 0, 352, 0.32); g.restore(); sh(g, "M902 372 L920 350 L926 354 L910 376 Z", "#e8e4dc", 1.2);
  for (let i = 0; i < 22; i++) { const x = h2(i, 1, 2) * W, y = 120 + h2(i, 2, 2) * 200; if (x > 120 && x < 320 && y > 250) continue; if (x > 980 && x < 1200 && y > 250) continue; F(g, x, y, 90 + h2(i, 3, 2) * 60, 80 + h2(i, 4, 2) * 50, i, ["#3f5a2c", "#55703a", "#6f8b46"]); }
  vfill(g, 0, 380, W, H - 380, ["#5a6a3a", "#2a3018"]);
  // the fork: two paths curving away, each ending at the same village roofs
  sh(g, "M560 720 Q520 520 300 400 L220 396 Q440 520 420 720 Z", "#b49a6c", 0); sh(g, "M720 720 Q760 520 980 400 L1060 396 Q840 520 860 720 Z", "#b49a6c", 0); sh(g, "M420 720 L860 720 L700 600 L580 600 Z", "#b49a6c", 0);
  for (let i = 0; i < 10; i++) { const x = h2(i, 5, 2) * W, y = 420 + h2(i, 6, 2) * 120; if (Math.abs(x - 640) < 300) continue; F(g, x, y, 70, 60, i + 30, ["#2e4220", "#3f5a2c", "#55703a"]); }
  fig(g, "zaw", 640, 650, 2.7, { dir: "down" });
  for (const [dx, dy] of [[-14, -322], [18, -316], [4, -300]]) { g.fillStyle = "rgba(230,240,250,0.8)"; g.beginPath(); g.ellipse(640 + dx, 650 + dy, 2.2, 3.4, 0, 0, TAU); g.fill(); }
  light(g, 640, 0, 800, "#fff6d0", 0.16);
  S.fin.modern(g, { warm: 0.16, vig: 0.38, calm: 0.55, seed: 322 });
});
S.add("ZAW_03", dir("zaw"), (g) => {
  vfill(g, 0, 0, W, H, ["#070a10", "#0e1218"]);
  for (let i = 0; i < 16; i++) { const x = h2(i, 1, 6) * W, w = 16 + h2(i, 2, 6) * 30; g.fillStyle = "#05070a"; g.fillRect(x, 0, w, 470); }
  S.treeLine(g, 200, "#05070a", 2, 1.4); vfill(g, 0, 470, W, H - 470, ["#16140f", "#08070a"]); UI.fog(g, W, H, 5, 0.3, 0.35, 0.6);
  // the beam into the fog, and at its end, almost nothing: a torch-shaped glint
  g.save(); g.globalCompositeOperation = "lighter"; const gr = g.createLinearGradient(600, 420, 760, 230); gr.addColorStop(0, "rgba(255,240,190,0.5)"); gr.addColorStop(1, "rgba(255,240,190,0.03)"); g.fillStyle = gr; g.beginPath(); g.moveTo(590, 420); g.lineTo(600, 410); g.lineTo(900, 180); g.lineTo(660, 150); g.closePath(); g.fill(); g.restore();
  g.save(); g.globalAlpha = 0.5; S.torch(g, 780, 190, 0.5, 0.6); g.restore(); light(g, 784, 190, 18, "#fff0c0", 0.4);
  fig(g, "zaw", 600, 760, 3.2, { dir: "up", variant: "night" });
  // hands holding him back: an orange-banded navy sleeve on his jacket, a cream cardigan sleeve on his arm
  S.hand(g, 548, 560, -2.4, 300, 4.4, SK.su, CL.navy, { band: CL.orange }); S.hand(g, 664, 520, -0.7, 300, 4.4, SK.may, CL.card, { watch: true });
  S.fin.modern(g, { cool: 0.14, vig: 0.5, calm: 0.62, seed: 323 });
});
S.add("ZAW_04", dir("zaw"), (g) => {
  // the replay (old print): a festival lane, still figures, Thura sitting on a step with a torch like Zaw's
  const old = S.off(g, (x) => { vfill(x, 0, 0, W, 380, ["#6a6a7a", "#a89a8a"]); S.house(x, 200, 520, 0.9); S.house(x, 1150, 500, 0.7, { flip: true }); S.house(x, 870, 420, 0.4);
    S.put(x, "bunting_faded_1", 300, 120, 1.4); S.put(x, "bunting_faded_2", 700, 140, 1.2); vfill(x, 0, 500, W, H - 500, ["#6a5a44", "#3a3024"]); sh(x, R(330, 470, 260, 40, 4), "#7a6a52", 2); sh(x, R(310, 506, 300, 40, 4), "#6a5a44", 2);
    for (const [px, py, hh, sd] of [[760, 480, 150, 0], [980, 470, 140, -1], [1080, 500, 160, 1], [130, 560, 170, 1]]) S.memFig(x, px, py, hh, px % 4, { side: sd, filter: "blur(2px)" });
    S.seated(x, 470, 470, 200, { side: 1, shirt: "#b8b0a0", longyi: "#5a5a5a", hair: "#1a1612", skin: "#9a7458", filter: "blur(1.4px)" }); S.torch(x, 470, 438, 1.3, 0.1);
    S.fin.old(x, { amt: 0.92, haze: 0.28, stains: 4, seed: 324 }); });
  S.blit(g, old);
  // Zaw, in colour, down on one knee before him (hidden by the step edge), gripping his shoulder
  S.hand(g, 446, 350, Math.PI + 0.6, 178, 2.0, SK.zaw, CL.wj);
  fig(g, "zaw", 592, 722, 2.6, { dir: "left", variant: "night" });
  // the near edge of the lane (old print) hides his legs: he is down on one knee
  vfill(g, 0, 556, W, H - 556, ["#7a6c56", "#3e342a"]); line(g, "M0 558 Q640 552 1280 560", "rgba(240,225,190,0.25)", 2); S.stains(g, 77, 1);
  S.calm(g, 0.5);
});

// ================= SU LAE =================
S.add("SU_01", dir("su_lae"), (g) => {
  vfill(g, 0, 0, W, H, ["#1a1e26", "#10131a"]);
  // the supervisor in a lit doorway, blurred, waving it off
  vfill(g, 900, 60, 220, 460, ["#d8d0bc", "#a89c84"]); S.blur(g, 6, (x) => person(x, 1010, 520, 360, { front: true, pose: "wave", shirt: "#d0d4d8", longyi: "#3a3a40", skin: "#9a7050", hair: "#1a1612" })); sh(g, R(900, 60, 220, 460, 2), null, 8, "#2a2c30"); light(g, 1010, 300, 260, "#fff0cc", 0.15);
  bust(g, "su_lae", 330, 80, 520, { dir: "right", variant: "night" });
  // desk: laptop and her rugged phone, both showing the same spiking graph
  sh(g, "M0 500 L1280 500 L1280 600 L0 600 Z", "#3a3530", 2); vfill(g, 0, 600, W, H - 600, ["#1a1714", "#0c0b0a"]);
  sh(g, "M520 498 L820 498 L840 512 L500 512 Z", "#8d8d88", 2); sh(g, "M540 498 L560 300 L840 300 L820 498 Z", "#202226", 2.4); g.save(); g.clip(new Path2D("M552 488 L570 312 L828 312 L810 488 Z")); g.translate(560, 312); g.transform(1, 0, -0.1, 1, 0, 0); graph(g, 270, 176, 1); g.restore(); light(g, 690, 400, 260, "#7FD1A0", 0.14);
  S.phone(g, 900, 450, 70, 120, 0.12, (x, w, h) => graph(x, w, h, 2), { glowCol: "#7FD1A0" }); sh(g, R(862, 386, 76, 130, 10), null, 4, "#e08a2a");
  S.fin.modern(g, { cool: 0.14, vig: 0.48, calm: 0.6, seed: 331 });
});
S.add("SU_02", dir("su_lae"), (g) => {
  vfill(g, 0, 0, W, H, ["#5f95c8", "#bcd6ea", "#f2f0e4"]); light(g, 1000, 120, 500, "#ffffff", 0.3);
  // low angle: the pole rises into the sky; horn loudspeakers at the top; the wire droops to the office
  sh(g, "M612 720 L668 720 L646 70 L634 70 Z", "#5a4430", 2.4); hi(g, "M612 720 L668 720 L646 70 L634 70 Z", 0.2, [612, 70, 668, 720]);
  sh(g, R(570, 110, 140, 10, 2), "#4a3a2c", 2); for (const [x, d] of [[600, -1], [680, 1]]) { sh(g, `M${x} 108 L${x + d * 70} 60 L${x + d * 84} 120 Z`, "#9a9a90", 2); sh(g, E(x + d * 77, 90, 10, 30, d * -0.6), "#3a3a36", 1.6); }
  line(g, "M646 130 Q820 330 1060 380", "#1e1a16", 2.4);
  sh(g, "M980 560 L1240 560 L1240 400 L1110 330 L980 400 Z", "#9a8468", 2.4); sh(g, "M960 404 L1110 320 L1260 404 L1250 414 L1110 336 L970 414 Z", "#6a5a48", 2); sh(g, R(1080, 450, 60, 110, 2), "#3a2e24", 2);
  vfill(g, 0, 600, W, 120, ["#8a7454", "#4a3c2a"]);
  fig(g, "kaung", 330, 690, 2.4, { dir: "right" });
  fig(g, "su_lae", 520, 700, 2.9, { dir: "right" }); light(g, 572, 520, 60, "#7FD1A0", 0.35);
  S.fin.modern(g, { warm: 0.08, vig: 0.3, calm: 0.5, seed: 332 });
});
S.add("SU_03", dir("su_lae"), (g) => {
  S.square(g, "night", { lamp: false, lit: false, groundCols: ["#26241e", "#0e0d0b"] });
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(50,60,100,0.65)"; g.fillRect(0, 0, W, H); g.restore();
  // the pole looms, close
  sh(g, "M330 720 L360 720 L352 0 L340 0 Z", "#16120e", 2); for (const d of [-1, 1]) { sh(g, `M${346 + d * 14} 90 L${346 + d * 70} 50 L${346 + d * 78} 112 Z`, "#2a2a26", 2); }
  UI.fog(g, W, H, 6, 0.3, 0.55, 0.72);
  // her headlamp beam down onto Kaung's phone, lying on its gimbal, still recording, pointing up
  g.save(); g.globalCompositeOperation = "lighter"; const gr = g.createLinearGradient(700, 200, 640, 560); gr.addColorStop(0, "rgba(255,250,230,0.4)"); gr.addColorStop(1, "rgba(255,250,230,0.12)"); g.fillStyle = gr; g.beginPath(); g.moveTo(694, 206); g.lineTo(706, 206); g.lineTo(760, 580); g.lineTo(540, 580); g.closePath(); g.fill(); g.restore();
  sh(g, R(560, 548, 90, 16, 6), "#1c1c1c", 2); sh(g, E(650, 552, 12, 12), "#2a2a2a", 1.6);
  S.phone(g, 690, 536, 46, 84, 1.3, (x, w, h) => { vfill(x, 0, 0, w, h, ["#1a2030", "#3a4a6a"]); x.fillStyle = "#e04040"; x.beginPath(); x.arc(w / 2, 8, 3, 0, TAU); x.fill(); }, { glowCol: "#bcd8ff" });
  fig(g, "su_lae", 700, 520, 2.4, { dir: "down", variant: "night" });
  S.phone(g, 752, 420, 26, 46, -0.2, (x, w, h) => { vfill(x, 0, 0, w, h, ["#203040", "#405a70"]); x.fillStyle = "rgba(255,255,255,0.25)"; x.fillRect(w * 0.2, h * 0.1, w * 0.6, 2); }, { glowCol: "#bcd8ff" });
  S.fin.modern(g, { cool: 0.16, vig: 0.5, calm: 0.6, seed: 333 });
});
S.add("SU_04", dir("su_lae"), (g) => {
  vfill(g, 0, 0, W, H, ["#0a0e1a", "#141a2a"]); S.stars(g, 60, 300, 0.5, 8);
  S.treeLine(g, 560, "#080a10", 4, 1.0); vfill(g, 0, 560, W, H - 560, ["#1a1a16", "#0a0a08"]);
  sh(g, "M754 600 L776 600 L768 60 L762 60 Z", "#16120e", 2); sh(g, R(720, 96, 90, 8, 2), "#16120e", 1.6); for (const d of [-1, 1]) sh(g, `M${765 + d * 30} 94 L${765 + d * 80} 60 L${765 + d * 88} 114 Z`, "#2a2a26", 2);
  // herself, at the top of the pole, working by headlamp light
  fig(g, "su_lae", 790, 200, 0.85, { dir: "left", variant: "night" }); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,250,220,0.35)"; g.beginPath(); g.moveTo(776, 104); g.lineTo(782, 98); g.lineTo(700, 60); g.lineTo(690, 92); g.closePath(); g.fill(); g.restore(); light(g, 780, 102, 30, "#fff6d8", 0.6);
  // Su Lae below, from behind, her meter dead in her hand
  fig(g, "su_lae", 480, 820, 3.3, { dir: "up", variant: "night" }); S.meter(g, 540, 640, 1.6, "dead", 0.1);
  S.fin.modern(g, { cool: 0.16, vig: 0.45, calm: 0.62, seed: 334 });
});

// ================= DAW KHIN MYA =================
S.add("KHIN_01", dir("daw_khin_mya"), (g) => {
  vfill(g, 0, 0, W, H, ["#3a3430", "#24201c"]);
  // the window: hills and a wide bend of the river valley in afternoon light
  g.save(); g.clip(R(40, 60, 700, 420, 30)); vfill(g, 40, 60, 700, 420, ["#9fc0dc", "#e8dcc0"]); S.hills(g, 260, 60, "#8a9a76", 2, 40, 700); S.hills(g, 300, 40, "#6f8a50", 5, 40, 700);
  vfill(g, 40, 300, 700, 180, ["#7f9a5a", "#5a7a3a"]); sh(g, "M40 420 Q200 330 420 360 Q640 390 740 330 L740 350 Q640 420 420 392 Q220 366 40 450 Z", "#9fc4d8", 0); g.restore(); sh(g, R(40, 60, 700, 420, 30), null, 16, "#2a2622");
  light(g, 380, 260, 500, "#fff0d0", 0.18);
  bust(g, "daw_khin_mya", 900, 100, 520, { dir: "left" });
  // both hands holding a small, unmarked envelope tightly in her lap
  sh(g, R(800, 520, 150, 80, 4), "#efe6d2", 2); line(g, "M800 520 L875 566 L950 520", "rgba(120,100,70,0.5)", 1.6);
  S.hand(g, 822, 556, 0.3, 150, 4.0, SK.khin, CL.blouse); S.hand(g, 930, 562, Math.PI - 0.3, 150, 4.0, SK.khin, CL.blouse);
  S.fin.modern(g, { warm: 0.16, vig: 0.4, calm: 0.55, seed: 341 });
});
S.add("KHIN_02", dir("daw_khin_mya"), (g) => {
  vfill(g, 0, 0, W, 420, ["#8fb4d4", "#e8e0cc"]); S.treeLine(g, 330, "#8a9a7a", 10, 0.6);
  S.house(g, 120, 520, 0.7); S.house(g, 1180, 520, 0.7, { flip: true }); S.house(g, 380, 440, 0.4); S.house(g, 920, 440, 0.4, { flip: true });
  vfill(g, 0, 430, W, H - 430, ["#c2ad86", "#8a7656"]); sh(g, "M560 430 L720 430 L1000 720 L280 720 Z", "#d0bc94", 0);
  light(g, 900, 60, 700, "#fff4d8", 0.22);
  fig(g, "daw_khin_mya", 780, 530, 2.1, { dir: "down" });
  // Mi Mi, from behind, running up with her arms open (ribbon in her hair)
  person(g, 520, 690, 300, { pose: "open", ribbon: "#d24a5a", shirt: "#f0e8d8", longyi: "#3f6a8a", longyiStripe: "rgba(240,230,210,0.35)", hair: "#1c1612", skin: "#b88466" });
  S.fin.modern(g, { warm: 0.14, vig: 0.3, calm: 0.5, seed: 342 });
});
S.add("KHIN_03", dir("daw_khin_mya"), (g) => {
  vfill(g, 0, 0, W, 300, ["#a8c0d0", "#e8e0c8"]); S.treeLine(g, 260, "#7a8a6a", 4, 0.5);
  vfill(g, 0, 260, W, 160, ["#8aa8b8", "#6a8a9a"]); for (let i = 0; i < 20; i++) line(g, `M${h2(i, 1, 5) * W} ${280 + h2(i, 2, 5) * 120} l${40 + h2(i, 3, 5) * 60} 0`, "rgba(255,255,255,0.3)", 2);
  S.put(g, "boat_small", 200, 280, 0.8); S.put(g, "boat_small", 880, 300, 0.6, { flip: true });
  sh(g, "M0 420 Q640 380 1280 410 L1280 720 L0 720 Z", "#8a9a5a", 0); for (let i = 0; i < 60; i++) line(g, `M${h2(i, 4, 5) * W} ${420 + h2(i, 5, 5) * 140} l${(h2(i, 6, 5) - 0.5) * 8} -14`, "rgba(60,80,40,0.5)", 2);
  // young Khin Mya ties a ribbon in Mi Mi's hair; Mi Mi from behind
  bust(g, "khin_young", 800, 170, 420, { dir: "left" });
  g.save(); g.beginPath(); g.rect(0, 0, W, 600); g.clip(); person(g, 520, 760, 420, { shirt: "#f0e8d8", longyi: "#3f6a8a", hair: "#1c1612", skin: "#b88466", ribbon: "#d24a5a" }); g.restore();
  S.hand(g, 528, 352, Math.PI + 0.46, 250, 3.0, SK.khin, CL.blouse); S.hand(g, 548, 376, Math.PI + 0.4, 240, 3.0, SK.khin, CL.blouse); line(g, "M536 356 Q520 380 530 404", "#b83a4a", 4);
  S.fin.old(g, { amt: 0.85, haze: 0.24, stains: 4, seed: 343 });
});
S.add("KHIN_04", dir("daw_khin_mya"), (g) => {
  lanternRoom(g, 640, 70);
  // shelves of ledgers behind
  for (let r = 0; r < 3; r++) { sh(g, R(60, 120 + r * 110, 1160, 10, 2), "#2a1e14", 1.6); for (let i = 0; i < 40; i++) { const x = 70 + i * 28 + h2(i, r, 1) * 6; sh(g, R(x, 120 + r * 110 - 80, 22, 80, 2), ["#4a2e20", "#3a2e22", "#5a3e28"][(i + r) % 3], 1.2); } }
  g.fillStyle = "rgba(8,6,4,0.45)"; g.fillRect(0, 0, W, 520);
  // the others, listening in the shadow
  for (const [id, x, s] of [["may_thu", 180, 2.3], ["su_lae", 290, 2.3], ["zaw", 1000, 2.5], ["kaung", 1120, 2.6]]) fig(g, id, x, 600, s, { dir: "down", variant: "night" }); g.fillStyle = "rgba(8,6,4,0.5)"; g.fillRect(0, 0, W, 620);
  bust(g, "daw_khin_mya", 470, 110, 430, { variant: "night" }); S.glasses(g, 470, 110, 430);
  bust(g, "htet", 810, 120, 420, { dir: "left", variant: "night" });
  // the ledger; her finger traces a line; his notebook and phone beside it
  sh(g, "M300 520 L980 520 L1020 610 L260 610 Z", "#4a3424", 2); sh(g, "M340 510 L640 506 L644 590 L318 596 Z", "#e6dcc0", 1.6); sh(g, "M640 506 L940 510 L962 596 L644 590 Z", "#ebe2cc", 1.6);
  scribble(g, 350, 514, 280, 72, 8, "rgba(60,46,30,0.55)", 21); scribble(g, 652, 514, 280, 72, 8, "rgba(60,46,30,0.55)", 22);
  S.hand(g, 520, 552, -0.5, 170, 3.6, SK.khin, "#A0525B");
  sh(g, "M820 560 L900 556 L906 600 L824 604 Z", "#2F4A35", 1.6); S.phone(g, 960, 570, 36, 60, 0.3, (x, w, h) => S.blurShapes(x, w, h, 8, ["#e9dfc6", "#8a7a5a", "#c0b090"]), { glowCol: "#fff2d0" });
  S.fin.modern(g, { warm: 0.16, vig: 0.5, calm: 0.62, seed: 344 });
});
S.add("KHIN_05", dir("daw_khin_mya"), (g) => {
  const old = S.off(g, (x) => { vfill(x, 0, 0, W, 360, ["#a8a8b0", "#d8d0c0"]); S.treeLine(x, 300, "#8a8a80", 3, 0.6); vfill(x, 0, 300, W, H - 300, ["#9aa4a8", "#6a7478"]); UI.fog(x, W, H, 2, 0.3, 0.38, 0.5);
    // the boat with blurred passengers
    S.put(x, "boat_small", 60, 360, 1.5); for (let i = 0; i < 5; i++) S.memFig(x, 170 + i * 52, 410, 100, i, { filter: "blur(2.2px)" });
    // the jetty from the right
    for (let i = 0; i < 9; i++) sh(x, R(380 + i * 100, 470 - i * 2, 96, 40, 2), i % 2 ? "#8a7458" : "#7a6448", 1.6); for (const px of [420, 700, 1000]) sh(x, R(px, 506, 14, 120, 2), "#5a4a38", 1.6);
    fig(x, "daw_khin_mya", 700, 500, 2.2, { dir: "right", filter: "grayscale(1)" });
    S.fin.old(x, { amt: 0.95, haze: 0.3, stains: 4, seed: 345 }); });
  S.blit(g, old);
  // a hand in full colour reaches in from the right and takes hers (cream cardigan sleeve, black watch)
  S.hand(g, 734, 392, Math.PI - 0.46, 640, 2.7, SK.may, CL.card, { watch: true });
  S.calm(g, 0.45);
});

// ================= KAUNG =================
S.add("KAUNG_01", dir("kaung"), (g) => {
  vfill(g, 0, 0, W, H, ["#2a2440", "#1a1626"]);
  S.blur(g, 10, (x) => { for (const [px, py, w, h, c] of [[80, 90, 200, 280, "#d84a6a"], [320, 60, 160, 220, "#4ab0d8"], [900, 80, 240, 300, "#f2c230"], [1150, 140, 140, 200, "#6ad08a"]]) { x.fillStyle = c; x.fillRect(px, py, w, h); x.fillStyle = "rgba(255,255,255,0.35)"; x.fillRect(px + w * 0.15, py + h * 0.2, w * 0.5, h * 0.12); } });
  g.save(); g.strokeStyle = "rgba(255,240,220,0.55)"; g.lineWidth = 10; g.beginPath(); g.ellipse(170, 470, 110, 36, 0, 0, TAU); g.stroke(); g.restore(); glow(g, 170, 470, 360, "#ffe8c8", 0.3);
  g.save(); g.translate(540, 40); g.rotate(-0.05); bust(g, "kaung", 0, 0, 820); g.restore();
  // his sister leans in at the frame edge: just her hair and a pointing hand, out of focus
  S.blur(g, 7, (x) => { x.fillStyle = "#16120f"; x.beginPath(); x.ellipse(1260, 250, 140, 190, -0.2, 0, TAU); x.fill(); x.fillStyle = "#e06a8a"; x.beginPath(); x.ellipse(1170, 130, 18, 10, -0.5, 0, TAU); x.fill(); S.hand(x, 930, 380, Math.PI + 0.25, 340, 7, SK.kaung, "#8a6ad0"); x.fillStyle = SK.kaung; x.beginPath(); x.roundRect(860, 362, 70, 20, 10); x.fill(); });
  S.fin.phone(g, { seed: 351 });
});
S.add("KAUNG_02", dir("kaung"), (g) => {
  g.save(); g.translate(640, 360); g.rotate(-0.035); g.translate(-640, -360);
  // inside the open tea shop: plank back wall, a bright opening onto the lane at the back right
  planks(g, -60, -60, W + 120, 520, "#9a7a56", 9); vfill(g, -60, 440, W + 120, 380, ["#8a7050", "#5a4630"]);
  vfill(g, 860, 120, 260, 330, ["#d8e4ea", "#efe4c8"]); g.save(); g.beginPath(); g.rect(860, 120, 260, 330); g.clip(); S.treeLine(g, 380, "#a8b890", 6, 0.35); g.restore(); planks(g, -60, -60, 920, 520, "#9a7a56", 9); planks(g, 1120, -60, 220, 520, "#9a7a56", 9); sh(g, R(860, 120, 260, 330, 2), null, 10, "#5a4028");
  sh(g, R(-60, -60, W + 120, 120, 0), "#4a3424", 0); for (const x of [60, 600, 1200]) sh(g, R(x, 40, 24, 420, 2), "#5a4028", 2);
  // far background in the opening: someone facing the lens who wasn't there (faded clothes, face unclear)
  S.blur(g, 3.4, (x) => person(x, 990, 440, 150, { front: true, shirt: "#d8ccb4", longyi: "#8a7a68", hair: "#3a3028", skin: "#a89078", alpha: 0.7 }));
  // low tables with cups, stools
  for (const [x, y, sc] of [[220, 500, 1.2], [700, 480, 1.0], [1060, 520, 1.3]]) { sh(g, R(x - 90 * sc, y, 180 * sc, 14 * sc, 3), "#7a5a3a", 2); for (const dx of [-80, 70]) sh(g, R(x + dx * sc, y + 14 * sc, 8 * sc, 40 * sc, 2), "#5a4028", 1.4); for (let k = 0; k < 3; k++) S.cup(g, x - 50 * sc + k * 45 * sc, y - 6 * sc, 0.55 * sc, { full: k !== 1 }); }
  // villagers at the tables, every face turned away: backs, a shoulder, a raised hand
  S.stool(g, 300, 640, 2.0, "#4a6f8a"); S.stool(g, 860, 650, 2.0, "#9C3B32");
  person(g, 300, 680, 300, { shirt: "#d9cfb6", longyi: "#5a4a3a", hair: "#1c1612" }); person(g, 520, 660, 280, { shirt: "#c9a99a", longyi: "#4a5a6a", bun: true, side: -1, pose: "wave" }); person(g, 860, 690, 310, { shirt: "#a8b8a0", longyi: "#6a4a3a" }); person(g, 1110, 660, 280, { shirt: "#e8dcc4", longyi: "#3a4a5a", side: 1, bun: true });
  g.restore();
  S.blur(g, 2.2, () => {}); S.fin.phone(g, { seed: 352 });
});
S.add("KAUNG_03", dir("kaung"), (g) => {
  vfill(g, 0, 0, W, 200, ["#c8b8a0", "#e8c890"]); S.hills(g, 170, 40, "#9a8a6a", 3); vfill(g, 0, 150, W, H - 150, ["#8a9a5a", "#6a7a40"]);
  // the dry, grassy hollow where a river would run (a broad curve)
  sh(g, "M-20 470 Q300 330 640 360 Q980 390 1300 250 L1300 340 Q980 470 640 450 Q300 430 -20 560 Z", "#a8a46a", 0); line(g, "M-20 515 Q300 380 640 405 Q980 430 1300 295", "rgba(80,90,40,0.3)", 3);
  // houses in a long curve along the old bank, wooden steps leading down to the hollow
  for (let i = 0; i < 11; i++) { const t = i / 10, x = -40 + t * 1360, y = 330 - Math.sin(t * Math.PI) * 60 + t * -40 + 60; S.house(g, x, y, 0.18 + 0.02 * Math.sin(i)); for (let k = 0; k < 4; k++) sh(g, R(x - 10, y + 6 + k * 9, 22, 6, 1), "#7a5a3a", 1); }
  light(g, 1100, 40, 700, "#ffd890", 0.25);
  // the roof edge and his sneaker in the corner
  sh(g, "M-20 600 L460 640 L420 740 L-20 740 Z", "#8a8a84", 2.4); for (let i = 0; i < 12; i++) line(g, `M${i * 40} ${600 + i * 3.4} L${i * 40 - 10} 740`, "rgba(40,40,40,0.35)", 2);
  sh(g, "M120 640 Q150 600 250 610 Q300 616 304 650 L300 676 L116 676 Z", "#f4f4f0", 2.4); sh(g, R(116, 662, 190, 16, 6), "#dcdcd6", 2); sh(g, "M120 640 L120 676 L146 676 L144 636 Z", "#d23a3a", 1.6);
  S.fin.phone(g, { seed: 353 });
});
S.add("KAUNG_04", dir("kaung"), (g) => {
  const old = S.off(g, (x) => { vfill(x, 0, 0, W, 380, ["#3a3a46", "#7a7066"]); S.house(x, 160, 540, 0.9); S.house(x, 1140, 540, 0.9, { flip: true }); S.house(x, 420, 420, 0.42); S.house(x, 880, 420, 0.42, { flip: true });
    S.put(x, "bunting_faded_1", 260, 150, 1.4); S.put(x, "bunting_faded_2", 700, 170, 1.3); vfill(x, 0, 420, W, H - 420, ["#5a4c3a", "#2a2218"]); sh(x, "M580 420 L700 420 L980 720 L300 720 Z", "#6a5a44", 0);
    for (const [px, py, hh, sd] of [[300, 600, 200, 1], [470, 500, 130, -1], [860, 510, 140, 0], [1000, 620, 210, -1]]) S.memFig(x, px, py, hh, px % 4, { side: sd, filter: "blur(2px)" });
    S.fin.old(x, { amt: 0.92, haze: 0.2, stains: 3, seed: 354 }); x.fillStyle = "rgba(10,10,20,0.35)"; x.fillRect(0, 0, W, H); });
  S.blit(g, old);
  // the living search past him: a headlamp beam and lanterns, small, in colour
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,250,220,0.2)"; g.beginPath(); g.moveTo(900, 410); g.lineTo(906, 404); g.lineTo(1120, 470); g.lineTo(1100, 500); g.closePath(); g.fill(); g.restore(); light(g, 902, 408, 22, "#fff6d8", 0.8);
  for (const [lx, ly] of [[760, 420], [820, 426]]) { light(g, lx, ly, 40, "#f2a45a", 0.4); light(g, lx, ly, 8, "#fff0c0", 0.9); }
  fig(g, "kaung", 600, 650, 2.6, { dir: "down", variant: "night" });
  S.calm(g, 0.5);
});
S.add("KAUNG_05", dir("kaung"), (g) => {
  S.square(g, "night", { lamp: false, lit: false, groundCols: ["#2a2820", "#121210"] });
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(60,70,110,0.6)"; g.fillRect(0, 0, W, H); g.restore();
  // the travelers in their lights
  for (const [id, x, y, s, lt] of [["htet", 300, 520, 1.25, 1], ["may_thu", 380, 524, 1.2, 1], ["daw_khin_mya", 450, 526, 1.1, 0], ["zaw", 760, 528, 1.35, 2], ["su_lae", 870, 522, 1.25, 3]]) { if (lt === 1) light(g, x + 20, y - 80, 90, "#f2a45a", 0.35); fig(g, id, x, y, s, { dir: "down", variant: "night" }); if (lt === 2) S.torch(g, x - 30, y - 70, 0.6, Math.PI - 0.3, 120); if (lt === 3) light(g, x, y - 160, 30, "#fff6d8", 0.6); }
  S.lantern(g, 404, 440, 0.6, true, { big: false });
  // where his arm, strap and feet should be: only ground, and one faint wet footprint
  vfill(g, 0, 560, W, 160, ["#24221c", "#141310"]); S.footprints(g, [[640, 640, 0.1]], 2.4, "rgba(150,170,190,0.18)");
  S.fin.phone(g, { seed: 355, calm: 0.55 });
});
})();
