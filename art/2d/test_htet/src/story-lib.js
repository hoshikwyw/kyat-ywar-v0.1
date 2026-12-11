"use strict";
// Story image helpers (no text is ever drawn). Needs ui-lib, ui-vote, tiles, ui-hud, ui-scenes, ui-extra, ui-menu, kyat-common + chars + portraits.
// All scenes are drawn in 1280x720 units; the exporter renders them at 1.5x (1920x1080 master) and 1x (1280 copy).
(() => {
const ST = (window.ST = {}), { COL } = UI, W = 1280, H = 720, TAU = Math.PI * 2, LINE = "#2b211a";
window.STORY = [];
ST.W = W; ST.H = H; ST.LINE = LINE;
const h2 = UI.h2;
ST.M = (g) => Math.abs(g.getTransform().a) || 1;
ST.mk = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
// offscreen layer at device resolution; fn draws in 1280x720 units
ST.off = (g, fn, w = W, h = H) => { const m = ST.M(g), c = ST.mk(w * m, h * m), x = c.getContext("2d"); x.scale(m, m); fn(x); return c; };
ST.blit = (g, c, o = {}) => { g.save(); if (o.filter) g.filter = o.filter; if (o.alpha != null) g.globalAlpha = o.alpha; if (o.comp) g.globalCompositeOperation = o.comp; g.drawImage(c, o.x || 0, o.y || 0, o.w || W, o.h || H); g.restore(); };
ST.blur = (g, px, fn, o = {}) => ST.blit(g, ST.off(g, fn), Object.assign({ filter: `blur(${px * ST.M(g)}px)` }, o));
// shapes
ST.path = (d) => (typeof d === "string" ? new Path2D(d) : d);
ST.sh = (g, d, fill, lw = 2, stroke = LINE) => { const p = ST.path(d); g.save(); if (fill) { g.fillStyle = fill; g.fill(p); } if (lw) { g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(p); } g.restore(); };
ST.R = (x, y, w, h, r = 0) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
ST.E = (x, y, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, TAU); return p; };
ST.lin = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(Array.isArray(c) ? c[0] : i / (stops.length - 1), Array.isArray(c) ? c[1] : c)); return gr; };
ST.vfill = (g, x, y, w, h, stops) => { g.fillStyle = ST.lin(g, 0, y, 0, y + h, stops); g.fillRect(x, y, w, h); };
ST.hi = (g, d, a = 0.14, bb) => { const p = ST.path(d); g.save(); g.clip(p); const [x0, y0, x1, y1] = bb || [0, 0, W, H]; g.fillStyle = ST.lin(g, x0, y0, x1, y1, [`rgba(255,246,228,${a})`, "rgba(255,246,228,0)", `rgba(30,20,12,${a * 0.8})`]); g.fillRect(x0, y0, x1 - x0, y1 - y0); g.restore(); };
ST.line = (g, d, col, w, a = 1) => { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.stroke(ST.path(d)); g.restore(); };
ST.glow = (g, x, y, r, col, a) => UI.glow(g, x, y, r, col, a);
ST.light = (g, x, y, r, col, a) => { g.save(); g.globalCompositeOperation = "lighter"; UI.glow(g, x, y, r, col, a); g.restore(); };
ST.put = (g, name, x, y, s = 1, o = {}) => { const p = window.TILES.props.find((q) => q.name === name); if (!p) throw new Error("no prop " + name); g.save(); g.translate(x, y); if (o.flip) { g.translate(p.w * s, 0); g.scale(-1, 1); } g.scale(s, s); if (o.alpha != null) g.globalAlpha = o.alpha; p.draw(g, 0, 1, 1); g.restore(); };
ST.propSize = (name) => { const p = window.TILES.props.find((q) => q.name === name); return [p.w, p.h]; };
// characters: full sprite (feet at x,y) or portrait bust (centre x, top y, height h)
ST.fig = (g, id, x, y, s, o = {}) => UI.charAt(g, id, x, y, s, o);
// portrait bust like KY.portrait, but any variant (day/night), view (down/left/right/up) and derived characters
const pcache = {};
ST.portrait = (id, Wd, Hd, o = {}) => { const v = o.variant || "day", dir = o.dir || "down", key = [id, Wd, Hd, v, dir].join("|"); if (pcache[key]) return pcache[key];
  if (v === "day" && dir === "down" && ["htet", "may_thu", "zaw", "su_lae", "daw_khin_mya", "kaung"].includes(id)) return (pcache[key] = KY.portrait(id, Wd, Hd, false));
  const cfg = KY.cfg(id, v), ctx = KY.makeCtx(cfg, dir, "idle", 0, 6); ctx.R.blink = false; const items = KY.build(ctx).filter((it) => it.z >= 33);
  const sc = (Wd / 512) * 8.4, fig = ST.mk(Wd, Hd), g = fig.getContext("2d"); const T = () => g.setTransform(sc, 0, 0, sc, Wd / 2 - 50 * sc, Hd * 0.43 - (ctx.M.headCY + ctx.headDrop) * sc);
  KY.setLW(0.3); KY.DETAIL = true; for (const it of items) { g.save(); T(); it.fn(g); g.restore(); } KY.setLW(1.1); KY.DETAIL = false;
  g.save(); g.globalCompositeOperation = "source-atop"; let gr = g.createRadialGradient(Wd * 0.36, Hd * 0.3, 0, Wd * 0.36, Hd * 0.3, Wd * 0.75); gr.addColorStop(0, "rgba(255,236,205,0.12)"); gr.addColorStop(1, "rgba(255,236,205,0)"); g.fillStyle = gr; g.fillRect(0, 0, Wd, Hd);
  gr = g.createLinearGradient(Wd * 0.2, Hd * 0.2, Wd * 0.9, Hd); gr.addColorStop(0, "rgba(40,24,14,0)"); gr.addColorStop(1, "rgba(40,24,14,0.34)"); g.fillStyle = gr; g.fillRect(0, 0, Wd, Hd); g.fillStyle = "rgba(196,168,122,0.06)"; g.fillRect(0, 0, Wd, Hd);
  for (let n = 0; n < (Wd * Hd) / 30; n++) { const a = h2(n, 3, Wd); g.fillStyle = a < 0.5 ? "rgba(255,245,225," + 0.09 * h2(n, 4, 7) + ")" : "rgba(20,12,8," + 0.09 * h2(n, 5, 7) + ")"; g.fillRect(h2(n, 1, Hd) * Wd, h2(n, 2, Hd) * Hd, 1.4, 1.4); } g.restore();
  const out = ST.mk(Wd, Hd); out.getContext("2d").drawImage(KY.outline(fig, (Wd / 512) * 2.2), 0, 0); return (pcache[key] = out); };
