"use strict";
// Achievement icons (37, from docs/achievements/ACHIEVEMENTS_v0.1.md) + locked + hidden + unlock card + album grid cell. No text.
// Needs ui-lib, ui-extra (icons).
(() => {
const { COL } = UI, P = (window.PIECES = []), add = UI.adder(P, ""), TAU = Math.PI * 2;
const dr = (g, n, x, y, f) => UI.drawPiece(P, g, n, x, y, f);
const BORDER = { start: "#efe6d2", traveler: "#efe6d2", ghost: "#3a322b", character: "#d9b866", story: "#c49a8e", long: "#9a7a58" };
// backgrounds inside the print window
const BG = {
  night: (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#151a2a"); gr.addColorStop(1, "#2c3446"); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(240,235,220,${0.2 + UI.h2(i, 1, 2) * 0.5})`; g.fillRect(UI.h2(i, 2, 2) * w, UI.h2(i, 3, 2) * h * 0.6, 2, 2); } },
  dusk: (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#2a2d4a"); gr.addColorStop(0.6, "#8a5a5a"); gr.addColorStop(1, "#d9a074"); g.fillStyle = gr; g.fillRect(0, 0, w, h); },
  dawn: (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5a6a88"); gr.addColorStop(0.6, "#e3b892"); gr.addColorStop(1, "#f2d3a8"); g.fillStyle = gr; g.fillRect(0, 0, w, h); },
  paper: (g, w, h) => UI.paper(g, 0, 0, w, h, "#e6dac0", 5, { edgeA: 0.12, blot: 0.05 }),
  ghost: (g, w, h) => { const gr = g.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h / 2, w * 0.7); gr.addColorStop(0, "#3a3430"); gr.addColorStop(1, "#141110"); g.fillStyle = gr; g.fillRect(0, 0, w, h); UI.fog(g, w, h, 4, 0.12, 0.55, 0.95); },
  gold: (g, w, h) => { const gr = g.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h / 2, w * 0.7); gr.addColorStop(0, "#5a4a30"); gr.addColorStop(1, "#241d14"); g.fillStyle = gr; g.fillRect(0, 0, w, h); },
  story: (g, w, h) => { UI.paper(g, 0, 0, w, h, "#d9c4b4", 8, { edgeA: 0.2, blot: 0.06 }); },
  wood: (g, w, h) => { g.fillStyle = "#6b5038"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 22) { g.fillStyle = "rgba(30,20,12,0.35)"; g.fillRect(0, y, w, 1.5); } },
};
const ic = (g, name, cx, cy, s, fill, ink = COL.line, lw = 2) => UI.icon(g, name, cx - s / 2, cy - s / 2, s, fill, ink, lw);
const glow = (g, x, y, r, c, a = 0.5) => UI.glow(g, x, y, r, c, a);
// [id, group, bg, draw(g,w,h)]
const LIST = [
  ["ACH_FIRST_NIGHT", "start", "night", (g, w, h) => { glow(g, w * 0.62, h * 0.32, 70, "#e9e2c8", 0.4); ic(g, "moon", w * 0.62, h * 0.32, 80, "#e9e2c8"); glow(g, w * 0.34, h * 0.68, 60, "#f2b45a", 0.5); ic(g, "lantern", w * 0.34, h * 0.68, 84, COL.gold); }],
  ["ACH_WELCOME", "start", "dusk", (g, w, h) => { g.fillStyle = "#5a4a38"; g.beginPath(); g.moveTo(w * 0.42, h * 0.6); g.lineTo(w * 0.58, h * 0.6); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.fill(); g.fillStyle = "#3a3528"; g.fillRect(0, h * 0.58, w, 4); ic(g, "van", w * 0.5, h * 0.62, 120, "#e9e4d6"); }],
  ["ACH_HOST", "start", "night", (g, w, h) => { glow(g, w * 0.5, h * 0.55, 100, "#f2b45a", 0.55); ic(g, "archDoor", w * 0.5, h * 0.55, 130, "#8b6a48"); ic(g, "lantern", w * 0.5, h * 0.62, 56, COL.gold); }],
  ["ACH_FULL_VAN", "start", "dusk", (g, w, h) => { ic(g, "van", w * 0.5, h * 0.55, 150, "#e9e4d6"); UI.PLAYER_COLS.forEach((c, j) => { g.fillStyle = c; g.beginPath(); g.arc(w * 0.27 + j * 21, h * 0.44, 7, 0, TAU); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 2; g.stroke(); }); }],
  ["ACH_FULL_ALBUM", "start", "paper", (g, w, h) => { const cols = ["#5f6e44", "#3f8a86", "#8a4a3a", "#2e3f63", "#9a4152", "#d9b23a"]; cols.forEach((c, j) => { const x = w * 0.14 + (j % 3) * w * 0.26, y = h * 0.16 + Math.floor(j / 3) * h * 0.38; g.save(); g.translate(x + 26, y + 32); g.rotate((j - 2.5) * 0.05); g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(-24, -30, 52, 64); g.fillStyle = "#f1ebde"; g.fillRect(-26, -32, 52, 64); g.fillStyle = c; g.fillRect(-21, -27, 42, 46); g.fillStyle = "rgba(255,240,210,0.25)"; g.beginPath(); g.arc(0, -10, 9, 0, TAU); g.fill(); g.restore(); }); }],
  ["ACH_LANTERN", "traveler", "night", (g, w, h) => { glow(g, w * 0.5, h * 0.52, 110, "#f2b45a", 0.6); ic(g, "lantern", w * 0.5, h * 0.5, 140, COL.gold); }],
  ["ACH_DETECTIVE", "traveler", "paper", (g, w, h) => { ic(g, "footprint", w * 0.42, h * 0.58, 100, "rgba(60,80,90,0.85)"); ic(g, "magnifier", w * 0.58, h * 0.44, 120, "rgba(188,211,200,0.55)"); }],
  ["ACH_NOT_TODAY", "traveler", "night", (g, w, h) => { glow(g, w * 0.5, h * 0.5, 100, "#f6e2b0", 0.35); ic(g, "handBreak", w * 0.5, h * 0.52, 140, "#d9b8a0"); }],
  ["ACH_HOLD_ON", "traveler", "night", (g, w, h) => { glow(g, w * 0.5, h * 0.5, 100, "#bcd3c8", 0.3); ic(g, "rescue", w * 0.5, h * 0.52, 140, "#bcd3c8"); }],
  ["ACH_DAWN", "traveler", "dawn", (g, w, h) => { glow(g, w * 0.5, h * 0.6, 120, "#f6d9a8", 0.7); ic(g, "sunrise", w * 0.5, h * 0.58, 150, "#f6dcae"); }],
  ["ACH_RIGHT_FACE", "traveler", "paper", (g, w, h) => { g.save(); g.translate(w * 0.5, h * 0.48); g.rotate(-0.06); g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(-52, -62, 108, 130); g.fillStyle = "#f1ebde"; g.fillRect(-54, -64, 108, 128); g.fillStyle = "#2a2622"; g.fillRect(-46, -56, 92, 100); g.fillStyle = "#241E17"; g.filter = "blur(2px)"; g.beginPath(); g.ellipse(0, -14, 22, 26, 0, 0, TAU); g.fill(); g.fillRect(-30, 14, 60, 30); g.filter = "none"; g.restore(); for (let j = 0; j < 1; j++) { g.fillStyle = COL.red; g.beginPath(); g.arc(w * 0.68, h * 0.74, 22, 0, TAU); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 3; g.stroke(); g.strokeStyle = "rgba(255,220,200,0.5)"; g.beginPath(); g.arc(w * 0.68, h * 0.74, 13, 0, TAU); g.stroke(); } }],
  ["ACH_CLEAR_EYES", "traveler", "dawn", (g, w, h) => { glow(g, w * 0.5, h * 0.5, 100, "#ffffff", 0.35); ic(g, "eye", w * 0.5, h * 0.5, 150, "#f1ebde"); }],
  ["ACH_TWO_LEFT", "traveler", "dusk", (g, w, h) => { glow(g, w * 0.5, h * 0.6, 100, "#f2b45a", 0.35); ic(g, "twoPeople", w * 0.5, h * 0.55, 140, "#cfc3aa"); }],
  ["ACH_LOST", "traveler", "paper", (g, w, h) => { ic(g, "fadedPhoto", w * 0.5, h * 0.5, 150, "#e9e2d2"); UI.waterStain(g, w, h, 9, 2); }],
  ["ACH_BORROWED_FACE", "ghost", "ghost", (g, w, h) => { ic(g, "mirrorFace", w * 0.5, h * 0.5, 150, "#b8a98a", "#0e0c0a", 2); }],
  ["ACH_PERFECT_COPY", "ghost", "ghost", (g, w, h) => { ic(g, "mask", w * 0.5, h * 0.42, 120, "#d8cdb4", "#0e0c0a"); for (let j = 0; j < 3; j++) { g.strokeStyle = UI.rgba(COL.cream, 0.45); g.lineWidth = 3; g.setLineDash([5, 4]); g.beginPath(); g.arc(w * (0.34 + j * 0.16), h * 0.8, 15, 0, TAU); g.stroke(); g.setLineDash([]); } }],
  ["ACH_THIRD_VOTE", "ghost", "ghost", (g, w, h) => { ic(g, "three", w * 0.5, h * 0.5, 160, "#8f8573", "#0e0c0a", 2); }],
  ["ACH_EQUAL", "ghost", "ghost", (g, w, h) => { ic(g, "equal", w * 0.5, h * 0.5, 150, "#9C3B32", "#d8cdb4", 2.4); }],
  ["ACH_UNSEEN", "ghost", "ghost", (g, w, h) => { ic(g, "hide", w * 0.5, h * 0.5, 150, "#5a5048", "#d8cdb4", 2); }],
  ["ACH_FAKE", "ghost", "ghost", (g, w, h) => { ic(g, "mask", w * 0.5, h * 0.52, 140, "#b8a98a", "#0e0c0a"); ic(g, "star", w * 0.74, h * 0.26, 50, COL.gold, "#0e0c0a"); }],
  ["ACH_HTET", "character", "gold", (g, w, h) => { glow(g, w * 0.5, h * 0.5, 120, "#fff1c8", 0.7); ic(g, "flash", w * 0.5, h * 0.5, 140, "#f2d38a"); }],
  ["ACH_MAY_THU", "character", "gold", (g, w, h) => { ic(g, "hands", w * 0.5, h * 0.52, 150, "#d9b8a0"); }],
  ["ACH_ZAW", "character", "gold", (g, w, h) => { glow(g, w * 0.66, h * 0.5, 110, "#f6e2b0", 0.5); ic(g, "headlights", w * 0.5, h * 0.5, 150, "#3a3a3a", COL.cream, 2); }],
  ["ACH_SU_LAE", "character", "gold", (g, w, h) => { glow(g, w * 0.4, h * 0.4, 80, "#f2d38a", 0.5); ic(g, "bulb", w * 0.4, h * 0.42, 110, "#f2d38a"); ic(g, "wrench", w * 0.66, h * 0.66, 90, "#b9b9b4"); }],
  ["ACH_DAW_KHIN_MYA", "character", "gold", (g, w, h) => { ic(g, "scroll", w * 0.5, h * 0.5, 150, "#e9dfc8"); }],
  ["ACH_KAUNG", "character", "gold", (g, w, h) => { ic(g, "feet", w * 0.5, h * 0.52, 150, "#e9e4d6"); }],
  ["ACH_STORY_HTET", "story", "story", (g, w, h) => { ic(g, "tornPhoto", w * 0.5, h * 0.5, 150, "#8a7a62"); }],
  ["ACH_STORY_MAY_THU", "story", "story", (g, w, h) => { ic(g, "letter", w * 0.5, h * 0.5, 150, "#efe6d2"); }],
  ["ACH_STORY_ZAW", "story", "story", (g, w, h) => { ic(g, "road", w * 0.5, h * 0.5, 150, "#8b7a60"); }],
  ["ACH_STORY_SU_LAE", "story", "story", (g, w, h) => { ic(g, "tower", w * 0.5, h * 0.5, 150, "#9a8a72"); }],
  ["ACH_STORY_DAW_KHIN_MYA", "story", "story", (g, w, h) => { ic(g, "ribbon", w * 0.5, h * 0.5, 150, "#9C3B32"); }],
  ["ACH_STORY_KAUNG", "story", "story", (g, w, h) => { ic(g, "phone", w * 0.5, h * 0.5, 140, "#3a3a3a", COL.line, 2); }],
  ["ACH_LAST_FESTIVAL", "story", "story", (g, w, h) => { glow(g, w * 0.5, h * 0.5, 100, "#f2a45a", 0.45); ic(g, "paperLantern", w * 0.5, h * 0.5, 150, "#d98f6a"); }],
  ["ACH_DONT_FORGET", "story", "story", (g, w, h) => { ic(g, "tree", w * 0.5, h * 0.5, 150, "#6f8b46"); ic(g, "pin", w * 0.72, h * 0.3, 54, COL.red); }],
  ["ACH_TEN_NIGHTS", "long", "night", (g, w, h) => { ic(g, "tenNights", w * 0.5, h * 0.5, 150, "#e9e2c8"); }],
  ["ACH_FIFTY_NIGHTS", "long", "night", (g, w, h) => { glow(g, w * 0.5, h * 0.5, 110, COL.gold, 0.35); ic(g, "tenNights", w * 0.5, h * 0.5, 150, COL.gold); }],
  ["ACH_REGULAR", "long", "wood", (g, w, h) => { ic(g, "teaCup", w * 0.5, h * 0.52, 150, "#e9dfc8"); }],
];
UI.ACH_LIST = LIST;
const SCALES = [["", 1], ["_128", 0.5], ["_64", 0.25]];
const print = (g, grp, bg, fn, locked) => { const S = 256; UI.photoFrame(g, S, S, "normal", (gg, ix, iy, iw, ih) => { gg.save(); gg.beginPath(); gg.rect(ix, iy, iw, ih); gg.clip(); gg.translate(ix, iy); BG[bg](gg, iw, ih); fn(gg, iw, ih); if (locked) { UI.fadeRegion(gg, iw, ih, 0.9); gg.fillStyle = "rgba(60,50,40,0.25)"; gg.fillRect(0, 0, iw, ih); } gg.restore(); }, 14, BORDER[grp]);
  if (grp === "ghost") { g.strokeStyle = "rgba(201,162,75,0.35)"; g.lineWidth = 1.5; g.strokeRect(4.5, 4.5, S - 15, S - 15); }
  if (locked) { g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(150,135,110,0.35)"; g.fillRect(0, 0, S, S); g.restore(); UI.waterStain(g, S, S, grp.length + bg.length, 3); g.save(); g.globalAlpha = 0.8; UI.badge(g, S - 40, S - 46, 24, "disabled"); UI.icon(g, "lock", S - 56, S - 62, 32, "#8f8573", COL.line, 2); g.restore(); } };
for (const [id, grp, bg, fn] of LIST) { const nm = id.toLowerCase(); add(nm, 256, 256, (g) => print(g, grp, bg, fn, false), { scales: SCALES }); add(`${nm}_locked`, 256, 256, (g) => print(g, grp, bg, fn, true), { scales: SCALES }); }
// hidden: face-down print (back of the photo)
add("ach_hidden", 256, 256, (g) => { const S = 256; g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(6, 8, S - 8, S - 8); g.fillStyle = "#e2d6bd"; g.fillRect(2, 2, S - 6, S - 6); UI.paper(g, 2, 2, S - 6, S - 6, "#e2d6bd", 17, { edgeA: 0.18, blot: 0.06 }); UI.waterStain(g, S, S, 3, 3);
  g.strokeStyle = "rgba(90,70,50,0.35)"; g.lineWidth = 2; g.beginPath(); g.moveTo(30, 50); g.lineTo(200, 50); g.moveTo(30, 74); g.lineTo(150, 74); g.stroke(); g.strokeStyle = UI.rgba(COL.red, 0.35); g.lineWidth = 3; g.beginPath(); g.arc(170, 170, 40, 0, TAU); g.stroke(); g.lineWidth = 1.5; g.beginPath(); g.arc(170, 170, 32, 0, TAU); g.stroke(); UI.icon(g, "eye", 150, 150, 40, "rgba(156,59,50,0.15)", UI.rgba(COL.red, 0.4), 2);
  for (const [x, y] of [[2, 2], [S - 4, 2], [2, S - 4], [S - 4, S - 4]]) { g.fillStyle = "rgba(255,255,240,0.5)"; g.fillRect(x - (x > 10 ? 18 : 0), y - (y > 10 ? 18 : 0), 18, 18); } }, { scales: SCALES });
// unlock card (9-slice) + glow + 6-frame shine; album grid cell
add("ach_unlock_card", 400, 96, (g) => { UI.panel(g, 400, 96, "dark", 97); g.fillStyle = UI.rgba(COL.dark, 0.5); UI.rr(g, 12, 12, 72, 72, 4); g.fill(); g.strokeStyle = UI.rgba(COL.gold, 0.6); g.lineWidth = 1.4; g.stroke(); });
add("ach_unlock_glow", 440, 136, (g) => { g.save(); g.filter = "blur(10px)"; UI.rr(g, 22, 22, 396, 92, 16); g.fillStyle = UI.rgba(COL.gold, 0.55); g.fill(); g.restore(); });
add("ach_unlock_shine", 400, 96, (g, i) => { const x = -120 + i * 110; g.save(); UI.rr(g, 0, 0, 398, 94, 6); g.clip(); const gr = g.createLinearGradient(x, 0, x + 80, 96); gr.addColorStop(0, "rgba(255,240,200,0)"); gr.addColorStop(0.5, "rgba(255,240,200,0.35)"); gr.addColorStop(1, "rgba(255,240,200,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(x, 96); g.lineTo(x + 40, 0); g.lineTo(x + 90, 0); g.lineTo(x + 50, 96); g.closePath(); g.fill(); g.restore(); }, { frames: 6 });
for (const s of ["normal", "hover", "selected"]) add(`ach_grid_cell_${s}`, 160, 184, (g) => { if (s !== "normal") UI.glow(g, 80, 80, 90, COL.gold, s === "selected" ? 0.35 : 0.2); UI.rr(g, 4, 4, 152, 176, 6); g.fillStyle = "rgba(20,16,12,0.45)"; g.fill(); g.strokeStyle = s === "normal" ? UI.rgba(COL.cream, 0.18) : COL.gold; g.lineWidth = s === "selected" ? 3 : s === "hover" ? 2 : 1; g.stroke(); UI.corners(g, 14, 14, 132, 132, 14, s === "normal" ? "#3a322b" : COL.gold, 0.9); g.fillStyle = UI.rgba(COL.cream, 0.08); UI.rr(g, 14, 154, 132, 14, 3); g.fill(); });
// preview: all 37 at 96 px + locked/hidden examples + card
add("achievements_preview", 1280, 720, (g) => { UI.drawAlbumBg(g, 1280, 720, 33); LIST.forEach(([id], j) => { const x = 40 + (j % 11) * 110, y = 30 + Math.floor(j / 11) * 112; g.save(); g.translate(x, y); g.scale(100 / 256, 100 / 256); dr(g, id.toLowerCase(), 0, 0); g.restore(); });
  [["ach_dawn_locked", 0], ["ach_unseen_locked", 1], ["ach_hidden", 2]].forEach(([n, j]) => { g.save(); g.translate(380 + j * 110, 530); g.scale(100 / 256, 100 / 256); dr(g, n, 0, 0); g.restore(); });
  dr(g, "ach_grid_cell_normal", 40, 500); dr(g, "ach_grid_cell_selected", 200, 500); for (const [x, n] of [[40, "ach_lantern"], [200, "ach_first_night"]]) { g.save(); g.translate(x + 15, 515); g.scale(130 / 256, 130 / 256); dr(g, n, 0, 0); g.restore(); }
  dr(g, "ach_unlock_glow", 800, 540); dr(g, "ach_unlock_card", 820, 560); g.save(); g.translate(832, 572); g.scale(72 / 256, 72 / 256); dr(g, "ach_dawn", 0, 0); g.restore(); dr(g, "ach_unlock_shine", 820, 560, 3); UI.bars(g, 920, 586, 260, 2, UI.rgba(COL.cream, 0.45)); }, { scales: [["", 1]] });
})();
