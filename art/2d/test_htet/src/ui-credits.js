"use strict";
// Credits UI (no text). Needs ui-lib, ui-vote, tiles, ui-hud, ui-scenes, ui-menu (loading scenes), ui-extra, kyat-common + chars.
(() => {
const { COL } = UI, P = (window.PIECES = []), add = UI.adder(P, ""), W = 1280, H = 720, SC = UI.screenSC, TAU = Math.PI * 2;
const dr = (g, n, x, y, f) => UI.drawPiece(P, g, n, x, y, f);
const mk = (w, h) => { const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h); return c; };
// 1 vertically tileable album background: paper + stains, made seamless by blending with a half-height roll
const albumTile = (g) => { const m = Math.abs(g.getTransform().a) || 1, w = W * m, h = H * m, A = mk(w, h), a = A.getContext("2d"); a.scale(m, m); UI.paper(a, 0, 0, W, H, "#2a231d", 13, { stain: 6, grain: 1.8, edge: false, blot: 0.08 });
  for (let i = 0; i < 5; i++) { const cx = UI.h2(i, 3, 3) * W, cy = UI.h2(i, 4, 3) * H, r = 60 + UI.h2(i, 5, 3) * 120; a.strokeStyle = "rgba(150,110,60,0.10)"; a.lineWidth = 2; a.beginPath(); a.ellipse(cx, cy, r, r * 0.75, UI.h2(i, 6, 3), 0, TAU); a.stroke(); }
  const B = mk(w, h), b = B.getContext("2d"); b.drawImage(A, 0, -h / 2); b.drawImage(A, 0, h / 2);
  const M = mk(w, h), mm = M.getContext("2d"); mm.drawImage(B, 0, 0); mm.globalCompositeOperation = "destination-in"; const gr = mm.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(0.3, "rgba(0,0,0,0)"); gr.addColorStop(0.7, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,1)"); mm.fillStyle = gr; mm.fillRect(0, 0, w, h);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(A, 0, 0); g.drawImage(M, 0, 0); g.restore();
  const side = g.createLinearGradient(0, 0, W, 0); side.addColorStop(0, "rgba(0,0,0,0.35)"); side.addColorStop(0.12, "rgba(0,0,0,0)"); side.addColorStop(0.88, "rgba(0,0,0,0)"); side.addColorStop(1, "rgba(0,0,0,0.35)"); g.fillStyle = side; g.fillRect(0, 0, W, H); };
add("credits_album_bg_tile", W, H, albumTile, { scales: SC });
add("text_column_backing", 560, 720, (g) => { g.fillStyle = "rgba(20,16,12,0.55)"; g.fillRect(0, 0, 560, 720); g.fillStyle = UI.rgba(COL.gold, 0.35); g.fillRect(6, 0, 1.5, 720); g.fillRect(552, 0, 1.5, 720); g.fillStyle = UI.rgba(COL.gold, 0.15); g.fillRect(12, 0, 1, 720); g.fillRect(547, 0, 1, 720); });
// 2 memory photos (320x240 prints, no baked rotation; rotate in the engine by -6..6 degrees)
const ground = (g, w, h, col, y = 0.7) => { g.fillStyle = col; g.fillRect(0, h * y, w, h * (1 - y)); };
const prop = (g, name, x, y, s) => { const p = window.TILES.props.find((q) => q.name === name); g.save(); g.translate(x, y); g.scale(s, s); p.draw(g, 0, 1, 1); g.restore(); };
const MEM = {
  1: (g, w, h) => UI.loadingScene("van_road")(g, w, h), 2: (g, w, h) => UI.loadingScene("tea_shop_night")(g, w, h), 3: (g, w, h) => UI.loadingScene("well_night")(g, w, h), 4: (g, w, h) => UI.loadingScene("old_festival_photo")(g, w, h), 5: (g, w, h) => UI.loadingScene("river_dusk")(g, w, h),
  6: (g, w, h) => { UI.sky(g, w, h, "dusk", 0.75); UI.farTrees(g, w, h, "dusk", 0.72); ground(g, w, h, "#4a4436"); UI.glow(g, w * 0.5, h * 0.55, w * 0.4, "#f2b45a", 0.25); UI.charAt(g, "may_thu", w * 0.28, h * 0.97, 0.9, { dir: "right" }); UI.charAt(g, "daw_khin_mya", w * 0.5, h * 0.97, 0.9); UI.charAt(g, "su_lae", w * 0.72, h * 0.97, 0.9, { dir: "left", frame: 2 }); },
  7: (g, w, h) => { UI.sky(g, w, h, "dusk", 0.7); prop(g, "banyan_trunk", w * 0.25, h * 0.08, 0.5); prop(g, "banyan_canopy", w * 0.08, -h * 0.4, 0.6); ground(g, w, h, "#3d4030", 0.66); UI.charAt(g, "htet", w * 0.38, h * 0.97, 0.9, { dir: "right" }); UI.charAt(g, "kaung", w * 0.64, h * 0.97, 0.9, { dir: "left", frame: 3 }); },
  8: (g, w, h) => { UI.sky(g, w, h, "dusk", 0.7); ground(g, w, h, "#5a4a38", 0.68); UI.van(g, w * 0.05, h * 0.3, 0.55); UI.charAt(g, "zaw", w * 0.76, h * 0.97, 0.9, { dir: "left" }); },
  9: (g, w, h) => { UI.sky(g, w, h, "dawn", 0.55); UI.river(g, w, h, "dawn", 0.55); prop(g, "boat_small", w * 0.22, h * 0.58, 0.65); prop(g, "reeds_2", w * 0.02, h * 0.62, 1.1); prop(g, "reeds_3", w * 0.82, h * 0.6, 1.1); },
  10: (g, w, h) => { g.fillStyle = "#14121a"; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) UI.glow(g, w * (0.16 + i * 0.235), h * 0.6, 70, "#f2a45a", 0.35); prop(g, "paper_lanterns_faded", 0, h * 0.18, 1.25); prop(g, "bunting_faded_1", 0, -4, 1.25); } };
