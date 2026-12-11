"use strict";
// Vote screen UI pieces (no text). Needs ui-lib.js (+ kyat-common, chars, portraits.js for the mockup).
(() => {
const { COL } = UI, P = (window.PIECES = []);
const add = (name, w, h, draw, o = {}) => P.push(Object.assign({ name, w, h, draw: (g, i, n, k) => draw(g, i, n, k) }, o));
const STATES = ["normal", "hover", "pressed", "disabled"];
UI.screenScales = [["_1280", 1], ["_1920", 1.5]];
// 1 background
UI.drawAlbumBg = (g, w, h, seed = 9) => { UI.paper(g, 0, 0, w, h, "#241f1a", seed, { stain: 4, grain: 1.8, edgeA: 0.45, blot: 0.07 }); g.strokeStyle = UI.rgba(COL.gold, 0.12); g.lineWidth = 1; g.strokeRect(24.5, 24.5, w - 49, h - 49); };
add("vote_bg", 1280, 720, (g) => UI.drawAlbumBg(g, 1280, 720), { scales: UI.screenScales });
add("vote_bg_tile", 256, 256, (g) => UI.paper(g, 0, 0, 256, 256, "#241f1a", 4, { grain: 1.8, edge: false, blot: 0.04 }));
// 2 portrait frames (176x216, transparent photo window 160x196 at 8,8)
for (const s of ["normal", "hover", "you", "disabled"]) add(`portrait_frame_${s}`, 176, 216, (g) => UI.photoFrame(g, 176, 216, s, null, 8));
// 3 name plate (9-slice 12/12/12/12)
add("name_plate", 160, 36, (g) => { UI.rr(g, 1, 1, 158, 33, 4); g.fillStyle = "#e6dac0"; g.fill(); g.save(); g.clip(); UI.paper(g, 0, 0, 160, 36, "#e6dac0", 5, { edgeA: 0.14 }); g.restore(); g.strokeStyle = COL.ink; g.lineWidth = 1.4; UI.rr(g, 1, 1, 158, 33, 4); g.stroke(); g.strokeStyle = UI.rgba(COL.ink, 0.3); g.strokeRect(5.5, 5.5, 149, 24); });
// 4 status icons 32x32
const stat = { alive: ["person", "#cfc3aa"], speaking: ["speech", COL.cream], typing: ["typing", COL.cream], voted: ["envelope", "#d9cdb3"], lost: ["fadedPhoto", COL.cream], banished: ["tornPhoto", COL.red], disconnected: ["unplug", "#8f8573"] };
for (const [nm, [ic, c]] of Object.entries(stat)) add(`status_${nm}`, 32, 32, (g) => UI.icon(g, ic, 0, 0, 32, c, COL.line));
// 5 vote markers
add("vote_token", 28, 28, (g) => { g.fillStyle = "rgba(0,0,0,0.4)"; g.beginPath(); g.arc(15, 16, 11, 0, 7); g.fill(); g.fillStyle = COL.red; g.beginPath(); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283, r = i % 2 ? 10.5 : 12; g.lineTo(14 + Math.cos(a) * r, 14 + Math.sin(a) * r); } g.closePath(); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.2; g.stroke(); g.strokeStyle = "rgba(255,220,200,0.35)"; g.beginPath(); g.arc(14, 14, 6, 0, 7); g.stroke(); UI.glow(g, 11, 10, 5, "#ffffff", 0.25); });
add("vote_token_skip", 28, 28, (g) => { g.fillStyle = "rgba(0,0,0,0.4)"; g.beginPath(); g.arc(15, 16, 11, 0, 7); g.fill(); g.fillStyle = "#8f8573"; g.beginPath(); g.arc(14, 14, 11, 0, 7); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.2; g.stroke(); g.strokeStyle = "rgba(240,230,210,0.5)"; g.beginPath(); g.moveTo(9, 14); g.lineTo(19, 14); g.stroke(); });
add("skip_pile_tray", 176, 56, (g) => UI.panel(g, 176, 56, "inset", 12));
// 6 buttons
for (const s of STATES) {
  add(`btn_vote_${s}`, 192, 56, (g) => UI.button(g, 192, 56, "main", s));
  add(`btn_skip_${s}`, 160, 48, (g) => UI.button(g, 160, 48, "muted", s));
  add(`btn_confirm_${s}`, 112, 40, (g) => UI.button(g, 112, 40, "gold", s));
  add(`btn_cancel_${s}`, 112, 40, (g) => UI.button(g, 112, 40, "muted", s));
}
// 7 timer: pocket watch face + separate sweep hand (pivot = centre) + ring track/fill
UI.drawWatch = (g, S) => { const c = S / 2, r = S * 0.42; g.fillStyle = "rgba(0,0,0,0.4)"; g.beginPath(); g.arc(c + 2, c + 3, r + 5, 0, 7); g.fill(); g.fillStyle = "#b39a5e"; g.beginPath(); g.arc(c, c, r + 5, 0, 7); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.5; g.stroke(); g.fillStyle = "#8a7340"; g.fillRect(c - 5, c - r - 13, 10, 9); g.strokeRect(c - 5, c - r - 13, 10, 9); g.beginPath(); g.arc(c, c - r - 15, 5, 0, 7); g.stroke();
  g.save(); g.beginPath(); g.arc(c, c, r, 0, 7); g.clip(); UI.paper(g, c - r, c - r, 2 * r, 2 * r, "#e9dfc8", 3, { edgeA: 0.25, stain: 1 }); g.restore(); g.beginPath(); g.arc(c, c, r, 0, 7); g.strokeStyle = COL.ink; g.stroke();
  for (let i = 0; i < 60; i++) { const a = (i / 60) * 6.283, l = i % 5 ? r * 0.06 : r * 0.14; g.strokeStyle = i % 15 ? COL.ink : COL.red; g.lineWidth = i % 5 ? 0.8 : 1.8; g.beginPath(); g.moveTo(c + Math.cos(a) * (r - 3), c + Math.sin(a) * (r - 3)); g.lineTo(c + Math.cos(a) * (r - 3 - l), c + Math.sin(a) * (r - 3 - l)); g.stroke(); } };
UI.drawHand = (g, S) => { const c = S / 2, r = S * 0.42; g.save(); g.translate(c, c); g.fillStyle = COL.dark; g.strokeStyle = COL.line; g.beginPath(); g.moveTo(-1.6, 6); g.lineTo(0, -(r - 6)); g.lineTo(1.6, 6); g.closePath(); g.fill(); g.fillStyle = COL.red; g.beginPath(); g.arc(0, 0, 3.2, 0, 7); g.fill(); g.stroke(); g.restore(); };
add("timer_watch_face", 112, 112, (g) => UI.drawWatch(g, 112));
add("timer_watch_hand", 112, 112, (g) => UI.drawHand(g, 112));
add("timer_ring_track", 112, 112, (g) => UI.ring(g, 56, 56, 46, 7, 0, COL.gold, UI.rgba(COL.cream, 0.18)));
add("timer_ring_fill", 112, 112, (g) => UI.ring(g, 56, 56, 46, 7, 1, COL.gold, "rgba(0,0,0,0)"));
// 8 role cards + stamp
UI.drawRoleCard = (g, w, h, ghost) => { g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(5, 6, w - 6, h - 6); UI.rr(g, 1, 1, w - 6, h - 6, 8); g.save(); g.clip(); UI.paper(g, 0, 0, w, h, ghost ? "#26201b" : COL.cream, ghost ? 41 : 42, { stain: 2, grain: ghost ? 1.8 : 1, edgeA: ghost ? 0.4 : 0.2 }); g.restore(); UI.rr(g, 1, 1, w - 6, h - 6, 8); g.strokeStyle = ghost ? UI.rgba(COL.gold, 0.5) : COL.ink; g.lineWidth = 1.6; g.stroke(); UI.rr(g, 9, 9, w - 22, h - 22, 4); g.strokeStyle = ghost ? UI.rgba(COL.gold, 0.25) : UI.rgba(COL.ink, 0.4); g.lineWidth = 1; g.stroke();
  const cx = (w - 4) / 2, cy = h * 0.4, s = w * 0.42;
  if (!ghost) { UI.glow(g, cx, cy, s * 0.9, "#f2c46a", 0.35); UI.icon(g, "lantern", cx - s / 2, cy - s / 2, s, COL.ink, COL.line, 1.6); }
  else { g.save(); g.filter = "blur(1.5px)"; UI.icon(g, "ghostFigure", cx - s / 2, cy - s / 2, s, "#8c7a5b", "#3a3226", 1.6); g.restore(); g.save(); g.globalAlpha = 0.35; g.filter = "blur(4px)"; UI.icon(g, "ghostFigure", cx - s / 2 + 6, cy - s / 2 + 4, s, "#8c7a5b", "#3a3226", 1.6); g.restore(); }
  g.fillStyle = ghost ? UI.rgba(COL.gold, 0.18) : UI.rgba(COL.ink, 0.15); for (const y of [h * 0.72, h * 0.8]) g.fillRect(w * 0.2, y, w * 0.56, 5); };
add("role_card_traveler", 192, 272, (g) => UI.drawRoleCard(g, 192, 272, false));
add("role_card_ghost", 192, 272, (g) => UI.drawRoleCard(g, 192, 272, true));
UI.drawStamp = (g, w, h) => { g.save(); g.translate(w / 2, h / 2); g.rotate(-0.12); g.strokeStyle = UI.rgba(COL.red, 0.85); g.lineWidth = 4; UI.rr(g, -w / 2 + 8, -h / 2 + 10, w - 16, h - 20, 6); g.stroke(); g.lineWidth = 1.6; UI.rr(g, -w / 2 + 14, -h / 2 + 16, w - 28, h - 32, 3); g.stroke(); g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(0,0,0,${0.5 * UI.h2(i, 3, 3)})`; g.fillRect(-w / 2 + UI.h2(i, 1, 3) * w, -h / 2 + UI.h2(i, 2, 3) * h, 2, 2); } g.restore(); };
add("stamp_banished", 176, 88, (g) => UI.drawStamp(g, 176, 88));
// 9 chat
add("chat_panel", 320, 400, (g) => UI.panel(g, 320, 400, "dark", 21));
add("chat_panel_lost", 320, 400, (g) => { UI.panel(g, 320, 400, "muted", 22); g.fillStyle = "rgba(60,64,70,0.25)"; UI.rr(g, 0, 0, 318, 398, 6); g.fill(); });
UI.drawBubble = (g, w, h, mine) => { const tx = mine ? w - 18 : 18; g.fillStyle = "rgba(0,0,0,0.35)"; UI.rr(g, 2, 3, w - 2, h - 10, 8); g.fill(); g.beginPath(); g.roundRect(0, 0, w - 2, h - 12, 8); g.moveTo(tx - 6, h - 13); g.lineTo(tx + (mine ? 6 : -6) * 0.2, h - 1); g.lineTo(tx + 8, h - 13); g.closePath(); g.fillStyle = mine ? "#e3cf9a" : "#e6dac0"; g.fill(); g.strokeStyle = COL.ink; g.lineWidth = 1.3; g.stroke(); };
add("chat_bubble", 200, 64, (g) => UI.drawBubble(g, 200, 64, false));
add("chat_bubble_mine", 200, 64, (g) => UI.drawBubble(g, 200, 64, true));
add("chat_bubble_lost", 200, 64, (g) => { g.globalAlpha = 0.7; UI.drawBubble(g, 200, 64, false); g.globalAlpha = 1; g.fillStyle = "rgba(80,84,90,0.35)"; UI.rr(g, 0, 0, 198, 52, 8); g.fill(); });
add("chat_input", 300, 40, (g) => { UI.rr(g, 1, 1, 298, 37, 4); g.fillStyle = "#151210"; g.fill(); g.strokeStyle = UI.rgba(COL.gold, 0.5); g.lineWidth = 1.4; g.stroke(); g.fillStyle = UI.rgba(COL.cream, 0.06); g.fillRect(4, 4, 292, 8); });
for (const s of STATES) add(`btn_quickchat_${s}`, 120, 32, (g) => UI.button(g, 120, 32, "small", s));
// 10 result banners
add("banner_travelers_win", 480, 96, (g) => UI.ribbon(g, 480, 96, "#e8d9b0"));
add("banner_ghost_wins", 480, 96, (g) => UI.ribbon(g, 480, 96, "#6d2f2a", true));
add("banner_failed_vote", 480, 96, (g) => UI.ribbon(g, 480, 96, "#9a907e"));
// 11 round pips
add("round_pip_empty", 20, 20, (g) => { g.strokeStyle = UI.rgba(COL.cream, 0.8); g.lineWidth = 1.6; g.beginPath(); g.arc(10, 10, 7, 0, 7); g.stroke(); });
add("round_pip_used", 20, 20, (g) => { g.fillStyle = COL.red; g.beginPath(); g.arc(10, 10, 7.5, 0, 7); g.fill(); g.strokeStyle = COL.line; g.lineWidth = 1.2; g.stroke(); g.fillStyle = "rgba(255,220,200,0.3)"; g.beginPath(); g.arc(8, 8, 2.5, 0, 7); g.fill(); });
// mockup
UI.bars = (g, x, y, w, n = 1, col = UI.rgba(COL.cream, 0.35), hh = 8, gap = 14) => { for (let i = 0; i < n; i++) { UI.bar(g, x, y + i * gap, w * (i === n - 1 && n > 1 ? 0.6 : 1), hh, col); } };
const draw = (g, name, x, y) => { const p = P.find((q) => q.name === name); g.save(); g.translate(x, y); p.draw(g, 0, p.frames || 1, 1); g.restore(); };
UI.drawVoteMock = (g) => {
  UI.drawAlbumBg(g, 1280, 720);
  const ids = ["htet", "may_thu", "zaw", "su_lae", "daw_khin_mya", "kaung"];
  ids.forEach((id, j) => { const x = 40 + (j % 3) * 196, y = 70 + Math.floor(j / 3) * 300, st = j === 1 ? "hover" : j === 4 ? "you" : j === 5 ? "disabled" : "normal";
    draw(g, `portrait_frame_${st}`, x, y);
    if (window.KY && KY.portrait) { const pc = KY.portrait(id, 512, 640, true); g.save(); g.beginPath(); g.rect(x + 10, y + 10, 154, 189); g.clip(); g.drawImage(pc, x + 10, y + 8, 154, 193); if (st === "disabled") { g.fillStyle = "rgba(26,23,20,0.6)"; g.fillRect(x, y, 176, 216); } g.restore(); g.strokeStyle = UI.rgba(COL.ink, 0.5); g.lineWidth = 1; g.strokeRect(x + 10.5, y + 10.5, 153, 188); } draw(g, "name_plate", x + 8, y + 224); UI.bars(g, x + 30, y + 238, 100, 1, UI.rgba(COL.ink, 0.45));
    draw(g, j === 2 ? "status_voted" : j === 0 ? "status_speaking" : "status_alive", x + 140, y + 4);
    if (j === 2) { draw(g, "vote_token", x + 20, y + 170); draw(g, "vote_token", x + 44, y + 176); } if (j === 0) draw(g, "vote_token", x + 24, y + 172); });
  draw(g, "skip_pile_tray", 230, 636); draw(g, "vote_token_skip", 250, 650); UI.bars(g, 290, 660, 80, 1, UI.rgba(COL.ink, 0.5));
  draw(g, "timer_watch_face", 640, 40); g.save(); g.translate(696, 96); g.rotate(1.9); g.translate(-56, -56); draw(g, "timer_watch_hand", 0, 0); g.restore();
  for (let i = 0; i < 3; i++) draw(g, i === 0 ? "round_pip_used" : "round_pip_empty", 660 + i * 26, 160);
  draw(g, "btn_vote_normal", 640, 560); UI.bars(g, 690, 580, 90, 1, UI.rgba(COL.ink, 0.5)); draw(g, "btn_skip_normal", 656, 630); UI.bars(g, 700, 648, 70, 1, UI.rgba(COL.ink, 0.5));
  draw(g, "chat_panel", 920, 40); for (let i = 0; i < 4; i++) { const mine = i === 2; draw(g, mine ? "chat_bubble_mine" : "chat_bubble", mine ? 1020 : 940, 70 + i * 74); UI.bars(g, (mine ? 1034 : 954), 84 + i * 74, 160, 2, UI.rgba(COL.ink, 0.45)); }
  draw(g, "chat_input", 930, 380); for (let i = 0; i < 2; i++) { draw(g, "btn_quickchat_normal", 932 + i * 150, 428); UI.bars(g, 952 + i * 150, 440, 76, 1, UI.rgba(COL.ink, 0.45)); }
  g.save(); g.beginPath(); g.rect(920, 480, 320, 200); g.clip(); draw(g, "chat_panel_lost", 920, 480); g.restore(); draw(g, "chat_bubble_lost", 940, 500); UI.bars(g, 954, 514, 150, 2, UI.rgba(COL.ink, 0.35));
  UI.bars(g, 660, 200, 200, 3, UI.rgba(COL.cream, 0.25));
};
add("vote_screen_mockup", 1280, 720, (g) => UI.drawVoteMock(g), { scales: [["", 1]] });
})();