// reading glasses drawn on a front bust (same cx/top/hh as ST.bust)
ST.glasses = (g, cx, top, hh) => { const y = top + hh * 0.47, dx = hh * 0.053, r = hh * 0.034; g.save(); g.strokeStyle = "#3a2e28"; g.lineWidth = Math.max(1.2, hh * 0.006); for (const s of [-1, 1]) { g.fillStyle = "rgba(220,235,240,0.18)"; g.beginPath(); g.ellipse(cx + s * dx, y, r, r * 0.82, 0, 0, TAU); g.fill(); g.stroke(); } g.beginPath(); g.moveTo(cx - dx + r, y - r * 0.2); g.quadraticCurveTo(cx, y - r * 0.6, cx + dx - r, y - r * 0.2); g.stroke(); g.restore(); };
ST.bust = (g, id, cx, top, hh, o = {}) => { const m = ST.M(g), Hp = Math.round(hh * m), Wp = Math.round(Hp * 0.8), left = o.dir === "left", pc = ST.portrait(id, Wp, Hp, Object.assign({}, o, left ? { dir: "right" } : {})); g.save(); if (o.alpha != null) g.globalAlpha = o.alpha; if (o.filter) g.filter = o.filter;
  if (!!o.flip !== left) { g.translate(cx, 0); g.scale(-1, 1); g.translate(-cx, 0); } g.drawImage(pc, cx - hh * 0.4, top, hh * 0.8, hh); g.restore(); };