for (let n = 1; n <= 10; n++) add(`memory_photo_${n}`, 320, 240, (g) => { UI.photoPrint(g, 0, 0, 320, 240, 0, (gg, iw, ih) => { MEM[n](gg, iw, ih); UI.oldPrint(gg, iw, ih, 0.12); }, 0.25); });
// 3 dividers + header plate
add("credits_divider", 480, 24, (g) => { const gr = g.createLinearGradient(0, 0, 480, 0); gr.addColorStop(0, UI.rgba(COL.gold, 0)); gr.addColorStop(0.2, UI.rgba(COL.gold, 0.7)); gr.addColorStop(0.8, UI.rgba(COL.gold, 0.7)); gr.addColorStop(1, UI.rgba(COL.gold, 0)); g.fillStyle = gr; g.fillRect(0, 11, 480, 1.5); g.save(); g.translate(240, 12); g.rotate(Math.PI / 4); g.fillStyle = COL.dark; g.fillRect(-7, -7, 14, 14); g.strokeStyle = COL.gold; g.lineWidth = 1.5; g.strokeRect(-7, -7, 14, 14); g.fillStyle = COL.gold; g.fillRect(-2.5, -2.5, 5, 5); g.restore(); for (const x of [200, 280]) { g.fillStyle = COL.gold; g.beginPath(); g.arc(x, 12, 2, 0, TAU); g.fill(); } });
add("credits_header_plate", 480, 72, (g) => UI.ribbon(g, 480, 72, "#2a241e", true));
// 4 final group photo: the six at dawn by the river
const group = (g, w, h) => { const s = w / 1280; g.save(); g.scale(s, s); const Wd = 1280, Hd = 720; UI.sky(g, Wd, Hd, "dawn", 0.6); UI.farTrees(g, Wd, Hd, "dawn", 0.58); UI.river(g, Wd, Hd, "dawn", 0.56); UI.fog(g, Wd, Hd, 11, 0.14, 0.55, 0.7);
  const gr = g.createLinearGradient(0, Hd * 0.66, 0, Hd); gr.addColorStop(0, "#6a6450"); gr.addColorStop(1, "#4a4436"); g.fillStyle = gr; g.beginPath(); g.moveTo(0, Hd * 0.84); g.quadraticCurveTo(Wd * 0.5, Hd * 0.76, Wd, Hd * 0.84); g.lineTo(Wd, Hd); g.lineTo(0, Hd); g.closePath(); g.fill();
  prop(g, "reeds_1", 30, Hd * 0.55, 1.6); prop(g, "reeds_3", 1140, Hd * 0.56, 1.6); UI.glow(g, Wd * 0.7, Hd * 0.5, 420, "#f6d9a8", 0.18);
  const order = [["daw_khin_mya", 0, 0], ["may_thu", 1, 1], ["htet", 2, 2], ["kaung", 3, 4], ["su_lae", 4, 3], ["zaw", 5, 5]];
  for (const [id, j, fr] of order) { const x = 260 + j * 152, y = 690 - (j % 2) * 8; g.save(); g.fillStyle = "rgba(30,24,18,0.25)"; g.beginPath(); g.ellipse(x, y, 46, 10, 0, 0, TAU); g.fill(); g.restore(); UI.charAt(g, id, x, y, 2.05, { frame: fr, dir: "down" }); }
  g.restore(); };
