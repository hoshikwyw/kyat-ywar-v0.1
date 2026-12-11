"use strict";
// Story sequence 1: INTRO_01..12 (storyboard section 4).
(() => {
const S = ST, { W, H, sh, R, E, line, glow, light, fig, bust, person, vfill, lin, hi } = ST, TAU = Math.PI * 2, h2 = UI.h2;
// ---------- INTRO_01: the photographer (night apartment, modern photo) ----------
S.add("INTRO_01", "", (g) => {
  vfill(g, 0, 0, W, H, ["#2c3142", "#1b1e28"]);
  // window with blurred city lights
  S.blur(g, 2.2, (x) => { vfill(x, 80, 80, 310, 340, ["#0d1630", "#243656"]); for (let i = 0; i < 9; i++) { x.fillStyle = "#0a1020"; const bx = 80 + i * 36, bh = 60 + h2(i, 1, 2) * 160; x.fillRect(bx, 420 - bh, 34, bh); } for (let i = 0; i < 90; i++) { x.fillStyle = h2(i, 3, 2) < 0.6 ? "rgba(255,214,140,0.8)" : "rgba(170,200,255,0.8)"; x.fillRect(84 + h2(i, 4, 2) * 300, 260 + h2(i, 5, 2) * 150, 3, 4); } });
  sh(g, R(70, 70, 330, 360, 3), null, 10, "#3a3428"); line(g, "M235 75 L235 425 M75 250 L395 250", "#3a3428", 6); light(g, 240, 300, 380, "#5a7ab8", 0.16);
  // shelf with books
  sh(g, R(960, 150, 280, 12, 2), "#4a3a2c", 2); [["#7a4a3a", 22, 70], ["#4a5a6a", 18, 62], ["#8a7a5a", 26, 78], ["#3f5a3a", 16, 58], ["#6a3a4a", 20, 66]].reduce((x, [c, w, hh]) => { sh(g, R(x, 150 - hh, w, hh, 2), c, 1.6); return x + w + 4; }, 990);
  // desk lamp
  line(g, "M1110 548 L1080 420 L1030 330", "#2a2622", 7); sh(g, "M985 330 L1075 330 L1060 288 L1000 288 Z", "#c9a24b", 2); glow(g, 1030, 380, 430, "#f2b45a", 0.42);
  // Htet (portrait rig) behind the desk
  bust(g, "htet", 640, 76, 530);
  // desk
  sh(g, "M0 548 L1280 548 L1280 604 L0 604 Z", "#6b4a30", 0); for (let i = 0; i < 6; i++) line(g, `M0 ${556 + i * 8} L1280 ${554 + i * 8}`, "rgba(40,26,16,0.25)", 1.2); line(g, "M0 548 L1280 548", "rgba(255,220,170,0.35)", 2); vfill(g, 0, 604, W, H - 604, ["#3f2b1c", "#1e140d"]);
  // laptop (screen unreadable)
  sh(g, "M190 590 L470 590 L452 572 L206 572 Z", "#8d8d88", 2); sh(g, "M214 572 L236 404 L470 404 L446 572 Z", "#202226", 2); g.save(); g.clip(new Path2D("M226 562 L244 414 L460 414 L438 562 Z")); S.blurShapes(g, W, H, 3, ["#5a7aa8", "#9fc0e8", "#c9d8f0", "#7a9ac8"]); g.restore(); light(g, 340, 470, 260, "#9fc0ff", 0.14);
  // album open, one empty corner set
  sh(g, "M780 604 L812 556 L962 556 L960 604 Z", "#e9e1cf", 2); sh(g, "M960 604 L962 556 L1112 556 L1146 604 Z", "#efe7d6", 2); line(g, "M961 556 L960 604", "rgba(60,40,24,0.4)", 2);
  for (const [x, y, empty] of [[828, 563, 0], [892, 563, 0], [826, 584, 0], [984, 563, 0], [1048, 563, 1], [990, 584, 0]]) { if (!empty) { sh(g, `M${x} ${y} L${x + 52} ${y} L${x + 54} ${y + 16} L${x - 2} ${y + 16} Z`, "#8a8478", 1.2); } for (const [cx, cy, dx] of [[x, y, 1], [x + 52, y, -1], [x - 2, y + 16, 1], [x + 54, y + 16, -1]]) { g.fillStyle = "#2a2420"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx * 6, cy); g.lineTo(cx, cy + (cy === y ? 4 : -4)); g.closePath(); g.fill(); } }
  // notebook + sleeve of old photos
  sh(g, "M560 592 L640 592 L652 566 L574 566 Z", "#3f5a3a", 2); sh(g, "M672 598 L760 598 L770 568 L684 568 Z", "rgba(220,230,235,0.35)", 1.4); sh(g, "M688 592 L722 592 L728 574 L694 574 Z", "#9a948a", 1); sh(g, "M724 594 L756 594 L762 576 L730 576 Z", "#7d786e", 1);
  S.fin.modern(g, { warm: 0.12, vig: 0.42, seed: 101 });
});
// ---------- INTRO_02: the nurse (hospital staff exit, early morning, rain) ----------
S.add("INTRO_02", "", (g) => {
  S.blur(g, 4, (x) => { vfill(x, 780, 0, 500, H, ["#9aa6ad", "#7c8a90"]); for (let i = 0; i < 5; i++) { x.fillStyle = "#6c7a7e"; x.fillRect(800 + i * 100, 200 + h2(i, 1, 3) * 80, 80, 400); } x.fillStyle = "#4f6a58"; for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(820 + i * 60, 420, 50, 70, 0, 0, TAU); x.fill(); } });
  S.rain(g, 260, 0.25, 4, 780, 500);
  vfill(g, 0, 80, 790, 500, ["#8b8e8a", "#777a76"]); for (const x of [320, 560]) line(g, `M${x} 80 L${x} 580`, "rgba(50,50,50,0.2)", 2); line(g, "M0 330 L790 330", "rgba(50,50,50,0.15)", 2);
  S.blur(g, 3, (x) => { vfill(x, 110, 190, 190, 380, ["#fff4dc", "#d8d0bc"]); x.fillStyle = "rgba(255,255,240,0.9)"; x.fillRect(150, 200, 110, 8); x.fillRect(150, 300, 110, 8); }); sh(g, R(104, 184, 202, 392, 2), null, 8, "#5a5e5a"); light(g, 205, 380, 260, "#fff0cc", 0.22);
  sh(g, R(0, 0, W, 86, 0), "#5f6462", 0); vfill(g, 0, 80, W, 16, ["#4a4e4c", "#6a6e6a"]); sh(g, R(762, 92, 34, 492, 2), "#7a7e7a", 2.4); hi(g, R(762, 92, 34, 492, 2), 0.16, [762, 92, 796, 584]);
  vfill(g, 0, 576, W, 144, ["#5d625f", "#3a3e3c"]); g.fillStyle = "rgba(255,240,210,0.12)"; g.fillRect(120, 580, 170, 140);
  // empty bench
  sh(g, R(330, 440, 236, 12, 3), "#8b6a48", 2); sh(g, R(330, 480, 236, 14, 3), "#8b6a48", 2); for (const x of [344, 546]) sh(g, R(x, 452, 8, 104, 2), "#3a3a3a", 1.6);
  // May Thu with the bundle
  fig(g, "may_thu", 660, 660, 3.1); S.bundle(g, 660, 480, 1.7);
  S.fin.modern(g, { cool: 0.18, vig: 0.38, seed: 102 });
});
// ---------- INTRO_03: Kaung's selfie video on the bus (phone video still) ----------
S.add("INTRO_03", "", (g) => {
  vfill(g, 0, 0, W, H, ["#c9c4b6", "#9a958a"]);
  S.blur(g, 5, (x) => { x.beginPath(); x.rect(0, 60, W, 320); x.clip(); vfill(x, 0, 60, W, 320, ["#a9c8e0", "#dce8ec"]); S.hills(x, 260, 50, "#8aa070", 2); S.hills(x, 300, 30, "#6f8a50", 5); x.fillStyle = "#a8a060"; x.fillRect(0, 300, W, 80); for (let i = 0; i < 30; i++) { x.fillStyle = "rgba(80,100,50,0.5)"; x.fillRect(h2(i, 1, 1) * W, 300 + h2(i, 2, 1) * 70, 120, 4); } });
  for (let i = 0; i < 40; i++) line(g, `M${h2(i, 3, 4) * W} ${90 + h2(i, 4, 4) * 280} l${60 + h2(i, 5, 4) * 120} 0`, "rgba(255,255,255,0.12)", 2);
  sh(g, R(-10, 52, W + 20, 336, 18), null, 18, "#6a665c"); for (const x of [420, 1000]) sh(g, R(x - 14, 52, 28, 336, 4), "#7a766c", 2);
  sh(g, R(760, 330, 280, 330, 40), "#3f4c5e", 2.4); sh(g, R(150, 280, 380, 420, 50), "#4a5a6e", 2.4);
  // Su Lae at the window with her meter and tool bag
  bust(g, "su_lae", 900, 190, 450); sh(g, R(800, 600, 210, 90, 12), "#7a5a3a", 2.4); S.meter(g, 900, 575, 2.2, "spike", -0.15);
  // Kaung, close to the lens, arm out to hold the gimbal
  g.save(); g.translate(400, 130); g.rotate(-0.06); bust(g, "kaung", 0, 0, 700); g.restore();
  sh(g, "M540 600 Q640 590 760 650 Q800 680 810 730 L600 730 Q580 680 540 660 Z", "#e8c23a", 2.6); line(g, "M600 640 Q680 650 740 700", "rgba(120,90,20,0.35)", 3);
  S.fin.phone(g, { seed: 103 });
});
// ---------- INTRO_04: the teacher (kitchen before dawn) ----------
S.add("INTRO_04", "", (g) => {
  vfill(g, 0, 0, W, H, ["#3a3128", "#241e18"]);
  vfill(g, 900, 120, 260, 220, ["#121a30", "#2e3a5a"]); sh(g, R(900, 120, 260, 220, 2), null, 10, "#4a3a2c"); line(g, "M1030 120 L1030 340", "#4a3a2c", 6);
  sh(g, R(90, 130, 200, 470, 2), "#110f0d", 10, "#4a3a2c");
  line(g, "M640 0 L640 64", "#1a1612", 2.4); glow(g, 640, 90, 520, "#f2b45a", 0.4); sh(g, E(640, 84, 12, 15), "#fff1c8", 1.6); light(g, 640, 84, 60, "#ffe2a0", 0.6);
  bust(g, "daw_khin_mya", 640, 150, 470); S.glasses(g, 640, 150, 470);
  sh(g, "M120 572 L220 512 L1060 512 L1160 572 Z", "#7a5a3a", 2.4); for (let i = 0; i < 5; i++) line(g, `M${170 + i * 4} ${520 + i * 11} L${1110 - i * 4} ${520 + i * 11}`, "rgba(40,26,16,0.25)", 1.2); vfill(g, 120, 572, 1040, 148, ["#4a3424", "#1e140d"]);
  // small old radio (silent)
  sh(g, R(250, 438, 160, 82, 8), "#6b4a30", 2.4); sh(g, E(296, 480, 26, 26), "#3a2a1e", 2); for (let i = 0; i < 4; i++) line(g, `M${278} ${468 + i * 8} L${314} ${468 + i * 8}`, "rgba(200,170,120,0.35)", 1.4); sh(g, R(340, 456, 54, 14, 3), "#2a2420", 1.4); sh(g, E(368, 498, 7, 7), "#c9a24b", 1.4);
  // note + pen, teacup with a folded note propped against it
  sh(g, "M560 540 L728 540 L736 522 L572 522 Z", "#efe6d2", 1.6); for (let i = 0; i < 3; i++) line(g, `M${590 + i * 4} ${528 + i * 4} l${100 - i * 20} 0`, "rgba(60,50,40,0.3)", 1.2); line(g, "M700 546 L760 516", "#2a2420", 3);
  S.cup(g, 930, 508, 1.2, { full: true }); sh(g, "M954 506 L994 500 L990 466 L958 474 Z", "#f1ebde", 1.6); line(g, "M960 488 L988 484", "rgba(60,50,40,0.25)", 1);
  S.fin.modern(g, { warm: 0.18, vig: 0.5, seed: 104 });
});
// ---------- INTRO_05: the closed road (bus stand, midday) ----------
S.add("INTRO_05", "", (g) => {
  vfill(g, 0, 0, W, 400, ["#c4d0d8", "#ece4d0"]);
  S.hills(g, 300, 70, "#9aa888", 3); S.hills(g, 340, 50, "#8a9a76", 8);
  sh(g, "M560 262 Q600 236 640 258 L700 346 Q640 356 580 350 Z", "#a07a56", 0); for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(90,70,50,0.5)"; g.beginPath(); g.ellipse(590 + h2(i, 6, 9) * 100, 320 + h2(i, 7, 9) * 26, 7, 4, 0, 0, TAU); g.fill(); } line(g, "M470 336 L760 326", "rgba(120,100,80,0.5)", 3);
  S.treeLine(g, 372, "#7f8f6a", 6, 0.6); vfill(g, 0, 380, W, H - 380, ["#cdb791", "#a8936c"]);
  for (let i = 0; i < 80; i++) { g.fillStyle = "rgba(120,100,70,0.25)"; g.fillRect(h2(i, 1, 9) * W, 400 + h2(i, 2, 9) * 300, 6, 2); }
  // tin awning with stranded passengers (undesigned people: small, side/back, no faces)
  g.fillStyle = "rgba(40,30,20,0.25)"; g.fillRect(0, 214, 390, 270); for (const x of [30, 350]) sh(g, R(x, 200, 10, 280, 2), "#5a5650", 2); sh(g, "M-10 214 L400 214 L380 168 L-10 168 Z", "#9a968a", 2.4); for (let x = 0; x < 390; x += 14) line(g, `M${x} 170 L${x} 212`, "rgba(40,40,40,0.25)", 1.2);
  [[70, 1, "#c9b8a0", "#5a6a7a"], [130, 0, "#8a9aa8", "#6a5a4a"], [190, -1, "#d9cfb6", "#7a4a3a"], [250, 0, "#a89a7a", "#4a5a4a"], [305, 1, "#c99a8a", "#5a5a6a"], [355, 0, "#b8b8a8", "#6a4a5a"]].forEach(([x, sd, sc, lc], j) => { person(g, x, 478, 128, { side: sd, shirt: sc, longyi: lc, bun: j % 2 === 0, alpha: 0.95 }); sh(g, R(x + 8, 456, 26, 22, 4), ["#6b4a30", "#3a4a5a", "#7a6a4a"][j % 3], 1.6); });
  // the van, Zaw and Daw Khin Mya talking; the others watch (Kaung filming)
  g.fillStyle = "rgba(40,30,20,0.22)"; g.beginPath(); g.ellipse(650, 462, 200, 14, 0, 0, TAU); g.fill(); UI.van(g, 470, 324, 0.95);
  fig(g, "daw_khin_mya", 790, 486, 1.9, { dir: "right" }); fig(g, "zaw", 900, 488, 1.9, { dir: "left" });
  fig(g, "htet", 1010, 492, 1.75, { dir: "left" }); fig(g, "may_thu", 1070, 496, 1.75, { dir: "left", frame: 2 }); fig(g, "su_lae", 1135, 494, 1.75, { dir: "left", frame: 4 }); fig(g, "kaung", 1210, 498, 1.75, { dir: "left", frame: 1 });
  light(g, 900, 120, 600, "#fff4d8", 0.12);
  S.fin.modern(g, { warm: 0.14, vig: 0.3, seed: 105 });
});
// ---------- INTRO_06: six travelers, one van (Kaung's phone, from the back seat) ----------
S.add("INTRO_06", "", (g) => {
  vfill(g, 0, 0, W, H, ["#3a3632", "#24201c"]);
  S.blur(g, 3, (x) => { vfill(x, 230, 60, 820, 230, ["#b8c8d8", "#e8dcc0"]); S.hills(x, 230, 40, "#9a9a70", 4); x.fillStyle = "#c9b48e"; x.fillRect(230, 240, 820, 60); vfill(x, 0, 96, 230, 240, ["#c8d4dc", "#d8c8a0"]); vfill(x, 1050, 96, 230, 240, ["#c8d4dc", "#d8c8a0"]); });
  g.fillStyle = "#2e2a26"; g.fillRect(0, 336, W, H - 336); g.fill(new Path2D("M220 50 L304 50 L232 296 L220 296 Z M976 50 L1060 50 L1060 296 L1048 296 Z")); sh(g, "M300 58 L980 58 L1050 292 L230 292 Z", null, 14, "#2a2622"); line(g, "M420 100 L470 160 L462 210 M470 160 L540 140", "rgba(255,255,255,0.7)", 1.6);
  sh(g, R(-20, 90, 250, 250, 20), null, 14, "#2a2622"); sh(g, R(1050, 90, 250, 250, 20), null, 14, "#2a2622");
  sh(g, R(210, 286, 860, 54, 8), "#2a2622", 2); sh(g, E(830, 300, 70, 26), null, 8, "#151311");
  light(g, 640, 160, 500, "#fff0d0", 0.12);
  // front row: Daw Khin Mya looks out of the window, Zaw drives
  fig(g, "daw_khin_mya", 450, 600, 2.2, { dir: "left" }); fig(g, "zaw", 830, 600, 2.2, { dir: "up" });
  for (const x of [330, 710]) sh(g, R(x, 420, 240, 260, 30), "#4a4440", 2.4);
  // middle row: May Thu and Su Lae from behind; Htet turned round
  fig(g, "may_thu", 300, 900, 3.0, { dir: "up" }); fig(g, "su_lae", 620, 905, 3.0, { dir: "up" });
  sh(g, R(120, 640, 1080, 200, 40), "#3a3530", 2.4);
  bust(g, "htet", 980, 300, 430);
  S.blur(g, 3, (x) => { x.save(); x.translate(1070, 440); x.rotate(-0.25); sh(x, E(0, 30, 46, 54), "#B27B55", 2.4); for (let i = 0; i < 4; i++) sh(x, R(-38 + i * 22, -50, 18, 70, 9), "#B27B55", 2); sh(x, R(36, 10, 50, 18, 9), "#B27B55", 2); sh(x, R(-60, 70, 110, 120, 20), "#5f6e44", 2.4); x.restore(); });
  S.fin.phone(g, { seed: 106 });
});
// ---------- INTRO_07: something familiar (through Htet's viewfinder) ----------
S.add("INTRO_07", "", (g) => {
  vfill(g, 0, 0, W, H, ["#e6cc96", "#f0dcb0"]);
  S.hills(g, 260, 50, "#c8b48a", 1); S.hills(g, 330, 80, "#8a8a5a", 4);
  const F = window.TILES.foliage; S.oldBuilding(g, 640, 470, 0.5);
  for (let i = 0; i < 18; i++) { const x = h2(i, 1, 7) * W, y = 380 + h2(i, 2, 7) * 220; F(g, x, y, 80 + h2(i, 3, 7) * 60, 70 + h2(i, 4, 7) * 40, i, ["#5a6a38", "#6f7f46", "#8a9a56"]); }
  for (const [x, y] of [[500, 420], [780, 430], [600, 470], [700, 480], [540, 500], [820, 500]]) F(g, x, y, 90, 60, x, ["#5a6a38", "#6f7f46", "#8a9a56"]);
  light(g, 900, 120, 700, "#ffe6b0", 0.25);
  S.blur(g, 10, (x) => { sh(x, "M960 720 Q1000 640 1120 628 L1300 620 L1300 720 Z", "#f2f0ea", 0); });
  S.fin.viewfinder(g, { seed: 107 });
});
// ---------- INTRO_08: the radio (dusk, inside the van, towards the dashboard) ----------
S.add("INTRO_08", "", (g) => {
  vfill(g, 0, 0, W, H, ["#1e1a18", "#121010"]);
  g.save(); g.clip(new Path2D("M90 40 L1190 40 L1240 400 L40 400 Z"));
  vfill(g, 0, 40, W, 360, ["#2a2d4a", "#6a4a52", "#9a6a5a"]); S.treeLine(g, 300, "#1a1c22", 9, 0.8); sh(g, "M360 400 L610 250 L680 250 L1000 400 Z", "#5a5040", 0); light(g, 640, 360, 360, "#f6e2b0", 0.28);
  g.fillStyle = "#121410"; for (let i = 0; i < 14; i++) { const l = h2(i, 1, 4) < 0.5; const x = l ? 340 + h2(i, 2, 4) * 260 : 690 + h2(i, 2, 4) * 300; g.beginPath(); g.ellipse(x, 330 + h2(i, 3, 4) * 70, 50, 40, 0, 0, TAU); g.fill(); }
  S.blur(g, 6, (x) => { x.fillStyle = "#05060a"; x.beginPath(); x.ellipse(930, 340, 60, 40, 0, 0, TAU); x.fill(); });
  line(g, "M260 110 L330 170 L320 240 M330 170 L410 150 M330 170 L360 230", "rgba(230,235,240,0.7)", 1.6);
  g.restore(); sh(g, "M90 40 L1190 40 L1240 400 L40 400 Z", null, 16, "#1a1614");
  // mirror with Zaw's eyes, and a plain tassel charm
  g.save(); g.beginPath(); g.roundRect(552, 48, 216, 64, 8); g.clip(); g.fillStyle = "#1a1816"; g.fillRect(552, 48, 216, 64); bust(g, "zaw", 660, -70, 330, { flip: true }); g.restore(); sh(g, R(552, 48, 216, 64, 8), null, 6, "#121010");
  line(g, "M640 112 L640 160", "#5a4a3a", 1.6); sh(g, "M632 160 L648 160 L652 196 L628 196 Z", "#9C3B32", 1.6); sh(g, E(640, 158, 6, 6), "#C9A24B", 1.2);
  // dashboard with the glowing radio; Zaw's hand reaching to switch it off
  sh(g, "M0 400 L1280 400 L1280 560 L0 560 Z", "#2a2622", 0); line(g, "M40 402 L1240 402", "rgba(255,220,180,0.18)", 3);
  sh(g, R(540, 428, 200, 60, 6), "#1a1614", 2.4); sh(g, R(560, 440, 110, 22, 3), "#e0a040", 1.4); light(g, 615, 451, 140, "#f2a040", 0.45); sh(g, E(704, 458, 12, 12), "#6b6b6b", 1.6);
  S.hand(g, 714, 452, Math.PI + 0.35, 230, 3.6, "#8E5A3C", "#7e4f34");
  // gear stick and Su Lae's meter with a spike
  sh(g, R(470, 520, 16, 120, 6), "#1a1614", 2); sh(g, E(478, 516, 18, 16), "#2a2622", 2); S.meter(g, 400, 540, 1.6, "spike", 0.35);
  vfill(g, 0, 560, W, 160, ["#1e1a17", "#0e0c0b"]);
  S.fin.modern(g, { cool: 0.12, vig: 0.4, calm: 0.6, seed: 108 });
});
// ---------- INTRO_09: lights ahead (blue twilight, the van broken down) ----------
S.add("INTRO_09", "", (g) => {
  vfill(g, 0, 0, W, 420, ["#18213c", "#33436a", "#6a7a96"]); S.stars(g, 40, 200, 0.5, 9);
  S.hills(g, 330, 40, "#22283a", 2); S.treeLine(g, 350, "#141826", 4, 0.9);
  vfill(g, 0, 345, W, H - 345, ["#2a2e30", "#1a1c1c"]); sh(g, "M610 345 L670 345 L1060 720 L240 720 Z", "#4a4438", 0); line(g, "M640 350 L650 720", "rgba(200,190,160,0.12)", 3);
  for (const [x, y] of [[606, 330], [642, 326], [676, 334], [700, 328]]) { glow(g, x, y, 30, "#f2b45a", 0.7); light(g, x, y, 6, "#fff0c0", 0.9); }
  UI.fog(g, W, H, 9, 0.2, 0.45, 0.6);
  // the five walk on towards the lights (from behind, small)
  fig(g, "su_lae", 610, 470, 0.85, { dir: "up", variant: "night", anim: "walk", frame: 1 }); light(g, 610, 340, 60, "#fff3c8", 0.35);
  fig(g, "kaung", 668, 462, 0.82, { dir: "up", variant: "night", anim: "walk", frame: 5 }); fig(g, "htet", 560, 452, 0.78, { dir: "up", variant: "night", anim: "walk", frame: 3 });
  fig(g, "may_thu", 700, 446, 0.74, { dir: "up", variant: "night", anim: "walk", frame: 6 }); fig(g, "daw_khin_mya", 738, 448, 0.74, { dir: "up", variant: "night", anim: "walk", frame: 2 });
  // the van, facing right, bonnet open with steam; Zaw at the bonnet with his torch
  g.save(); g.translate(60 + 360 * 1.05, 0); g.scale(-1, 1); UI.van(g, 0, 400, 1.05); g.restore();
  sh(g, "M398 470 L470 404 L488 418 L420 484 Z", "#cfcac0", 2.4);
  S.blur(g, 6, (x) => { for (let i = 0; i < 6; i++) { x.fillStyle = "rgba(230,230,235,0.35)"; x.beginPath(); x.ellipse(440 + i * 8, 420 - i * 26, 30 + i * 6, 18, 0, 0, TAU); x.fill(); } });
  fig(g, "zaw", 520, 600, 1.8, { dir: "left", variant: "night" }); S.torch(g, 470, 470, 1, Math.PI + 0.4, 160);
  S.fin.modern(g, { cool: 0.2, vig: 0.42, seed: 109 });
});
// ---------- INTRO_10: a village not on any map (night, village entrance) ----------
S.add("INTRO_10", "", (g) => {
  UI.sky(g, W, H, "night", 0.6); UI.farTrees(g, W, H, "night", 0.6);
  UI.village(g, W, H, "night", { ground: 0.64, scale: 0.55, festival: true, lit: true });
  for (const [x, y] of [[190, 380], [470, 392], [905, 396]]) { glow(g, x, y, 90, "#f2a45a", 0.45); }
  person(g, 190, 410, 60, { shirt: "#3a2e26", longyi: "#2a221c", hair: "#1a1410", pose: "wave" }); person(g, 470, 420, 58, { shirt: "#3a2e26", longyi: "#2a221c", hair: "#1a1410", side: 1 }); person(g, 905, 424, 60, { shirt: "#3a2e26", longyi: "#2a221c", hair: "#1a1410", bun: true });
  vfill(g, 0, 460, W, H - 460, ["#22241c", "#141510"]); sh(g, "M560 460 L720 460 L900 720 L380 720 Z", "#3a3428", 0);
  S.signboard(g, 210, 640, 1.15, { tilt: -0.12 });
  for (const [id, x, s] of [["daw_khin_mya", 700, 2.05], ["may_thu", 790, 2.15], ["zaw", 1110, 2.25], ["su_lae", 990, 2.2], ["htet", 890, 2.3], ["kaung", 1220, 2.3]]) fig(g, id, x, 790, s, { dir: "up", variant: "night" });
  light(g, 990, 330, 90, "#fff3c8", 0.25);
  S.fin.modern(g, { warm: 0.08, vig: 0.5, seed: 110 });
});
// ---------- INTRO_11: almost too ordinary (bright morning, the square) ----------
S.add("INTRO_11", "", (g) => {
  vfill(g, 0, 0, W, 420, ["#7fa6cc", "#c9dbe6", "#ece6d8"]); S.treeLine(g, 330, "#8a9a7a", 12, 0.7);
  vfill(g, 0, 400, W, H - 400, ["#c2ad86", "#a08a64"]);
  S.oldBuilding(g, 1040, 500, 0.62); S.teashop(g, 230, 520, 0.72); S.well(g, 600, 520, 0.8);
  S.put(g, "bunting_faded_1", 380, 150, 1.5); S.put(g, "bunting_faded_2", 760, 170, 1.3);
  // busy villagers, none facing the camera (backs and profiles only)
  person(g, 430, 560, 150, { pose: "sweep", broom: true, shirt: "#d9cfb6", longyi: "#6a5a4a", side: 1 });
  person(g, 690, 548, 140, { pose: "carry", pot: "#9a6a4a", shirt: "#c9a99a", longyi: "#4a5a6a", bun: true, side: -1 });
  person(g, 800, 470, 120, { pose: "reach", shirt: "#e8dcc4", longyi: "#7a4a3a" }); person(g, 860, 470, 118, { pose: "reach", shirt: "#a8b8a0", longyi: "#5a4a5a", bun: true });
  person(g, 1180, 520, 110, { side: -1, shirt: "#d9cfb6", longyi: "#3a4a5a" });
  // May Thu at a tea-shop table; Htet looks at the old building's doorway
  S.stool(g, 330, 610, 1.4, "#9C3B32"); fig(g, "may_thu", 290, 620, 1.55, { dir: "right" }); sh(g, R(320, 560, 110, 14, 3), "#8b6a48", 2); S.cup(g, 360, 552, 0.7, { steam: true });
  fig(g, "htet", 820, 660, 2.0, { dir: "up" });
  light(g, 200, 80, 700, "#fff4d8", 0.18);
  S.fin.modern(g, { warm: 0.1, vig: 0.28, seed: 111 });
});
// ---------- INTRO_12: a face you know (flash photo at night, the van's dark window) ----------
S.add("INTRO_12", "", (g) => {
  vfill(g, 0, 0, W, 64, ["#9a968c", "#c9c4b8"]); vfill(g, 0, 64, W, 420, ["#0c1014", "#141a20"]); vfill(g, 0, 484, W, H - 484, ["#e2ded2", "#b8b4a8"]); sh(g, R(-10, 60, W + 20, 428, 10), null, 8, "#2a2a2a");
  const order = [["zaw", 200], ["may_thu", 380], ["htet", 560], ["daw_khin_mya", 760], ["kaung", 940], ["su_lae", 1110]];
  g.save(); g.beginPath(); g.rect(0, 64, W, 420); g.clip();
  for (const [id, x] of order) if (id !== "htet") fig(g, id, x + 20, 640, 2.4, { dir: "up", variant: "night", alpha: 0.2 });
  fig(g, "ghost", 664, 600, 2.3, { dir: "down", alpha: 0.32 }); line(g, "M700 330 L700 404", "rgba(220,230,240,0.35)", 2); g.fillStyle = "rgba(230,240,245,0.8)"; g.beginPath(); g.ellipse(700, 326, 3.4, 4.4, 0, 0, TAU); g.fill();
  line(g, "M0 120 L1280 180", "rgba(255,255,255,0.05)", 40); g.restore();
  for (const [id, x] of order) fig(g, id, x, 820, 3.0, { dir: "down", variant: "night" });
  g.save(); g.globalCompositeOperation = "screen"; const gr = g.createRadialGradient(640, 380, 50, 640, 380, 700); gr.addColorStop(0, "rgba(255,255,250,0.25)"); gr.addColorStop(1, "rgba(255,255,250,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  S.fin.modern(g, { vig: 0.42, calm: 0.55, seed: 112 });
});
})();
