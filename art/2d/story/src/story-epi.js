"use strict";
// Story sequence 5: EPILOGUE (storyboard section 8), 6 images in epilogue/.
// Undesigned people (villagers, Mi Mi, Ma Yin, Thura, Zaw's daughter, Daw Khin Mya's son, Kaung's sister, Thazin,
// Htet's grandmother) are only ever from behind, faceless, blurred, in glare, or cropped to a hand.
// The last frame of Htet's roll is never shown.
(() => {
const S = ST, { W, H, sh, R, E, line, glow, light, fig, bust, person, vfill, lin, hi } = ST, TAU = Math.PI * 2, h2 = UI.h2;
const DIR = "epilogue", SK = { htet: "#B27B55", may: "#C48C66", zaw: "#8E5A3C", khin: "#C29070", old: "#b98d6e" };
// ---------- EPI_01: one frame left (viewfinder) ----------
S.add("EPI_01", DIR, (g) => {
  S.gathering(g, { sky: ["#0e1020", "#2a2a40", "#4a3a40"], ground: ["#3a3228", "#1e1a14"], blur: 1.8 });
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(120,110,150,0.7)"; g.fillRect(0, 0, W, H); g.restore();
  for (let i = 0; i < 7; i++) { S.lantern(g, 120 + i * 170, 120 + (i % 2) * 14, 0.9, true, { big: false }); light(g, 120 + i * 170, 136, 120, "#f2a45a", 0.18); }
  // in front: Daw Khin Mya ties a faded ribbon into Mi Mi's braid (Mi Mi from behind)
  person(g, 470, 700, 250, { shirt: "#e8e0d0", longyi: "#3f6a8a", hair: "#1c1612", skin: "#b88466", ribbon: "#c07a7a" }); line(g, "M470 474 Q474 500 470 520", "#1c1612", 7);
  fig(g, "daw_khin_mya", 560, 700, 2.0, { dir: "left", variant: "night" }); line(g, "M486 486 Q500 500 520 500", "#c07a7a", 3);
  // May Thu beside Ma Yin (from behind, holding the comb)
  fig(g, "may_thu", 780, 700, 2.0, { dir: "down", variant: "night" });
  person(g, 860, 700, 270, { shirt: "#efe6d6", longyi: "#6a4a5a", longyiStripe: "rgba(240,220,210,0.35)", hair: "#1c1612", bun: true, skin: "#c08a68" }); sh(g, "M884 552 Q894 544 906 546 L908 554 Q896 554 886 560 Z", "#8a4a2a", 1.4);
  // at the edge, Kaung listening, phone held down
  fig(g, "kaung", 1150, 700, 2.1, { dir: "left", variant: "night" });
  S.fin.viewfinder(g, { seed: 501 });
});
// ---------- EPI_02: the names, read aloud (low angle up the pole) ----------
S.add("EPI_02", DIR, (g) => {
  vfill(g, 0, 0, W, H, ["#0a0e1c", "#18203a", "#2a2a3a"]); S.stars(g, 30, 200, 0.4, 12);
  // the van at the edge of the square, its battery cable running to the pole
  g.save(); g.translate(40 + 360 * 0.7, 0); g.scale(-1, 1); UI.van(g, 0, 520, 0.7); g.restore(); line(g, "M250 600 Q420 640 600 600 Q630 560 628 300", "#141210", 3);
  // the pole rising, horns at the top; the wet air shimmering with sound
  sh(g, "M612 720 L668 720 L646 70 L634 70 Z", "#3a2e24", 2.4); sh(g, R(570, 110, 140, 10, 2), "#2a221c", 2); for (const [x, d] of [[600, -1], [680, 1]]) { sh(g, `M${x} 108 L${x + d * 70} 60 L${x + d * 84} 120 Z`, "#6a6a64", 2); sh(g, E(x + d * 77, 90, 10, 30, d * -0.6), "#2a2a26", 1.6); }
  for (let k = 1; k <= 5; k++) for (const d of [-1, 1]) { g.save(); g.strokeStyle = `rgba(240,220,180,${0.22 - k * 0.03})`; g.lineWidth = 2; g.beginPath(); g.arc(640 + d * 80, 90, 40 + k * 46, d < 0 ? Math.PI * 0.75 : -Math.PI * 0.25, d < 0 ? Math.PI * 1.25 : Math.PI * 0.25); g.stroke(); g.restore(); }
  S.rain(g, 120, 0.12, 12); light(g, 640, 200, 300, "#f2b45a", 0.12);
  // Su Lae clipped near the top, headlamp on
  fig(g, "su_lae", 668, 300, 1.1, { dir: "left", variant: "night" }); line(g, "M640 230 L662 240", "#1a1612", 3); light(g, 652, 156, 26, "#fff6d8", 0.6); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,250,220,0.25)"; g.beginPath(); g.moveTo(648, 154); g.lineTo(656, 150); g.lineTo(600, 100); g.lineTo(590, 122); g.closePath(); g.fill(); g.restore();
  // Kaung stands guard at the base
  fig(g, "kaung", 540, 700, 2.2, { dir: "right", variant: "night" });
  // the office windowsill: the old microphone and May Thu's unfolded letter of names
  sh(g, R(880, 330, 360, 250, 2), "#3a3028", 2.4); sh(g, R(910, 360, 300, 170, 2), "#d8a860", 6, "#2a2018"); glow(g, 1060, 440, 300, "#f2b45a", 0.3); sh(g, R(890, 530, 340, 18, 2), "#5a4630", 2);
  sh(g, R(960, 470, 6, 60, 2), "#2a2420", 1.4); sh(g, E(963, 462, 14, 18), "#3a3430", 1.6); for (let i = 0; i < 4; i++) line(g, `M${952} ${456 + i * 5} L${974} ${456 + i * 5}`, "rgba(200,200,200,0.3)", 1);
  sh(g, "M1020 500 L1150 494 L1156 530 L1024 534 Z", "#efe7d2", 1.6); S.scribble(g, 1028, 498, 120, 32, 5, "rgba(60,50,70,0.4)", 61);
  S.fin.modern(g, { cool: 0.12, vig: 0.42, calm: 0.6, seed: 502 });
});
// ---------- EPI_03: dawn among the ruins ----------
S.add("EPI_03", DIR, (g) => {
  vfill(g, 0, 0, W, 420, ["#7a8aa8", "#e8b880", "#ffd8a0"]); light(g, 900, 300, 500, "#ffd890", 0.4);
  const F = window.TILES.foliage; S.treeLine(g, 380, "#4a5a3a", 4, 1.0); for (const x of [80, 260, 1000, 1220]) F(g, x, 220, 130, 170, x, ["#3a4a2a", "#4a5a34", "#5a6a3e"]);
  vfill(g, 0, 420, W, H - 420, ["#5a6a3a", "#2a301a"]);
  S.doorway(g, 900, 520, 0.9);
  // ferns and roots
  for (let i = 0; i < 40; i++) { const x = h2(i, 1, 8) * W, y = 460 + h2(i, 2, 8) * 200; g.save(); g.translate(x, y); g.fillStyle = ["#4a6a34", "#5a7a3c", "#3a5a2a"][i % 3]; for (let k = 0; k < 5; k++) { g.rotate(0.5); g.beginPath(); g.ellipse(0, -14, 5, 16, 0, 0, TAU); g.fill(); } g.restore(); }
  // Htet standing, camera lowered
  fig(g, "htet", 240, 640, 2.6, { dir: "down" });
  // behind a low foundation wall: Daw Khin Mya sitting on a stone with the faded ribbon, May Thu beside her, Su Lae with Kaung leaning on her shoulder
  fig(g, "may_thu", 520, 700, 2.4, { dir: "down" }); fig(g, "daw_khin_mya", 610, 720, 2.3, { dir: "down" });
  fig(g, "su_lae", 800, 720, 2.4, { dir: "down" }); g.save(); g.translate(860, 720); g.rotate(-0.12); fig(g, "kaung", 0, 0, 2.5, { dir: "down" }); g.restore();
  sh(g, "M420 560 L960 560 L980 740 L400 740 Z", "#7a6a58", 2); for (let i = 0; i < 9; i++) line(g, `M${420 + i * 60} 560 L${412 + i * 60} 740`, "rgba(40,30,20,0.35)", 1.4); for (const y of [600, 640, 680]) line(g, `M412 ${y} L972 ${y}`, "rgba(40,30,20,0.35)", 1.4);
  line(g, "M600 548 Q608 566 600 586", "#c07a7a", 4);
  UI.fog(g, W, H, 3, 0.25, 0.5, 0.7);
  S.fin.modern(g, { warm: 0.2, vig: 0.35, calm: 0.55, seed: 503 });
});
// ---------- EPI_04: the van starts (through the cracked windscreen, from the front) ----------
S.add("EPI_04", DIR, (g) => {
  vfill(g, 0, 0, W, H, ["#eef0ea", "#d8d4c8"]);
  sh(g, R(-20, 40, W + 40, 700, 60), "#f2f0ea", 3); // the van's white front
  g.save(); g.clip(new Path2D("M150 90 L1130 90 L1190 470 L90 470 Z")); vfill(g, 0, 90, W, 380, ["#2a2a2e", "#3a3836"]);
  // the others behind, in the seats (dim; smiling or dozing)
  for (const [id, x] of [["may_thu", 420], ["htet", 560], ["daw_khin_mya", 700], ["su_lae", 840], ["kaung", 980]]) bust(g, id, x, 190, 200, { alpha: 0.55 });
  g.fillStyle = "rgba(20,18,16,0.35)"; g.fillRect(0, 90, W, 380);
  // Zaw at the wheel (left) and Thura in the passenger seat (right), his face lost in the windscreen's sun glare
  bust(g, "zaw", 380, 150, 420);
  person(g, 880, 700, 520, { front: true, shirt: "#d8d0c4", longyi: "#3a3a40", hair: "#1e1a17", skin: "#a87458" });
  sh(g, E(440, 470, 150, 40), null, 16, "#1a1816");
  S.hand(g, 586, 438, Math.PI - 0.55, 300, 3.2, "#a87458", "#d8d0c4");
  for (const dx of [-24, 24]) line(g, `M${380 + dx} 360 Q${383 + dx} 376 ${380 + dx} 392`, "rgba(220,235,245,0.7)", 2);
  S.hand(g, 330, 456, -0.3, 160, 3.4, SK.zaw, "#8A4A35"); S.hand(g, 552, 452, Math.PI + 0.2, 120, 3.4, SK.zaw, "#8A4A35");
  g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = lin(g, 760, 90, 1100, 300, ["rgba(255,250,235,0)", "rgba(255,250,235,0.8)", "rgba(255,250,235,0.15)"]); g.beginPath(); g.moveTo(780, 90); g.lineTo(1020, 90); g.lineTo(1100, 300); g.lineTo(860, 300); g.closePath(); g.fill(); g.restore();
  // the sunlit road reflected in the glass
  g.save(); g.globalAlpha = 0.18; vfill(g, 0, 90, W, 160, ["#9fc4e8", "#fff0d0"]); g.restore();
  g.restore(); sh(g, "M150 90 L1130 90 L1190 470 L90 470 Z", null, 14, "#2a2826");
  line(g, "M260 130 L330 190 L320 260 M330 190 L420 170 M330 190 L370 250", "rgba(255,255,255,0.8)", 1.8);
  sh(g, R(100, 500, 1080, 60, 20), "#e8e4dc", 2); sh(g, E(240, 530, 60, 22), "#f6eccc", 2); sh(g, E(1040, 530, 60, 22), "#f6eccc", 2); light(g, 240, 530, 80, "#fff8e0", 0.4); light(g, 1040, 530, 80, "#fff8e0", 0.4);
  vfill(g, 0, 580, W, 140, ["#c8c0ae", "#8a8070"]);
  light(g, 1100, 60, 500, "#fff4d8", 0.3);
  S.fin.modern(g, { warm: 0.12, vig: 0.32, calm: 0.55, seed: 504 });
});
// ---------- EPI_05: afterwards (contact sheet of six small frames, drawn here) ----------
const frames = [
  (g) => { vfill(g, 0, 0, W, H, ["#a8c8d8", "#e8e8d8"]); S.treeLine(g, 360, "#6a8a5a", 3, 0.8); vfill(g, 0, 380, W, H - 380, ["#7a9a5a", "#4a6a34"]); for (let i = 0; i < 18; i++) { g.fillStyle = ["#e8d86a", "#f0f0e0", "#d86a7a"][i % 3]; g.beginPath(); g.arc(h2(i, 1, 2) * W, 480 + h2(i, 2, 2) * 200, 10, 0, TAU); g.fill(); }
    sh(g, "M700 640 L700 400 Q780 340 860 400 L860 640 Z", "#a8a49a", 3); fig(g, "may_thu", 560, 680, 3.0, { dir: "right" }); S.hand(g, 720, 470, 0.1, 130, 4, SK.may, "#3F7F7A", { watch: true }); },
  (g) => { vfill(g, 0, 0, W, H, ["#8ab0d8", "#f0e0c0"]); for (let i = 0; i < 16; i++) { const w = 50 + h2(i, 1, 3) * 70, h = 80 + h2(i, 2, 3) * 200; g.fillStyle = "#5a6a80"; g.fillRect(100 + i * 70, 380 - h, w, h); } vfill(g, 0, 380, W, 340, ["#8a8a88", "#5a5a58"]);
    sh(g, R(-20, 420, W + 40, 320, 10), "#2a2622", 0); sh(g, "M100 40 L1180 40 L1240 430 L40 430 Z", null, 30, "#2a2622");
    fig(g, "zaw", 420, 1000, 4.2, { dir: "up" }); person(g, 860, 1000, 560, { shirt: "#d86a7a", longyi: "#2a2a40", hair: "#1a1410" }); line(g, "M836 470 Q830 540 844 600 M884 470 Q890 540 876 600", "#1a1410", 14); },
  (g) => { vfill(g, 0, 0, W, H, ["#3a3a6a", "#e07a4a", "#ffc070"]); light(g, 900, 560, 300, "#ffd890", 0.5); S.hills(g, 600, 60, "#3a2a2a", 3);
    for (const [a, b] of [[560, 720], [720, 720]]) line(g, `M${a} ${b} L640 160`, "#1a1416", 6); for (let i = 0; i < 9; i++) { const y = 700 - i * 60, half = 80 * (1 - i / 10); line(g, `M${640 - half} ${y} L${640 + half} ${y - 60} M${640 + half} ${y} L${640 - half} ${y - 60}`, "#1a1416", 3); } sh(g, R(590, 150, 100, 14, 2), "#1a1416", 2);
    fig(g, "su_lae", 650, 152, 0.9, { dir: "right" }); },
  (g) => { vfill(g, 0, 0, W, H, ["#3a3128", "#241e18"]); glow(g, 640, 80, 600, "#f2b45a", 0.35); bust(g, "daw_khin_mya", 560, 120, 500); S.glasses(g, 560, 120, 500);
    S.hand(g, 400, 360, 0.6, 260, 4.6, "#a87458", "#5a6a7a"); sh(g, "M260 560 L1100 560 L1180 720 L180 720 Z", "#7a5a3a", 2); sh(g, "M520 570 L760 562 L772 640 L520 650 Z", "#efe6d2", 2); line(g, "M644 566 L646 646", "rgba(100,80,60,0.4)", 1.6); S.scribble(g, 528, 572, 110, 70, 6, "rgba(50,40,60,0.45)", 71); S.scribble(g, 652, 568, 110, 70, 6, "rgba(50,40,60,0.45)", 72); },
  (g) => { vfill(g, 0, 0, W, H, ["#2a2440", "#1a1626"]); S.blur(g, 8, (x) => { x.fillStyle = "#d84a6a"; x.fillRect(100, 80, 200, 260); x.fillStyle = "#4ab0d8"; x.fillRect(1000, 60, 180, 240); }); sh(g, R(-20, 520, W + 40, 220, 20), "#5a6a8a", 2);
    bust(g, "kaung", 760, 120, 540, { dir: "left" }); person(g, 460, 820, 560, { shirt: "#8a6ad0", longyi: "#3a3a50", hair: "#16120f", ribbon: "#e06a8a" }); S.phone(g, 600, 480, 80, 140, -0.3, (x, w, h) => S.blurShapes(x, w, h, 5, ["#1c2a3a", "#f2c230", "#7aa0d0"]), { glowCol: "#bcd8ff" }); },
  (g) => { vfill(g, 0, 0, W, H, ["#3a0c0a", "#140605"]); glow(g, 640, 40, 800, "#c03020", 0.5); line(g, "M0 140 Q640 170 1280 140", "#1a0a08", 3);
    sh(g, R(560, 150, 170, 130, 2), "#e8e0d4", 2); sh(g, R(632, 142, 14, 18, 2), "#2a1a14", 1); // a print hanging with its back to us (blank)
    bust(g, "htet", 380, 200, 520, { dir: "right" }); person(g, 940, 860, 640, { shirt: "#5a2a24", longyi: "#2a1414", hair: "#100606", skin: "#6a3020", bun: true });
    g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(255,120,100,1)"; g.fillRect(0, 0, W, H); g.restore(); },
];
S.add("EPI_05", DIR, (g) => {
  vfill(g, 0, 0, W, H, ["#ece6d8", "#d8d0bc"]); S.grain(g, 0.05, 551);
  const fw = 352, fh = 198, gx = 40, x0 = (W - 3 * fw - 2 * gx) / 2;
  for (let row = 0; row < 2; row++) { const y = 70 + row * 270; sh(g, R(x0 - 24, y - 34, 3 * fw + 2 * gx + 48, fh + 68, 2), "#1a1714", 0);
    for (let k = 0; k < 44; k++) { g.fillStyle = "#ece6d8"; g.beginPath(); g.roundRect(x0 - 16 + k * 26, y - 26, 12, 14, 2); g.fill(); g.beginPath(); g.roundRect(x0 - 16 + k * 26, y + fh + 12, 12, 14, 2); g.fill(); }
    for (let c = 0; c < 3; c++) { const i = row * 3 + c, x = x0 + c * (fw + gx); g.save(); g.beginPath(); g.rect(x, y, fw, fh); g.clip(); g.translate(x, y); g.scale(fw / W, fh / H); frames[i](g); S.vign(g, "#000000", 0.35, 0.5); g.restore(); } }
  S.calm(g, 0.35);
});
// ---------- EPI_06: back in its place ----------
S.add("EPI_06", DIR, (g) => {
  vfill(g, 0, 0, W, H, ["#8a6a4a", "#5a4030"]); for (let i = 0; i < 14; i++) line(g, `M0 ${i * 52 + 20} Q640 ${i * 52 + 14} 1280 ${i * 52 + 24}`, "rgba(30,18,10,0.25)", 2);
  sh(g, "M150 110 L1090 92 L1120 586 L130 600 Z", "#2f3a2c", 2.4); sh(g, "M168 124 L620 116 L622 584 L150 590 Z", "#e6dcc6", 2); sh(g, "M620 116 L1074 108 L1102 576 L622 584 Z", "#ebe2ce", 2);
  g.fillStyle = lin(g, 580, 0, 660, 0, ["rgba(60,40,20,0)", "rgba(60,40,20,0.3)", "rgba(60,40,20,0)"]); g.fillRect(580, 110, 80, 480);
  const corners = (x, y, w, h, k = 12) => { for (const [cx, cy, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) { g.fillStyle = "#2a2420"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx * k, cy); g.lineTo(cx, cy + dy * k); g.closePath(); g.fill(); } };
  const print = (x, y, w, h, seed) => { UI.photoPrint(g, x, y, w, h, (h2(seed, 1, 1) - 0.5) * 0.03, (gg, iw, ih) => { gg.fillStyle = lin(gg, 0, 0, 0, ih, ["#cdbf9f", "#a8977a"]); gg.fillRect(0, 0, iw, ih); gg.fillStyle = "rgba(90,74,54,0.5)"; gg.fillRect(0, ih * 0.62, iw, ih * 0.38); for (let i = 0; i < 3; i++) { gg.fillStyle = "rgba(70,56,40,0.45)"; gg.beginPath(); gg.ellipse(iw * (0.2 + i * 0.3), ih * 0.56, iw * 0.12, ih * 0.2, 0, 0, TAU); gg.fill(); } }, 0.8); corners(x, y, w, h); };
  print(210, 150, 170, 130, 1); print(400, 150, 170, 130, 2); print(660, 140, 170, 130, 4); print(860, 138, 170, 130, 5); print(880, 330, 170, 130, 6);
  // the gathering photograph, now in the formerly empty slot (same place as in HTET_01), label still blank
  UI.photoPrint(g, 670, 330, 170, 130, 0, (x, w, h) => S.festPhoto(x, w, h, { n: 11, seed: 6 }), 0.9); corners(670, 330, 170, 130, 14); sh(g, R(700, 478, 110, 26, 2), "#f4efe2", 1.4, "rgba(60,50,40,0.5)");
  // an old woman's hand (left) and Htet's hand (right) on either side of the page
  S.hand(g, 300, 520, -0.9, 300, 4.0, SK.old, "#8a8aa0"); S.hand(g, 1000, 520, -2.5, 300, 4.2, SK.htet, SK.htet, { band: "#5E6B3A" });
  // soft daylight from a window
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = lin(g, 0, 0, 900, 700, ["rgba(255,244,220,0.22)", "rgba(255,244,220,0)"]); g.beginPath(); g.moveTo(0, 0); g.lineTo(520, 0); g.lineTo(1100, 720); g.lineTo(500, 720); g.closePath(); g.fill(); g.restore();
  S.fin.modern(g, { warm: 0.12, vig: 0.35, calm: 0.55, seed: 506 });
});
})();