add("credits_group_photo", W, H, (g) => group(g, W, H), { scales: SC });
add("credits_group_photo_faded", W, H, (g) => { group(g, W, H); UI.fadeRegion(g, W, H, 0.55); UI.waterStain(g, W, H, 4, 5); UI.vignette(g, W, H, "#3a2e22", 0.6, 0.3); }, { scales: SC });
add("credits_group_photo_framed", W, H, (g) => { UI.drawAlbumBg(g, W, H, 21); UI.photoPrint(g, 150, 70, 980, 580, -0.025, (gg, iw, ih) => { group(gg, iw, ih * 1.0); UI.oldPrint(gg, iw, ih, 0.15); }, 0.15); }, { scales: SC });
// 5 skip + hold ring, thanks plate
for (const s of UI.STATES) add(`btn_skip_${s}`, 200, 48, (g) => UI.iconButton(g, 200, 48, "muted", s, "skip", COL.cream));
add("skip_hold_ring_track", 56, 56, (g) => UI.ring(g, 28, 28, 22, 5, 0, COL.gold, UI.rgba(COL.cream, 0.25)));
add("skip_hold_ring_fill", 56, 56, (g) => UI.ring(g, 28, 28, 22, 5, 1, COL.gold, "rgba(0,0,0,0)"));
add("thanks_plate", 640, 160, (g) => { UI.panel(g, 640, 160, "album", 95); UI.corners(g, 10, 10, 618, 138, 20, COL.ink, 0.8); for (const x of [40, 600]) { UI.icon(g, "paperLantern", x - 16, 64, 32, "#d98f6a", COL.line, 2); } });
// 6 role icons (48)
for (const [nm, ic, c] of [["camera", "camera", "#cfc3aa"], ["note", "notebook", "#e9dfc8"], ["speech", "speech", COL.cream], ["pencil", "pencil", COL.gold], ["gear", "gear", "#b9b9b4"], ["magnifier", "magnifier", "#bcd3c8"]]) add(`role_icon_${nm}`, 48, 48, (g) => UI.icon(g, ic, 0, 0, 48, c, COL.line, 2.2));
// mockup
add("credits_mockup", W, H, (g) => { dr(g, "credits_album_bg_tile", 0, 0); dr(g, "text_column_backing", 360, 0); dr(g, "credits_header_plate", 400, 40); dr(g, "credits_divider", 400, 140);
  for (let j = 0; j < 3; j++) { const y = 180 + j * 150; dr(g, ["role_icon_camera", "role_icon_pencil", "role_icon_speech"][j], 416, y); UI.bars(g, 480, y + 8, 300, 2, UI.rgba(COL.cream, 0.45)); UI.bars(g, 480, y + 48, 220, 2, UI.rgba(COL.cream, 0.3)); dr(g, "credits_divider", 400, y + 110); }
  for (const [n, x, y, r] of [[6, 40, 80, -0.06], [2, 50, 400, 0.05], [7, 950, 120, 0.05], [9, 940, 420, -0.04]]) { g.save(); g.translate(x + 160, y + 120); g.rotate(r); dr(g, `memory_photo_${n}`, -160, -120); g.restore(); }
  dr(g, "btn_skip_normal", 1050, 656); dr(g, "skip_hold_ring_track", 990, 652); g.save(); g.beginPath(); g.moveTo(1018, 680); g.arc(1018, 680, 30, -Math.PI / 2, -Math.PI / 2 + TAU * 0.6); g.closePath(); g.clip(); dr(g, "skip_hold_ring_fill", 990, 652); g.restore(); UI.bars(g, 1100, 676, 80, 1, UI.rgba(COL.ink, 0.5)); }, { scales: [["", 1]] });
})();