// derived characters (same face, hair, colours) for past/young versions
ST.derive = (baseId, newId, repl, over) => { if (KY.chars[newId]) return; let src = KY.chars[baseId].toString(); for (const [a, b] of repl) src = src.split(a).join(b); const fn = eval("(" + src + ")"); KY.chars[newId] = (v) => Object.assign(fn(v), over || {}); };
// generic undesigned person: always from behind or in profile with no facial features; h = full height in px, feet at (x,y)
ST.person = (g, x, y, h, o = {}) => { const u = h / 100, lw = Math.max(1.2, u * 1.3), sk = o.skin || "#a8785a", shirt = o.shirt || "#d9cfb6", lon = o.longyi || "#5a6a7a", hair = o.hair || "#1f1a17";
  g.save(); if (o.alpha != null) g.globalAlpha = o.alpha; if (o.filter) g.filter = o.filter; const side = o.side || 0; // 0 back, 1 profile right, -1 profile left
  g.translate(x, y); if (side < 0) g.scale(-1, 1);
  const arm = (x0, y0, x1, y1, x2, y2) => { ST.line(g, `M${x0 * u} ${y0 * u} Q${x1 * u} ${y1 * u} ${x2 * u} ${y2 * u}`, LINE, 7.6 * u); ST.line(g, `M${x0 * u} ${y0 * u} Q${x1 * u} ${y1 * u} ${x2 * u} ${y2 * u}`, shirt, 5.2 * u); g.fillStyle = sk; g.beginPath(); g.arc(x2 * u, y2 * u, 2.8 * u, 0, TAU); g.fill(); g.strokeStyle = LINE; g.lineWidth = lw * 0.7; g.stroke(); };
  const pose = o.pose || "stand", A = { stand: [[-10, -76, -13, -60, -12, -46], [10, -76, 13, -60, 12, -46]], wave: [[-10, -76, -13, -60, -12, -46], [10, -76, 18, -88, 17, -104]], reach: [[-10, -76, -16, -92, -12, -106], [10, -76, 16, -92, 12, -106]],
    sweep: [[-10, -76, -2, -60, 10, -54], [10, -76, 16, -62, 18, -50]], carry: [[-10, -76, -16, -84, -8, -96], [10, -76, 13, -60, 12, -46]], open: [[-10, -76, -26, -78, -36, -84], [10, -76, 26, -78, 36, -84]], point: [[-10, -76, -13, -60, -12, -46], [10, -76, 24, -76, 36, -76]] }[pose];
  if (o.behindArms !== false) arm(...A[0]);
  ST.sh(g, `M${-11 * u} ${-52 * u} L${11 * u} ${-52 * u} L${10 * u} ${-2 * u} L${-10 * u} ${-2 * u} Z`, lon, lw); // longyi / trousers
  if (o.longyiStripe) { g.save(); g.clip(ST.path(`M${-11 * u} ${-52 * u} L${11 * u} ${-52 * u} L${10 * u} ${-2 * u} L${-10 * u} ${-2 * u} Z`)); for (let yy = -48; yy < 0; yy += 7) ST.line(g, `M${-12 * u} ${yy * u} L${12 * u} ${yy * u}`, o.longyiStripe, 1.4 * u); g.restore(); }
  ST.sh(g, ST.R(-12 * u, -80 * u, 24 * u, 31 * u, 7 * u), shirt, lw); // torso
  ST.sh(g, ST.R(-3 * u, -84 * u, 6 * u, 6 * u, 2 * u), sk, lw * 0.8); // neck
  const hy = -92 * u; ST.sh(g, ST.E(0, hy, 7.6 * u, 8.6 * u), side || o.front ? sk : hair, lw); // head
  if (o.front && !side) ST.sh(g, "M" + -7.8 * u + " " + (hy + 1 * u) + " Q" + -8 * u + " " + (hy - 10 * u) + " 0 " + (hy - 9.4 * u) + " Q" + 8 * u + " " + (hy - 10 * u) + " " + 7.8 * u + " " + (hy + 1 * u) + " Q" + 4 * u + " " + (hy - 5 * u) + " 0 " + (hy - 5 * u) + " Q" + -4 * u + " " + (hy - 5 * u) + " " + -7.8 * u + " " + (hy + 1 * u) + " Z", hair, lw * 0.8);
  if (side) { ST.sh(g, `M${-7.6 * u} ${hy + 2 * u} Q${-8 * u} ${hy - 9.5 * u} ${1 * u} ${hy - 8.8 * u} Q${6.4 * u} ${hy - 7 * u} ${5 * u} ${hy - 2 * u} Q${0} ${hy - 4 * u} ${-2 * u} ${hy + 6 * u} Q${-6 * u} ${hy + 7 * u} ${-7.6 * u} ${hy + 2 * u} Z`, hair, lw * 0.8); }
  if (o.bun) ST.sh(g, ST.E(side ? -5 * u : 0, hy - 3 * u + (side ? 2 * u : 0), 4.2 * u, 3.6 * u), hair, lw * 0.8);
  if (o.ribbon) { ST.sh(g, `M${-6 * u} ${hy - 6 * u} L${-1 * u} ${hy - 3 * u} L${-6 * u} ${hy} Z M${4 * u} ${hy - 6 * u} L${-1 * u} ${hy - 3 * u} L${4 * u} ${hy} Z`, o.ribbon, lw * 0.6); }
  if (o.pot) ST.sh(g, ST.E(-8 * u, -104 * u, 7 * u, 5.5 * u), o.pot, lw);
  if (o.broom) { ST.line(g, `M${8 * u} ${-62 * u} L${30 * u} ${-4 * u}`, "#7a5a3a", 2.4 * u); ST.sh(g, `M${26 * u} ${-8 * u} L${38 * u} ${-2 * u} L${30 * u} ${2 * u} Z`, "#b9a067", lw * 0.6); }
  if (o.basket) ST.sh(g, ST.R(4 * u, -60 * u, 18 * u, 12 * u, 3 * u), o.basket, lw);
  arm(...A[1]); ST.sh(g, ST.E(-5 * u, -1 * u, 4 * u, 2 * u), "#2b1e18", lw * 0.6); ST.sh(g, ST.E(5 * u, -1 * u, 4 * u, 2 * u), "#2b1e18", lw * 0.6);
  g.restore(); };
// pale "festival era" figure, face a soft blur (for the replay / old prints)
ST.memFig = (g, x, y, h, seed, o = {}) => ST.person(g, x, y, h, Object.assign({ shirt: ["#e8dcc4", "#d9cdb3", "#e2d2c0", "#cfc3aa"][seed % 4], longyi: ["#8a6a5a", "#7a7a62", "#6a5a6a", "#8a7a5a"][seed % 4], longyiStripe: "rgba(240,230,210,0.35)", hair: "#3a3028", skin: "#b89878", side: seed % 3 === 0 ? 1 : seed % 3 === 1 ? -1 : 0, bun: seed % 2 === 0, filter: "blur(1.2px)" }, o));
// a hand + forearm (sleeve) reaching along an angle; x,y = fingertips
ST.hand = (g, x, y, ang, len, s, skin, sleeve, o = {}) => { g.save(); g.translate(x, y); g.rotate(ang); const u = s;
  const arm = `M${-len} ${-7.2 * u} Q${-len * 0.5} ${-7.4 * u} ${-14 * u} ${-5.2 * u} L${-14 * u} ${5.2 * u} Q${-len * 0.5} ${7.6 * u} ${-len} ${7.4 * u} Z`; ST.sh(g, arm, sleeve, 2); ST.hi(g, arm, 0.16, [-len, -8 * u, -14 * u, 8 * u]); if (o.band) { ST.sh(g, `M${-len * 0.55} ${-6.4 * u} L${-len * 0.45} ${-6.2 * u} L${-len * 0.45} ${6.2 * u} L${-len * 0.55} ${6.4 * u} Z`, o.band, 1.4); }
  ST.sh(g, `M${-16 * u} ${-6 * u} Q${-6 * u} ${-8 * u} ${0} ${-3 * u} Q${2 * u} ${0} ${0} ${3 * u} Q${-6 * u} ${7 * u} ${-16 * u} ${6 * u} Z`, skin, 2);
  if (o.watch) ST.sh(g, ST.R(-21 * u, -6.5 * u, 5 * u, 13 * u, 1.5 * u), "#1c1c1c", 1.4);
  ST.line(g, `M${-6 * u} ${-2 * u} L${-1 * u} ${-1 * u} M${-6 * u} ${1.4 * u} L${-1.5 * u} ${2 * u}`, "rgba(60,30,20,0.5)", 1); g.restore(); };
// props
ST.lantern = (g, x, y, s = 1, lit = true, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); if (o.rot) g.rotate(o.rot); if (lit) { ST.glow(g, 0, 14, 70, "#f2b45a", 0.45); }
  ST.line(g, "M0 -12 L0 -2", LINE, 2); ST.sh(g, "M-7 -2 L7 -2 L7 2 L-7 2 Z", "#3a3a3a", 1.6); ST.sh(g, "M-8 2 Q-11 14 -8 26 L8 26 Q11 14 8 2 Z", lit ? "#f6d58a" : "#5a5248", 1.8); if (lit) { ST.sh(g, "M0 8 Q4 14 0 20 Q-4 14 0 8 Z", "#fff1c8", 0); }
  ST.line(g, "M-8 9 L8 9 M-8 19 L8 19", "rgba(40,30,20,0.5)", 1.2); ST.sh(g, "M-9 26 L9 26 L9 30 L-9 30 Z", "#3a3a3a", 1.6); g.restore(); if (lit && o.big !== false) ST.light(g, x, y + 14 * s, 180 * s, "#f2a45a", 0.25); };
ST.cup = (g, x, y, s = 1, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); ST.sh(g, ST.E(0, 16, 18, 5), "#d9d2bf", 1.6); ST.sh(g, "M-14 -2 L14 -2 L11 14 Q0 19 -11 14 Z", "#ece6d8", 1.8); ST.sh(g, ST.E(0, -2, 14, 4), o.full ? "#b07a4a" : "#d9cbb4", 1.6);
  if (!o.full) ST.line(g, "M-9 -1 Q0 1 9 -1", "rgba(140,90,50,0.45)", 1.4); if (o.steam) for (let i = 0; i < 3; i++) ST.line(g, `M${-6 + i * 6} -8 Q${-10 + i * 6} -18 ${-5 + i * 6} -26 Q${0 + i * 6} -34 ${-4 + i * 6} -42`, "rgba(255,255,255,0.35)", 2); g.restore(); };
ST.stool = (g, x, y, s = 1, col = "#4a6f8a") => { g.save(); g.translate(x, y); g.scale(s, s); for (const dx of [-12, 12]) ST.sh(g, ST.R(dx - 2.5, -26, 5, 26, 1), UI.shade(col, -0.2), 1.4); ST.sh(g, ST.E(0, -28, 20, 7), col, 1.8); g.restore(); };
ST.phone = (g, x, y, w, h, rot, screen, o = {}) => { g.save(); g.translate(x, y); g.rotate(rot); ST.sh(g, ST.R(-w / 2, -h / 2, w, h, w * 0.12), "#1b1b1d", 2); g.save(); g.beginPath(); g.roundRect(-w / 2 + w * 0.07, -h / 2 + w * 0.09, w * 0.86, h - w * 0.18, w * 0.06); g.clip(); g.translate(-w / 2 + w * 0.07, -h / 2 + w * 0.09); screen(g, w * 0.86, h - w * 0.18); g.restore(); g.restore(); if (o.glow !== false) ST.light(g, x, y, Math.max(w, h) * 1.2, o.glowCol || "#bcd8ff", 0.16); };
ST.blurShapes = (g, w, h, seed, cols) => { g.fillStyle = cols[0]; g.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { g.fillStyle = cols[1 + (i % (cols.length - 1))]; g.globalAlpha = 0.6; g.beginPath(); g.roundRect(h2(i, seed, 1) * w * 0.7, h2(i, seed, 2) * h * 0.8, w * (0.15 + h2(i, seed, 3) * 0.3), h * 0.06 + h2(i, seed, 4) * h * 0.12, 3); g.fill(); } g.globalAlpha = 1; };
ST.meter = (g, x, y, s = 1, mode = "spike", rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ST.sh(g, ST.R(-13, -22, 26, 44, 5), "#2f3a36", 2); ST.sh(g, ST.R(-9, -17, 18, 16, 2), mode === "dead" ? "#141816" : "#1d4a32", 1.4);
  if (mode !== "dead") { ST.line(g, mode === "spike" ? "M-7 -5 L-3 -5 L-1 -14 L1 -3 L4 -6 L7 -6" : "M-7 -7 L7 -7", "#7FD1A0", 1.4); ST.light(g, 0, -9, 26, "#7FD1A0", 0.35); } ST.sh(g, ST.E(-5, 8, 3, 3), "#6b6b6b", 1); ST.sh(g, ST.E(5, 8, 3, 3), "#6b6b6b", 1); ST.sh(g, ST.R(-1.5, -32, 3, 10, 1), "#2f3a36", 1.4); g.restore(); };
ST.bundle = (g, x, y, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); ST.sh(g, "M-18 -6 Q-20 -16 -8 -17 Q4 -20 16 -14 Q22 -6 18 6 Q8 14 -6 13 Q-20 10 -18 -6 Z", "#c9b58f", 2); ST.line(g, "M-18 -2 Q0 4 19 -2 M2 -18 Q-2 0 3 13", "#7a5a3a", 1.6); ST.sh(g, "M-2 -10 L-8 -18 L0 -14 L6 -20 L4 -10 Z", "#c9b58f", 1.4); ST.hi(g, "M-18 -6 Q-20 -16 -8 -17 Q4 -20 16 -14 Q22 -6 18 6 Q8 14 -6 13 Q-20 10 -18 -6 Z", 0.18, [-20, -20, 20, 14]); g.restore(); };
ST.torch = (g, x, y, s = 1, rot = 0, beam = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); if (beam) { g.save(); g.globalCompositeOperation = "lighter"; const gr = g.createLinearGradient(0, 0, beam, 0); gr.addColorStop(0, "rgba(255,240,190,0.45)"); gr.addColorStop(1, "rgba(255,240,190,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(14, -5); g.lineTo(beam, -beam * 0.22); g.lineTo(beam, beam * 0.22); g.lineTo(14, 5); g.closePath(); g.fill(); g.restore(); }
  ST.sh(g, ST.R(-22, -5, 32, 10, 3), "#1c1c1c", 1.6); ST.sh(g, ST.R(-8, -5.2, 5, 10.4, 1), "#e0b52a", 1); ST.sh(g, ST.R(9, -7, 6, 14, 2), "#2a2a2a", 1.6); g.restore(); };
// Htet's vintage 35mm camera (front view), centre x,y
ST.camera = (g, x, y, s = 1, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ST.line(g, "M-60 -16 Q-90 -10 -110 10 M60 -16 Q90 -10 110 10", "#7A4E2D", 6); ST.sh(g, ST.R(-60, -26, 120, 52, 8), "#1F1F22", 2.4); ST.sh(g, ST.R(-60, -26, 120, 14, 6), "#B9B9B4", 2); ST.sh(g, ST.R(-56, -4, 112, 26, 4), "#2a2622", 1.4);
  for (let i = 0; i < 9; i++) ST.line(g, "M" + (-54 + i * 13) + " -2 L" + (-54 + i * 13) + " 20", "rgba(120,100,80,0.25)", 1); ST.sh(g, ST.E(0, 6, 26, 26), "#3a3a40", 2.4); ST.sh(g, ST.E(0, 6, 17, 17), "#1a1a1e", 1.6); ST.light(g, -6, 0, 10, "#cfe0ff", 0.35);
  ST.sh(g, ST.R(30, -36, 18, 12, 3), "#B9B9B4", 1.6); ST.sh(g, ST.R(-46, -34, 14, 10, 3), "#B9B9B4", 1.6); g.restore(); };
// generic seated person in profile (no face), facing right (side 1) or left (-1); feet at x,y; h = standing height
ST.seated = (g, x, y, h, o = {}) => { const u = h / 100, lw = Math.max(1.2, u * 1.3), sk = o.skin || "#a8785a", shirt = o.shirt || "#d9cfb6", lon = o.longyi || "#5a6a7a", hair = o.hair || "#1f1a17", b = (o.bow || 0) * u; g.save(); if (o.alpha != null) g.globalAlpha = o.alpha; if (o.filter) g.filter = o.filter; g.translate(x, y); if ((o.side || 1) < 0) g.scale(-1, 1);
  const P = (pts) => "M" + pts.map(([a, c]) => a * u + " " + c * u).join(" L") + " Z";
  ST.sh(g, P([[-22, -30], [4, -30], [6, -20], [-22, -18]]), lon, lw); ST.sh(g, P([[-2, -28], [8, -28], [8, 0], [-2, 0]]), lon, lw);
  ST.sh(g, ST.R(-30 * u, -64 * u, 18 * u, 36 * u, 6 * u), shirt, lw); const hy = -74 * u, hx = -19 * u + b; ST.sh(g, ST.E(hx, hy, 7.4 * u, 8.4 * u), sk, lw);
  ST.sh(g, "M" + (hx - 7.6 * u) + " " + (hy + 2 * u) + " Q" + (hx - 8 * u) + " " + (hy - 9.5 * u) + " " + (hx + 1 * u) + " " + (hy - 8.8 * u) + " Q" + (hx + 6.4 * u) + " " + (hy - 7 * u) + " " + (hx + 5 * u) + " " + (hy - 2 * u) + " Q" + hx + " " + (hy - 4 * u) + " " + (hx - 2 * u) + " " + (hy + 6 * u) + " Q" + (hx - 6 * u) + " " + (hy + 7 * u) + " " + (hx - 7.6 * u) + " " + (hy + 2 * u) + " Z", hair, lw * 0.8);
  if (o.bun) ST.sh(g, ST.E(hx - 6 * u, hy - 2 * u, 4 * u, 3.4 * u), hair, lw * 0.8);
  const arm = "M" + -22 * u + " " + -56 * u + " Q" + -12 * u + " " + -40 * u + " " + -2 * u + " " + -34 * u; ST.line(g, arm, LINE, 7.4 * u); ST.line(g, arm, shirt, 5 * u); g.fillStyle = sk; g.beginPath(); g.arc(-1 * u, -34 * u, 2.8 * u, 0, TAU); g.fill(); g.strokeStyle = LINE; g.lineWidth = lw * 0.7; g.stroke();
  ST.sh(g, ST.E(5 * u, -1 * u, 6 * u, 2.4 * u), "#2b1e18", lw * 0.6); g.restore(); };
// buildings and scenery
ST.pole = (g, x, yb, hh, s = 1, col = "#4a3a2c") => { ST.sh(g, ST.R(x - 5 * s, yb - hh, 10 * s, hh, 2), col, 2); ST.sh(g, ST.R(x - 26 * s, yb - hh + 20 * s, 52 * s, 6 * s, 2), col, 1.6);
  for (const [dx, dir] of [[-20, -1], [20, 1]]) { ST.sh(g, `M${x + dx * s} ${yb - hh + 18 * s} L${x + dx * s + dir * 30 * s} ${yb - hh - 2 * s} L${x + dx * s + dir * 34 * s} ${yb - hh + 22 * s} Z`, "#8a8a80", 1.8); ST.sh(g, ST.E(x + dx * s + dir * 32 * s, yb - hh + 10 * s, 5 * s, 12 * s, dir * -0.5), "#3a3a36", 1.4); } };
ST.ground = (g, y0, cols = ["#6a5a44", "#4a3d2f"]) => ST.vfill(g, 0, y0, W, H - y0, cols);
ST.footprints = (g, pts, s = 1, col = "rgba(40,30,20,0.4)") => { for (const [x, y, a] of pts) { g.save(); g.translate(x, y); g.rotate(a || 0); g.scale(s, s * 0.5); g.fillStyle = col; for (const dx of [-5, 5]) { g.beginPath(); g.ellipse(dx, 0, 3.4, 7, 0, 0, TAU); g.fill(); } g.restore(); } };
ST.rain = (g, n = 300, a = 0.18, seed = 3, x0 = 0, w = W) => { g.save(); g.strokeStyle = `rgba(200,210,215,${a})`; g.lineWidth = 1.2; for (let i = 0; i < n; i++) { const x = x0 + h2(i, seed, 1) * w * 1.1, y = h2(i, seed, 2) * H, l = 10 + h2(i, seed, 3) * 22; g.beginPath(); g.moveTo(x, y); g.lineTo(x - l * 0.2, y + l); g.stroke(); } g.restore(); };
ST.risingDrops = (g, x, y, w, h, n = 10, seed = 2) => { for (let i = 0; i < n; i++) { const xx = x + h2(i, seed, 1) * w, yy = y + h2(i, seed, 2) * h; ST.line(g, `M${xx} ${yy} L${xx} ${yy + 10}`, "rgba(220,230,235,0.25)", 1.2); g.fillStyle = "rgba(230,240,245,0.75)"; g.beginPath(); g.ellipse(xx, yy, 2.2, 3, 0, 0, TAU); g.fill(); } };
ST.stars = (g, n, ymax, a = 0.6, seed = 1) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(240,235,220,${a * (0.3 + h2(i, seed, 1) * 0.7)})`; g.fillRect(h2(i, seed, 2) * W, h2(i, seed, 3) * ymax, 1.5, 1.5); } };
ST.hills = (g, y, amp, col, seed = 1, x0 = 0, w = W) => { g.fillStyle = col; g.beginPath(); g.moveTo(x0, H); for (let x = x0; x <= x0 + w; x += 8) g.lineTo(x, y - amp * (0.5 + 0.5 * Math.sin(x * 0.006 + seed) * 0.7 + 0.3 * Math.sin(x * 0.017 + seed * 3))); g.lineTo(x0 + w, H); g.fill(); };
ST.treeLine = (g, y, col, seed = 1, scale = 1) => { g.fillStyle = col; for (let i = 0; i < 40; i++) { const x = h2(i, seed, 1) * W, r = (24 + h2(i, seed, 2) * 40) * scale; g.beginPath(); g.ellipse(x, y - r * 0.6, r, r * 1.1, 0, 0, TAU); g.fill(); } g.fillRect(0, y - 4, W, H - y + 4); };
ST.house = (g, x, yb, s = 1, o = {}) => { const [pw, ph] = ST.propSize("house_body"); ST.put(g, "house_body", x - pw * s / 2, yb - ph * s, s, o); if (o.roof !== false) ST.put(g, "house_roof", x - pw * s / 2, yb - ph * s, s, o); };
ST.oldBuilding = (g, x, yb, s = 1, o = {}) => { const [pw, ph] = ST.propSize("old_building_body"); ST.put(g, "old_building_body", x - pw * s / 2, yb - ph * s, s, o); ST.put(g, "old_building_roof", x - pw * s / 2, yb - ph * s, s, o);
  if (o.intact) { // as it was fifty years ago: no hole in the roof
    g.save(); g.translate(x - pw * s / 2, yb - ph * s); g.scale(s, s); const p = new Path2D("M288 48 L384 46 L386 116 L288 116 Z"); g.fillStyle = "#9a5a40"; g.fill(p); g.save(); g.clip(p); for (let y = 34; y < 168; y += 12) ST.line(g, `M0 ${y} L512 ${y}`, "rgba(60,30,20,0.4)", 1.2); for (let y = 34; y < 168; y += 12) for (let xx = ((y / 12) % 2) * 9; xx < 512; xx += 18) ST.line(g, `M${xx} ${y} L${xx} ${y + 12}`, "rgba(60,30,20,0.3)", 1); g.fillStyle = "rgba(200,190,160,0.18)"; g.fillRect(0, 30, 512, 140); g.restore(); g.restore(); }
  if (o.squared) { // night state: the arched ground-floor doorways read as squared
    g.save(); g.translate(x - pw * s / 2, yb - ph * s); g.scale(s, s); for (let j = 0; j < 3; j++) { const xx = 80 + j * 136; ST.sh(g, `M${xx} 560 L${xx} 410 L${xx + 96} 410 L${xx + 96} 560 Z`, "#1d1916", 2.4); } g.restore(); } };
ST.well = (g, x, yb, s = 1) => { const [pw, ph] = ST.propSize("well"); ST.put(g, "well", x - pw * s / 2, yb - ph * s, s); };
ST.teashop = (g, x, yb, s = 1, roof = true) => { const [pw, ph] = ST.propSize("teashop_body"); ST.put(g, "teashop_body", x - pw * s / 2, yb - ph * s, s); if (roof) ST.put(g, "teashop_roof", x - pw * s / 2, yb - ph * s, s); };
ST.signboard = (g, x, yb, s = 1, o = {}) => { g.save(); g.translate(x, yb); g.scale(s, s); ST.sh(g, ST.R(-8, -200, 16, 200, 3), "#6b4a30", 2.4); ST.hi(g, ST.R(-8, -200, 16, 200, 3), 0.15, [-8, -200, 8, 0]);
  g.save(); g.rotate(o.tilt ?? -0.06); ST.sh(g, ST.R(-10, -190, 150, 70, 4), "#9a8468", 2.4); g.save(); g.clip(ST.R(-10, -190, 150, 70, 4)); for (let i = 0; i < 6; i++) ST.line(g, `M-10 ${-184 + i * 12} L140 ${-182 + i * 12}`, "rgba(60,40,24,0.25)", 1.6); g.restore(); ST.hi(g, ST.R(-10, -190, 150, 70, 4), 0.16, [-10, -190, 140, -120]); g.restore(); g.restore(); };
ST.jetty = (g, x, y, w, s = 1, col = "#6e5038") => { for (let i = 0; i < 6; i++) ST.sh(g, ST.R(x + i * w / 6, y, w / 6 - 3, 14 * s, 2), i % 2 ? UI.shade(col, 0.06) : col, 1.6); for (const px of [x + 6, x + w - 12]) ST.sh(g, ST.R(px, y + 10 * s, 7 * s, 60 * s, 2), UI.shade(col, -0.2), 1.6); };
// ---------- photo finishes ----------
ST.grain = (g, amt = 0.06, seed = 7, dens = 60) => { const n = Math.floor((W * H) / dens); for (let i = 0; i < n; i++) { const a = h2(i, seed, 1); g.fillStyle = a < 0.5 ? `rgba(20,14,8,${amt * h2(i, seed, 4)})` : `rgba(255,248,232,${amt * h2(i, seed, 5)})`; g.fillRect(h2(i, seed, 2) * W, h2(i, seed, 3) * H, 1.2, 1.2); } };
ST.vign = (g, col = "#000000", a = 0.45, inner = 0.45) => UI.vignette(g, W, H, col, a, inner);
ST.calm = (g, a = 0.5) => { g.fillStyle = ST.lin(g, 0, H * 0.74, 0, H, ["rgba(10,8,6,0)", `rgba(10,8,6,${a * 0.75})`, `rgba(10,8,6,${a})`]); g.fillRect(0, H * 0.74, W, H * 0.26); };
// irregular tide-mark stains creeping in from the edges (for old prints)
ST.stains = (g, seed = 5, n = 4, w = W, h = H) => { g.save(); for (let i = 0; i < n; i++) { const side = Math.floor(h2(i, seed, 1) * 4), t = h2(i, seed, 2), r = (0.14 + h2(i, seed, 3) * 0.16) * Math.min(w, h) * 1.6;
    const cx = side === 0 ? -r * 0.3 : side === 1 ? w + r * 0.3 : t * w, cy = side === 2 ? -r * 0.3 : side === 3 ? h + r * 0.3 : t * h, p = new Path2D();
    for (let k = 0; k <= 48; k++) { const a = (k / 48) * TAU, rr = r * (1 + 0.12 * Math.sin(a * 3 + i) + 0.07 * Math.sin(a * 7 + seed) + 0.04 * (h2(k, i, seed) - 0.5)); k ? p.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : p.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
    g.fillStyle = "rgba(130,96,52,0.12)"; g.fill(p); g.strokeStyle = "rgba(105,72,36,0.28)"; g.lineWidth = 3; g.stroke(p); g.save(); g.translate(cx, cy); g.scale(0.86, 0.86); g.translate(-cx, -cy); g.strokeStyle = "rgba(105,72,36,0.12)"; g.lineWidth = 2; g.stroke(p); g.restore(); } g.restore(); };
ST.fin = {
  modern: (g, o = {}) => { if (o.warm) { g.save(); g.globalCompositeOperation = "soft-light"; g.fillStyle = `rgba(255,190,120,${o.warm})`; g.fillRect(0, 0, W, H); g.restore(); } if (o.cool) { g.save(); g.globalCompositeOperation = "soft-light"; g.fillStyle = `rgba(90,130,200,${o.cool})`; g.fillRect(0, 0, W, H); g.restore(); } ST.vign(g, "#000000", o.vig ?? 0.35, 0.5); ST.calm(g, o.calm ?? 0.5); ST.grain(g, o.grain ?? 0.07, o.seed || 7); },
  old: (g, o = {}) => { UI.fadeRegion(g, W, H, o.amt ?? 0.85); g.save(); g.fillStyle = `rgba(214,196,160,${o.haze ?? 0.22})`; g.fillRect(0, 0, W, H); g.restore(); ST.stains(g, o.seed || 5, o.stains ?? 4);
    for (let i = 0; i < 14; i++) { const x = h2(i, 9, o.seed || 5) * W; ST.line(g, `M${x} 0 L${x + (h2(i, 3, 4) - 0.5) * 20} ${H}`, `rgba(250,240,220,${0.05 + h2(i, 2, 3) * 0.08})`, 1); } UI.vignette(g, W, H, "#4a3826", 0.55, 0.35); ST.calm(g, 0.42); ST.grain(g, 0.09, (o.seed || 5) + 3); },
  phone: (g, o = {}) => { ST.vign(g, "#000000", 0.3, 0.55); ST.calm(g, o.calm ?? 0.5); ST.grain(g, 0.12, o.seed || 11, 40); g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = "rgba(40,60,80,0.05)"; g.fillRect(0, 0, W, H); g.restore(); },
  viewfinder: (g, o = {}) => { g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(200,190,170,1)"; g.fillRect(0, 0, W, H); g.restore(); const gr = g.createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, W * 0.58); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.75, "rgba(0,0,0,0.55)"); gr.addColorStop(1, "rgba(0,0,0,0.95)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(240,235,220,0.35)"; g.lineWidth = 1.4; g.strokeRect(W * 0.16, H * 0.14, W * 0.68, H * 0.6); g.beginPath(); g.arc(W / 2, H / 2, 58, 0, TAU); g.stroke(); g.beginPath(); g.arc(W / 2, H / 2, 24, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(W / 2 - 24, H / 2); g.lineTo(W / 2 + 24, H / 2); g.stroke(); ST.calm(g, 0.35); ST.grain(g, 0.1, o.seed || 13, 45); },
};
// register a story image
ST.add = (id, dir, draw) => window.STORY.push({ id, dir, draw });
})();
