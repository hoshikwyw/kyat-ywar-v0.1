"use strict";
// Kyat Ywar 2D character renderer for the local sprite kit (C:\Users\khain\Videos\sprite-kit).
// One parametric rig for every character: top-down 3/4 view, 4 directions drawn separately (no mirroring of
// sided details), body and prop layers, clean vector shapes with soft shading and a thin dark outline.
// Design units follow art/character_designs_v0.2.html (viewBox 0 0 100 215): x = 50 is the centre line and
// y = 208 is the sole. 1 unit = 0.697 px at 1x, i.e. 0.8 px per cm. Soles sit 12 px above the bottom of a
// 160x192 cell. Character files register KY.chars[id] = (variant) => cfg.
(() => {
const PI = Math.PI, TAU = 2 * PI;
const S = 0.697, LINE = "#1b1512";
let LW = 1.1;
const KY = (window.KY = window.KY || { chars: {} });

// ---------- colour + shapes ----------
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const tone = (h, k) => { if (!k) return h; const c = hx(h), t = k > 0 ? 255 : 0, a = Math.abs(k); return "#" + c.map((v) => Math.round(v + (t - v) * a).toString(16).padStart(2, "0")).join(""); };
const mixc = (h1, h2, k) => { const a = hx(h1), b = hx(h2); return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
const nf = (v) => String(Math.round(v * 100) / 100);
const D = (s, ...v) => s.reduce((a, x, i) => a + x + (i < v.length ? nf(v[i]) : ""), "");
function bbNums(d) { const n = (d.match(/-?\d*\.?\d+/g) || []).map(Number); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i + 1 < n.length; i += 2) { x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]); } return [x0, y0, x1, y1]; }
const PD = (d) => ({ p: new Path2D(d), bb: bbNums(d) });
const RR = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); return { p, bb: [x, y, x + w, y + h] }; };
const EL = (cx, cy, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, Math.max(0.05, rx), Math.max(0.05, ry), rot, 0, TAU); const r = rot ? Math.max(rx, ry) : 0; return { p, bb: rot ? [cx - r, cy - r, cx + r, cy + r] : [cx - rx, cy - ry, cx + rx, cy + ry] }; };
const CAP = (a, b, r1, r2 = r1) => { const ang = Math.atan2(b.y - a.y, b.x - a.x); const p = new Path2D(); p.arc(a.x, a.y, r1, ang + PI / 2, ang + PI * 1.5); p.arc(b.x, b.y, r2, ang - PI / 2, ang + PI / 2); p.closePath(); const r = Math.max(r1, r2); return { p, bb: [Math.min(a.x, b.x) - r, Math.min(a.y, b.y) - r, Math.max(a.x, b.x) + r, Math.max(a.y, b.y) + r] }; };
const P = (shape, c, o = {}) => Object.assign({}, shape, { c }, o);
const lerpP = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

let MIR = false; // light always comes from the top-left of the screen, also in mirrored local drawing
function shade(g, q) {
  g.fillStyle = q.fill || q.c; g.fill(q.p);
  if (q.flat) return;
  const [x0, y0, x1, y1] = q.bb, xa = MIR ? x1 : x0, xb = MIR ? x0 : x1;
  const gr = g.createLinearGradient(xa, y0, xb, y0 + (y1 - y0) * (q.vy ?? 0.3));
  const hi = q.hi ?? 0.15, lo = q.lo ?? 0.3;
  gr.addColorStop(0, `rgba(255,246,228,${hi})`); gr.addColorStop(0.4, "rgba(255,246,228,0)");
  gr.addColorStop(0.58, "rgba(24,14,30,0)"); gr.addColorStop(1, `rgba(24,14,30,${lo})`);
  g.fillStyle = gr; g.fill(q.p);
}
// stroke every part first, then fill: one outline around the union of the group
function group(g, parts) {
  parts = parts.filter(Boolean);
  g.save(); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = LINE; g.lineWidth = LW * 2;
  for (const q of parts) if (q.line !== false) { if (q.lw) { g.lineWidth = q.lw * 2; } g.stroke(q.p); g.lineWidth = LW * 2; }
  for (const q of parts) shade(g, q);
  g.restore();
}
function ln(g, d, col, w, alpha = 1, cap = "round") { g.save(); g.globalAlpha *= alpha; g.strokeStyle = col; g.lineWidth = w; g.lineCap = cap; g.lineJoin = "round"; g.stroke(typeof d === "string" ? new Path2D(d) : d); g.restore(); }
// a strap / cord: dark edge then colour
function strap(g, d, col, w) { ln(g, d, LINE, w + LW * 1.4); ln(g, d, col, w); }
function fillFlat(g, shape, col, alpha = 1) { g.save(); g.globalAlpha *= alpha; g.fillStyle = col; g.fill(shape.p); g.restore(); }
function clipTo(g, shape, fn) { g.save(); g.clip(shape.p); fn(); g.restore(); }
let PATCACHE = {};
function check(g, base) { // red-brown check pattern (Zaw's shirt), in local units
  const key = base; if (!PATCACHE[key]) { const c = document.createElement("canvas"); c.width = c.height = 48; const x = c.getContext("2d");
    x.fillStyle = base; x.fillRect(0, 0, 48, 48); x.fillStyle = tone(base, 0.16); x.fillRect(0, 0, 24, 48); x.fillStyle = tone(base, -0.25); x.globalAlpha = 0.55; x.fillRect(0, 0, 48, 24);
    x.globalAlpha = 0.5; x.fillStyle = tone(base, -0.4); x.fillRect(22, 0, 3, 48); x.fillRect(0, 22, 48, 3); PATCACHE[key] = c; }
  const p = g.createPattern(PATCACHE[key], "repeat"); p.setTransform(new DOMMatrix().scale(5 / 48)); return p;
}

// ---------- measures + rig ----------
function measures(cfg) {
  const Hu = (cfg.cm * 0.8) / S, f = Hu / 198, T = 208 - Hu, hs = f * (cfg.headK || 1.1);
  const hipY = T + 90 * f;
  return { Hu, f, T, hs, hipY, shY: T + 36 * f, armY: T + 42.5 * f, headCY: T + 16 * hs + (cfg.headY || 0) * f,
    shW: 20.5 * f * (cfg.shW || 1), legX: 6.3 * f * (cfg.hipW || 1), L: (208 - 6 * f - hipY) / 2,
    Lu: 29 * f * (cfg.armK || 1), Lf: 26 * f * (cfg.armK || 1) };
}
const ANIMS = { idle: [6, 6], walk: [8, 10], run: [8, 12], idle_float: [8, 6], move: [8, 10], catch_hold: [6, 10] };
KY.ANIMS = ANIMS;
function rig(cfg, M, anim, i, n) {
  const q = (i / n) * TAU, f = M.f, st = cfg.stride || 1, ghost = !!cfg.ghost;
  const PR = { walk: { A: 0.3 * st, B: 0.62, arm: 0.36 * Math.min(1, st + 0.15), elbow: 0.22, lean: 0.025 },
    run: { A: 0.55 * st, B: 1.7, arm: 0.8, elbow: 1.45, lean: 0.12 } }[anim] || { A: 0, B: 0, arm: 0, elbow: 0.16, lean: 0 };
  const idleLike = anim === "idle" || anim === "idle_float";
  const R = { q, anim, br: idleLike ? Math.sin(q) : 0, lean: (cfg.lean || 0) + PR.lean, legs: [], arms: [], dy: 0, blink: anim === "idle" && i === 3, sway: 0 };
  for (let s = 0; s < 2; s++) {
    const qs = s === 0 ? q + PI : q; let a = 0, b = 0.03, phi = 0;
    if (PR.A > 0 && !ghost) {
      const sw = Math.max(0, -Math.sin(qs)), stc = Math.max(0, Math.sin(qs));
      a = PR.A * Math.cos(qs) + (anim === "run" ? 0.05 : 0);
      b = PR.B * Math.pow(sw, 0.9) + (anim === "run" ? 0.35 : 0.1) * stc + 0.04;
      phi = (-0.22 * Math.cos(qs) + 0.12 * sw) * (anim === "run" ? 1.3 : 1);
    }
    const knee = { x: M.L * Math.sin(a), y: M.L * Math.cos(a) };
    const ankle = { x: knee.x + M.L * Math.sin(a - b), y: knee.y + M.L * Math.cos(a - b) };
    const c = Math.cos(phi), sn = Math.sin(phi);
    const sole = Math.max(...[[-9.5 * f, 6 * f], [15 * f, 6 * f]].map(([x, y]) => ankle.y + x * sn + y * c));
    R.legs.push({ a, b, phi, knee, ankle, sole, qs });
  }
  R.dy = 208 - (M.hipY + Math.max(R.legs[0].sole, R.legs[1].sole));
  if (ghost) {
    R.legs.forEach((l) => { l.ankle = { x: 0, y: 2 * M.L }; l.knee = { x: 0, y: M.L }; });
    R.dy = anim === "move" ? -3 - 1.6 * Math.sin(2 * q) : -2.5 - 2.2 * Math.sin(q);
    R.sway = anim === "move" ? 1 : Math.sin(q) * 0.5; R.lean = (cfg.lean || 0) + (anim === "move" ? 0.12 : anim === "catch_hold" ? 0.16 : 0.02 * Math.sin(q));
  }
  for (let s = 0; s < 2; s++) {
    const qs = s === 0 ? q + PI : q; let al = 0.05, be = PR.elbow + 0.02 * R.br;
    if (PR.arm > 0) { al = -PR.arm * Math.cos(qs) + (anim === "run" ? 0.1 : 0); be = PR.elbow + (anim === "walk" ? 0.3 * Math.max(0, al) : 0); }
    if (cfg.hold && cfg.hold[s]) { al = 0.1 + (PR.arm > 0 ? -0.07 * Math.cos(qs) : 0); be = 0.8; if (anim === "run") { al = 0.22 - 0.25 * Math.cos(qs); be = 1.3; } }
    if (ghost) {
      al = 0.05 + 0.03 * Math.sin(q + s * 2); be = 0.1;
      if (anim === "move") { al = -0.2 + 0.05 * Math.sin(q + s * PI); be = 0.06; }
      if (anim === "catch_hold") { al = 1.22 + 0.07 * Math.sin(q + s * 1.3); be = 0.12 + 0.05 * Math.sin(q); }
    }
    if (cfg.armHook) [al, be] = cfg.armHook(s, anim, q, al, be);
    const el = { x: M.Lu * Math.sin(al), y: M.Lu * Math.cos(al) };
    const wr = { x: el.x + M.Lf * Math.sin(al + be), y: el.y + M.Lf * Math.cos(al + be) };
    R.arms.push({ al, be, el, wr });
  }
  return R;
}

// ---------- context + frames ----------
function makeCtx(cfg, dir, anim, i, n) {
  const M = measures(cfg), R = rig(cfg, M, anim, i, n), f = M.f;
  const view = dir === "down" ? "front" : dir === "up" ? "back" : "side";
  const ctx = { cfg, M, R, f, dir, view, anim, i, n, hands: [], items: [] };
  ctx.K = view === "front" ? 0.35 : -0.35;
  ctx.near = dir === "right" ? 1 : 0; // side view: which body side faces the camera (0 = character's right)
  ctx.sg = (s) => (view === "front" ? (s === 0 ? -1 : 1) : (s === 0 ? 1 : -1));
  ctx.X = (s, dx) => 50 + ctx.sg(s) * dx;
  ctx.udy = R.dy - 0.5 * R.br * f;
  ctx.hipY = M.hipY + R.dy;
  ctx.headDrop = (cfg.headDrop || 0) * f + (view !== "side" ? R.lean * 10 * f : 0);
  ctx.TF = (g) => { g.translate(0, ctx.udy); if (view === "side") { g.translate(50, M.hipY + R.dy - ctx.udy); g.rotate(R.lean); g.translate(-50, -(M.hipY + R.dy - ctx.udy)); } };
  ctx.TC = (g) => { ctx.TF(g); g.translate(50, M.shY); g.scale(f * (cfg.wide || 1), f); g.translate(-50, -46); };
  ctx.HC = (g) => {
    ctx.TF(g); const chin = M.headCY + 14 * M.hs;
    if (view === "side") { g.translate(51, chin); g.rotate(cfg.headTilt || 0.03); g.translate(-51, -chin); }
    g.translate(50, M.headCY + (view === "side" ? 0 : ctx.headDrop)); g.scale(M.hs * (cfg.faceW || 1), M.hs * (view !== "side" && cfg.headSquash ? cfg.headSquash : 1)); g.translate(-50, -26);
  };
  ctx.toTC = (p) => ({ x: 50 + (p.x - 50) / (f * (cfg.wide || 1)), y: 46 + (p.y - M.shY) / f }); // TF point -> torso canonical
  ctx.add = (z, layer, fn, occ = true) => ctx.items.push({ z, layer, fn, occ });
  return ctx;
}

// arm geometry in the TF frame
function armGeom(ctx, s) {
  const { M, R, f, view, cfg } = ctx, A = R.arms[s];
  if (view === "side") {
    const far = s !== ctx.near, sh = { x: far ? 52.5 : 50, y: M.armY };
    return { sh, el: { x: sh.x + A.el.x, y: sh.y + A.el.y }, wr: { x: sh.x + A.wr.x, y: sh.y + A.wr.y }, far, fwd: A.wr.x };
  }
  const o = ctx.sg(s), sh = { x: 50 + o * M.shW, y: M.armY }, K = ctx.K, run = ctx.anim === "run";
  const hold = cfg.hold && cfg.hold[s];
  const el = { x: sh.x + o * (run || hold ? 2.4 : 0.6) * f - o * 0.06 * A.el.x, y: sh.y + A.el.y + K * A.el.x };
  const wr = { x: sh.x + o * 0.4 * f - o * (hold ? 0.3 : 0.2) * A.wr.x, y: sh.y + A.wr.y + K * A.wr.x };
  return { sh, el, wr, far: false, fwd: A.wr.x };
}
function drawArm(g, ctx, s, A) {
  const { cfg, f } = ctx, k = cfg.limbK || 1, dk = A.far ? -0.17 : 0;
  const skin = tone(cfg.skin, dk), sl = cfg.sleeve;
  const r0 = 5.0 * f * k, r1 = 4.3 * f * k, r2 = 3.4 * f * k * (cfg.wristK || 1), hl = f * (cfg.handK || 1);
  const ang = Math.atan2(A.wr.y - A.el.y, A.wr.x - A.el.x);
  const hc = { x: A.wr.x + Math.cos(ang) * 3.3 * hl, y: A.wr.y + Math.sin(ang) * 3.3 * hl };
  const L1 = Math.hypot(A.el.x - A.sh.x, A.el.y - A.sh.y), L2 = Math.hypot(A.wr.x - A.el.x, A.wr.y - A.el.y);
  const tt = (sl.t ?? 1) * (L1 + L2), ex = 1.0 * f * (sl.loose || 1);
  let sleeve = [], c, cr, cang;
  if (tt <= L1) { c = lerpP(A.sh, A.el, tt / L1); cr = r0 + (r1 - r0) * (tt / L1) + ex; sleeve.push(CAP(A.sh, c, r0 + ex, cr)); cang = Math.atan2(A.el.y - A.sh.y, A.el.x - A.sh.x); }
  else { const u = Math.min(1, (tt - L1) / L2); c = lerpP(A.el, A.wr, u); cr = r1 + (r2 - r1) * u + ex; sleeve.push(CAP(A.sh, A.el, r0 + ex, r1 + ex), CAP(A.el, c, r1 + ex, cr)); cang = ang; }
  const scol = tone(sl.col, dk), parts = [P(CAP(A.sh, A.el, r0, r1), skin, { hi: 0.06 }), P(CAP(A.el, A.wr, r1, r2), skin, { hi: 0.06 })];
  sleeve.forEach((sh) => parts.push(P(sh, scol, sl.pat ? { fill: check(g, scol), hi: 0.06 } : { hi: 0.06 })));
  if (sl.cuff) parts.push(P(EL(c.x, c.y, 2.3 * f, cr + 0.7 * f, cang), tone(sl.cuffCol || sl.col, dk)));
  parts.push(P(EL(hc.x, hc.y, 4.7 * hl, 3.7 * f * k, ang), skin, { vy: 1 }));
  group(g, parts);
  ctx.hands[s] = { x: hc.x, y: hc.y, ang, wr: A.wr, el: A.el, sh: A.sh, c, far: A.far };
  if (cfg.armDecor) cfg.armDecor(g, ctx, s, { ...A, hc, ang, c, cr, cang, dk });
}

// feet
function footShape(type, f) {
  const sh = { shoe: "M-8.5 -4.5 L3 -4.5 Q8 -4 12 -0.5 Q15 1 15 4 L15 6 L-9.5 6 L-9.5 -2 Q-9.5 -4.5 -8.5 -4.5 Z",
    boot: "M-9 -10 L3.5 -10 L4.5 -4.5 Q9 -3.5 12.5 -0.5 Q15.5 1 15.5 4 L15.5 6 L-9.5 6 L-9.5 -8 Q-9.5 -10 -9 -10 Z" }[type] || "M-8 -3 Q-8 -5 -5 -5 L4 -4 Q12 -2 14 2 L14 4.5 L-8.5 4.5 Z";
  return sh;
}
function drawFoot(g, ctx, s, ank, phi, far) {
  const { cfg, f, view } = ctx, F = cfg.feet, dk = far ? -0.17 : 0, col = tone(F.col, dk), skin = tone(cfg.skin, dk);
  const bare = F.type === "sandal" || F.type === "slipper";
  if (view === "side") {
    g.save(); g.translate(ank.x, ank.y); g.rotate(phi); g.scale(f, f);
    if (bare) {
      group(g, [P(PD(footShape("bare")), skin), P(RR(-9, 4.2, 23.5, 1.9, 0.9), col, { flat: true })]);
      ln(g, F.type === "sandal" ? "M1 -4.2 L3.5 4.3 M-6 -3.6 L-6.5 4.3" : "M4 -3.6 L7 4.3", tone(F.strap || F.col, dk), 1.6);
    } else {
      group(g, [P(PD(footShape(F.type === "boot" ? "boot" : "shoe")), col)]);
      ln(g, "M-9.3 5 L15 5", tone(F.sole || "#15110e", dk), 1.6, 1, "butt");
      if (F.heel) fillFlat(g, RR(-9.5, -3.5, 3.2, 7, 0.8), tone(F.heel, dk));
    }
    g.restore(); return;
  }
  const x = ank.x, y = ank.y;
  if (bare) {
    group(g, [P(RR(x - 5.2 * f, y - 2.5 * f, 10.4 * f, 8.2 * f, 4 * f), skin, { vy: 1 }), P(RR(x - 6 * f, y + 4.2 * f, 12 * f, 2 * f, 1 * f), col, { flat: true })]);
    if (view === "front") ln(g, F.type === "sandal" ? D`M${x - 5 * f} ${y + 1.5 * f} L${x + 5 * f} ${y + 1.5 * f}` : D`M${x - 4 * f} ${y} L${x} ${y + 3 * f} L${x + 4 * f} ${y}`, F.strap || col, 1.5 * f);
    return;
  }
  const top = F.type === "boot" ? 8 : 3.2;
  group(g, [P(RR(x - 7.2 * f, y - top * f, 14.4 * f, (top + 6) * f, 3.8 * f), col, { vy: 1 })]);
  if (view === "front") fillFlat(g, EL(x, y + 1.5 * f, 4.6 * f, 2.3 * f), tone(F.col, 0.12), 0.7);
  if (view === "back" && F.heel) fillFlat(g, RR(x - 2 * f, y - 1.5 * f, 4 * f, 6 * f, 1 * f), F.heel);
  ln(g, D`M${x - 6.8 * f} ${y + 5.2 * f} L${x + 6.8 * f} ${y + 5.2 * f}`, F.sole || "#15110e", 1.4 * f, 1, "butt");
}
function legPts(ctx, s) {
  const { M, R, f, view } = ctx, L = R.legs[s];
  if (view === "side") { const hip = { x: 50, y: ctx.hipY }; return { hip, knee: { x: hip.x + L.knee.x, y: hip.y + L.knee.y }, ankle: { x: hip.x + L.ankle.x, y: hip.y + L.ankle.y }, phi: L.phi, depth: 0 }; }
  const o = ctx.sg(s), K = ctx.K, hip = { x: 50 + o * M.legX, y: ctx.hipY };
  return { hip, knee: { x: hip.x + o * 0.5 * f * L.b, y: hip.y + L.knee.y + K * L.knee.x }, ankle: { x: hip.x + o * 0.4 * f, y: hip.y + L.ankle.y + K * L.ankle.x }, phi: 0, depth: K > 0 ? L.ankle.x : -L.ankle.x };
}
function drawLeg(g, ctx, s, far) {
  const { cfg, f } = ctx, lp = legPts(ctx, s), k = cfg.limbK || 1, lo = cfg.lower;
  const sideV = ctx.view === "side";
  if (sideV || lo.type !== "pants") drawFoot(g, ctx, s, lp.ankle, lp.phi, far);
  if (lo.type !== "pants") return;
  const col = tone(lo.col, far ? -0.17 : 0), r0 = 6.0 * f * k * (lo.legK || 1), r1 = 5.3 * f * k * (lo.legK || 1), r2 = 4.7 * f * k * (lo.hemK || 1);
  const ank = sideV ? lp.ankle : { x: lp.ankle.x, y: lp.ankle.y - 2.5 * f };
  group(g, [P(CAP(lp.hip, lp.knee, r0, r1), col, { hi: 0.06 }), P(CAP(lp.knee, ank, r1, r2), col, { hi: 0.06 })]);
  if (!sideV) drawFoot(g, ctx, s, lp.ankle, lp.phi, far);
  if (lo.pocket) { const m = lerpP(lp.hip, lp.knee, 0.6); const ox = ctx.view === "side" ? -1 : ctx.sg(s) * 3.5; group(g, [P(RR(m.x + ox * f - 2.6 * f, m.y - 4 * f, 5.2 * f, 8 * f, 1 * f), tone(lo.pocket, far ? -0.17 : 0))]); }
}
function drawLongyi(g, ctx) {
  const { cfg, f, view, R } = ctx, lo = cfg.lower, A = legPts(ctx, 0), B = legPts(ctx, 1), w = cfg.hipW || 1;
  const wy = ctx.hipY - 9 * f + (ctx.udy - R.dy);
  let d, hemY;
  if (lo.type === "ghost") {
    const sw = R.sway * 3 * f, hy = 207 + R.dy * 0.4, flare = (lo.flare || 18) * f;
    if (view === "side") { const back = 50 - 12 * f, front = 50 + 10 * f; d = D`M${back} ${wy} L${front} ${wy} Q${front + 3 * f} ${wy + 50 * f} ${front + 4 * f - sw} ${hy} Q50 ${hy + 2 * f} ${back - 5 * f - sw * 2} ${hy - 1 * f} Q${back - 2 * f} ${wy + 50 * f} ${back} ${wy} Z`; }
    else { d = D`M${50 - 14 * f * w} ${wy} L${50 + 14 * f * w} ${wy} Q${50 + 15 * f} ${wy + 50 * f} ${50 + flare + sw} ${hy} Q${50 + sw} ${hy + 2.5 * f} ${50 - flare + sw} ${hy} Q${50 - 15 * f} ${wy + 50 * f} ${50 - 14 * f * w} ${wy} Z`; }
    hemY = hy;
  } else if (view === "side") {
    const ax = [A.ankle, B.ankle].sort((p, q) => p.x - q.x), back = 50 - 11 * f * w, front = 50 + 10 * f * w;
    const hb = { x: ax[0].x - 6.5 * f, y: ax[0].y - 3 * f }, hf = { x: ax[1].x + 8 * f, y: ax[1].y - 3 * f };
    d = D`M${back} ${wy} L${front} ${wy} Q${front + 3 * f} ${wy + 30 * f} ${hf.x} ${hf.y} Q${(hf.x + hb.x) / 2} ${Math.max(hf.y, hb.y) + 1.5 * f} ${hb.x} ${hb.y} Q${back - 3 * f} ${wy + 40 * f} ${back} ${wy} Z`;
    hemY = Math.max(hf.y, hb.y);
  } else {
    const l = A.ankle.x < B.ankle.x ? A.ankle : B.ankle, r = l === A.ankle ? B.ankle : A.ankle, hw = 14.5 * f * w;
    const xl = l.x - 7.5 * f, xr = r.x + 7.5 * f, yl = l.y - 3 * f, yr = r.y - 3 * f;
    d = D`M${50 - hw} ${wy} L${50 + hw} ${wy} Q${50 + hw + 2 * f} ${(wy + yr) / 2} ${xr} ${yr} Q50 ${Math.max(yl, yr) + 2 * f} ${xl} ${yl} Q${50 - hw - 2 * f} ${(wy + yl) / 2} ${50 - hw} ${wy} Z`;
    hemY = Math.max(yl, yr);
  }
  const shp = PD(d); group(g, [P(shp, lo.col, { vy: 0.15 })]);
  clipTo(g, shp, () => {
    (lo.bands || []).forEach((t) => ln(g, D`M0 ${wy + (hemY - wy) * t} L100 ${wy + (hemY - wy) * t}`, lo.bandCol, 1.7 * f, 0.9, "butt"));
    if (lo.checks) for (let x = 50 - 16 * f; x < 50 + 18 * f; x += lo.checks * f) ln(g, D`M${x} ${wy} L${x} ${hemY + 4 * f}`, lo.bandCol, 1.5 * f, 0.8, "butt");
    if (lo.wave) for (const off of [13, 8]) { let s = `M20 ${hemY - off * f}`; for (let x = 20; x < 80; x += 5 * f) s += D` Q${x + 1.25 * f} ${hemY - off * f - 2 * f} ${x + 2.5 * f} ${hemY - off * f} Q${x + 3.75 * f} ${hemY - off * f + 2 * f} ${x + 5 * f} ${hemY - off * f}`; ln(g, s, lo.wave, 1.2 * f); }
    if (lo.folds) ln(g, view === "side" ? D`M${50 + 4 * f} ${wy + 6 * f} L${50 + 6 * f} ${hemY - 4 * f}` : D`M${50 - 6 * f} ${wy + 6 * f} L${50 - 8 * f} ${hemY - 4 * f} M${50 + 6 * f} ${wy + 6 * f} L${50 + 8 * f} ${hemY - 4 * f}`, tone(lo.col, -0.18), 1 * f);
  });
  if (lo.knot && view !== "back") { const kx = view === "side" ? 50 + 10.5 * f : 50; group(g, [P(EL(kx, wy + 4 * f, (view === "side" ? 3.4 : 6.5) * f, 4 * f), tone(lo.col, -0.12))]); }
  ln(g, D`M${50 - 15 * f * w} ${wy + 1 * f} L${50 + 15 * f * w} ${wy + 1 * f}`, tone(lo.col, -0.25), 0.9 * f, view === "side" ? 0 : 0.8);
}

// head: neck in torso-canonical, face + hair in head-canonical coordinates
function neckTop(ctx) { const { M, f } = ctx; return 46 + (M.headCY + 9 * M.hs + (ctx.view === "side" ? 0 : ctx.headDrop) - M.shY) / f; }
function drawNeck(g, ctx) {
  const nt = neckTop(ctx), skin = ctx.cfg.skin, side = ctx.view === "side", w = ctx.cfg.neckW || 9;
  group(g, [P(RR((side ? 51 : 50) - w / 2, nt, w, 49 - nt, 2), skin)]);
  if (ctx.view === "front") fillFlat(g, EL(50, nt + 4.5, 4.4, 2.4), tone(skin, -0.2), 0.6);
}
const MOUTH = {
  half: "M47.4 35.2 Q50.2 36.2 52.8 34.6", calm: "M47.6 35.1 Q50 36.3 52.4 35.1", gruff: "M46.8 35.6 Q50 35.1 53.2 35.6",
  confident: "M47.2 35 Q50.4 36.4 53 34.3", warm: "M46.8 34.8 Q50 37.1 53.2 34.8", grin: null, none: null,
};
function drawFace(g, ctx) {
  const { cfg, view, R } = ctx, F = cfg.face || {}, skin = cfg.skin, sd = tone(skin, -0.14), dark = F.dark || "#1E1A17";
  if (view === "back") { group(g, [P(EL(38.4, 28.5, 2.5, 3.6), sd), P(EL(61.6, 28.5, 2.5, 3.6), sd), P(EL(50, 26, 12, 14), skin)]); return; }
  if (view === "side") {
    const face = F.shape === "square" ? PD("M40 22 Q40 12 51.5 12 Q63 12 63 22 L63 31 Q62.5 40 52 40.2 Q41 40 40 31 Z") : EL(51.5, 26, 11.5, 14);
    group(g, [P(face, skin, { vy: 0.6 }), P(PD("M61.5 23.5 L65 30 Q65.4 31.2 64 31.2 L61.5 31.4 Z"), skin)]);
    if (F.blank) { blot(g, PD("M53 14 Q65 15 65 27 Q65 39 55 40 Q51 33 52 25 Q51.5 18 53 14 Z")); return; }
    if (F.stubble) fillFlat(g, PD("M50 33 Q52 40.5 58 40 Q63 39 63.5 32 Q60 35.5 56 35.5 Q52 35 50 33 Z"), "#2a1d16", typeof F.stubble === "number" ? F.stubble : 0.3);
    if (F.thanaka) fillFlat(g, EL(56.5, 31.8, 3, 2.4), "#E8D9A8", 0.85);
    const ek = F.eyeK || 1;
    if (R.blink) ln(g, "M57.4 28.6 L59.8 28.6", dark, 0.9); else fillFlat(g, EL(58.7, 28.4, 1.15 * ek, 1.65 * ek), dark);
    if (F.sideTeary) { fillFlat(g, EL(58.7, 27.1, 1.45 * ek, 0.75 * ek), skin); ln(g, "M57.3 27.6 Q58.7 26.9 60.1 27.7", dark, 0.55); if (F.glintK) fillFlat(g, EL(59.15, 28.3, 0.42 * F.glintK, 0.42 * F.glintK), "#ffffff", 0.95); else fillFlat(g, EL(59.15, 28.3, 0.42, 0.42), "#ffffff", 0.95);
      ln(g, "M57.3 30.2 Q58.7 30.9 60.2 30.1", "#fffaf0", 0.45, 0.9); if (F.tearK) { const q = F.tearK, ty = 32.2 + q * 0.9; ln(g, D`M59.7 30.6 Q59.6 ${(30.6 + ty) / 2} 59.3 ${ty + 0.1}`, "#f4f8ff", 0.5, 0.7); ln(g, D`M59.95 30.7 Q59.85 ${(30.7 + ty) / 2} 59.55 ${ty}`, tone(skin, -0.25), 0.15, 0.5);
        const td = PD(D`M59.3 ${ty} Q${59.3 + 0.65 * q} ${ty + 1.05 * q} 59.3 ${ty + 1.5 * q} Q${59.3 - 0.65 * q} ${ty + 1.05 * q} 59.3 ${ty} Z`); fillFlat(g, td, "#eef4fb", 0.92); ln(g, td.p, tone(skin, -0.38), 0.24, 0.85); fillFlat(g, EL(59.1, ty + 0.95 * q, 0.16 * q, 0.22 * q), "#ffffff", 1); }
      else { ln(g, "M59.7 30.7 Q59.95 31.5 60 32.1", "#f4f8ff", 0.4, 0.6); { const td = PD("M60 31.7 Q60.65 32.75 60 33.2 Q59.35 32.75 60 31.7 Z"); fillFlat(g, td, "#f4f8ff", 0.85); ln(g, td.p, tone(skin, -0.3), 0.18, 0.7); } } }
    ln(g, F.sideBrow || "M56.2 25 L60.8 24.5", F.browCol || dark, F.brow || 1.1);
    if (F.mouth === "grin") { fillFlat(g, PD("M58.2 33.8 L62.6 33.6 Q61.5 36.4 59 35.6 Z"), "#5a2a20"); fillFlat(g, PD("M58.6 33.9 L62.3 33.7 L61.9 34.6 L59 34.6 Z"), "#f4efe6"); }
    else ln(g, "M58.8 34.9 L61.8 34.4", F.mouthCol || "#6E3F2A", 0.9);
    return;
  }
  const faces = { oval: EL(50, 26, 12, 14), round: EL(50, 26.6, 12.6, 13.5), square: PD("M38 22 Q38 12 50 12 Q62 12 62 22 L62 30 Q61.5 39.6 50 40 Q38.5 39.6 38 30 Z"), heart: PD("M38 22.5 Q38 12 50 12 Q62 12 62 22.5 Q61.6 32.5 50 40 Q38.4 32.5 38 22.5 Z") };
  const ey = F.eyeY || 29;
  group(g, [P(EL(38.4, ey - 0.5, 2.5, 3.6), sd), P(EL(61.6, ey - 0.5, 2.5, 3.6), sd), P(faces[F.shape || "oval"], skin, { vy: 0.6 })]);
  if (F.blank) { blot(g, EL(50, 28.2, 8.6, 10.2)); return; }
  if (F.stubble) fillFlat(g, PD("M38.6 30 Q40 40 50 40.4 Q60 40 61.4 30 Q58 36.4 50 36.8 Q42 36.4 38.6 30 Z"), "#2a1d16", typeof F.stubble === "number" ? F.stubble : 0.3);
  if (F.thanaka) { fillFlat(g, EL(43.4, 32.2, 3.3, 2.6), "#E8D9A8", 0.88); fillFlat(g, EL(56.6, 32.2, 3.3, 2.6), "#E8D9A8", 0.88); }
  if (F.lines) ln(g, "M41.6 33.2 L40.6 34.2 M58.4 33.2 L59.4 34.2", tone(skin, -0.25), 0.5);
  const ek = F.eyeK || 1;
  if (KY.DETAIL) { // portrait-only painted detail
    const shp = faces[F.shape || "oval"]; g.save(); g.clip(shp.p);
    let gr = g.createRadialGradient(46, 21, 2, 50, 27, 17); gr.addColorStop(0, "rgba(255,236,210,0.22)"); gr.addColorStop(0.6, "rgba(255,236,210,0)"); gr.addColorStop(1, "rgba(60,30,20,0.28)"); g.fillStyle = gr; g.fillRect(30, 8, 40, 40);
    fillFlat(g, EL(43.2, 32.4, 3.4, 2.2), "#c8604a", 0.12); fillFlat(g, EL(56.8, 32.4, 3.4, 2.2), "#c8604a", 0.12); g.restore();
    for (const x of [45.6, 54.4]) { if (F.wide) { fillFlat(g, EL(x, ey - 0.2, 2.5 * ek, 1.95 * ek), "#f2ece2"); fillFlat(g, EL(x + 0.1, ey, 1.0 * ek, 1.05 * ek), "#2a1a12"); fillFlat(g, EL(x + 0.1, ey + 0.05, 0.42 * ek, 0.46 * ek), "#0e0806"); fillFlat(g, EL(x + 0.45, ey - 0.4, 0.32 * ek, 0.32 * ek), "#ffffff", 0.9);
        ln(g, D`M${x - 2.6 * ek} ${ey - 0.1} Q${x} ${ey - 3.0 * ek} ${x + 2.6 * ek} ${ey - 0.3}`, dark, 0.7); ln(g, D`M${x - 2.1 * ek} ${ey + 1.6 * ek} Q${x} ${ey + 2.2 * ek} ${x + 2.1 * ek} ${ey + 1.5 * ek}`, tone(skin, -0.3), 0.35);
        if (F.wet) ln(g, D`M${x - 1.9 * ek} ${ey + 1.3 * ek} Q${x} ${ey + 1.85 * ek} ${x + 1.9 * ek} ${ey + 1.2 * ek}`, "#fffaf0", 0.42, typeof F.wet === "number" ? F.wet : 0.5); continue; }
      fillFlat(g, EL(x, ey, 2.3 * ek, 1.35 * ek), "#efe8dc"); fillFlat(g, EL(x + 0.1, ey + 0.05, 1.25 * ek, 1.3 * ek), "#2a1a12"); fillFlat(g, EL(x + 0.1, ey + 0.1, 0.6 * ek, 0.65 * ek), "#0e0806"); fillFlat(g, EL(x + 0.55, ey - 0.45, 0.38 * ek, 0.38 * ek), "#ffffff", 0.9);
      if (F.lowered) { fillFlat(g, PD(D`M${x - 2.7 * ek} ${ey + 0.5} Q${x} ${ey - 2.4 * ek} ${x + 2.7 * ek} ${ey + 0.3} L${x + 2.7 * ek} ${ey + 0.35 * ek} Q${x} ${ey + 0.9 * ek} ${x - 2.7 * ek} ${ey + 0.55 * ek} Z`), tone(skin, -0.06)); ln(g, D`M${x - 2.5 * ek} ${ey + 0.5 * ek} Q${x} ${ey + 1.0 * ek} ${x + 2.5 * ek} ${ey + 0.4 * ek}`, dark, 0.6); }
      else if (F.heavy) { fillFlat(g, PD(D`M${x - 2.7 * ek} ${ey + 0.1} Q${x} ${ey - 2.4 * ek} ${x + 2.7 * ek} ${ey} L${x + 2.5 * ek} ${ey - 0.2 * ek} Q${x} ${ey - 0.75 * ek} ${x - 2.5 * ek} ${ey - 0.05 * ek} Z`), tone(skin, -0.06)); ln(g, D`M${x - 2.5 * ek} ${ey - 0.05 * ek} Q${x} ${ey - 0.75 * ek} ${x + 2.5 * ek} ${ey - 0.2 * ek}`, dark, 0.6); }
      else ln(g, D`M${x - 2.5 * ek} ${ey + 0.2} Q${x} ${ey - 1.9 * ek} ${x + 2.5 * ek} ${ey}`, dark, 0.55);
      if (F.wet) fillFlat(g, EL(x - 0.5 * ek, ey + 0.8 * ek, 1.1 * ek, 0.26 * ek), "#ffffff", typeof F.wet === "number" ? F.wet : 0.5); ln(g, D`M${x - 1.8 * ek} ${ey + 1.4 * ek} Q${x} ${ey + 1.9 * ek} ${x + 1.8 * ek} ${ey + 1.3 * ek}`, tone(skin, -0.25), 0.3); }
    fillFlat(g, PD("M49.4 29.5 Q48.6 32.4 48.4 33.2 Q50 34 51.6 33.2 Q51.4 32.4 50.6 29.5 Z"), tone(skin, -0.12), 0.5); fillFlat(g, EL(48.9, 33.2, 0.55, 0.3), tone(skin, -0.45), 0.7); fillFlat(g, EL(51.1, 33.2, 0.55, 0.3), tone(skin, -0.45), 0.7);
    if (F.mouth !== "grin") fillFlat(g, PD("M47.8 35.6 Q50 37.4 52.2 35.6 Q50 36.4 47.8 35.6 Z"), "#9a4f3c", 0.35);
  }
  if (KY.DETAIL) { /* eyes drawn above */ } else if (R.blink) ln(g, D`M${44.1} ${ey + 0.2} L${47.1} ${ey + 0.2} M${52.9} ${ey + 0.2} L${55.9} ${ey + 0.2}`, dark, 0.9);
  else { fillFlat(g, EL(45.6, ey, 1.3 * ek, 1.75 * ek), dark); fillFlat(g, EL(54.4, ey, 1.3 * ek, 1.75 * ek), dark); fillFlat(g, EL(45.95, ey - 0.6, 0.38 * ek, 0.38 * ek), "#ffffff", 0.75); fillFlat(g, EL(54.75, ey - 0.6, 0.38 * ek, 0.38 * ek), "#ffffff", 0.75); }
  const by = ey - 4;
  ln(g, F.browShape || D`M42.6 ${by + 0.4} L47.6 ${by - 0.1} M52.4 ${by - 0.1} L57.4 ${by + 0.4}`, F.browCol || dark, F.brow || 1.1);
  ln(g, "M50.6 30.2 Q51.4 32.6 49.6 33", sd, 0.9);
  if (F.mouth === "grin") { group(g, [P(PD("M45.4 33.6 Q50 39.4 54.6 33.6 Q50 35 45.4 33.6 Z"), "#5a2a20", { flat: true, lw: 0.45 })]); fillFlat(g, PD("M46.2 34 Q50 35.4 53.8 34 Q53.3 35.3 50 35.8 Q46.7 35.3 46.2 34 Z"), "#f4efe6"); }
  else ln(g, F.mouthPath || MOUTH[F.mouth || "half"], F.mouthCol || "#6E3F2A", 0.95);
}
function blot(g, shape) { // the ghost's dark, featureless face
  g.save(); g.clip(shape.p); const [x0, y0, x1, y1] = shape.bb, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = Math.max(x1 - x0, y1 - y0) * 0.62;
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, "#241E17"); gr.addColorStop(0.7, "#241E17"); gr.addColorStop(1, "rgba(36,30,23,0.55)");
  g.fillStyle = gr; g.fillRect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4); g.restore();
}

// ---------- build the draw list for one frame ----------
function build(ctx) {
  const { cfg, view, R } = ctx;
  const TF = (fn) => (g) => { g.save(); ctx.TF(g); fn(g); g.restore(); };
  const TC = (fn) => (g) => { g.save(); ctx.TC(g); fn(g); g.restore(); };
  const HC = (fn) => (g) => { g.save(); ctx.HC(g); fn(g); g.restore(); };
  const legsOn = cfg.lower.type !== "ghost";
  // legs + lower garment
  if (legsOn) {
    if (view === "side") { ctx.add(20, "body", (g) => drawLeg(g, ctx, 1 - ctx.near, true)); ctx.add(30, "body", (g) => drawLeg(g, ctx, ctx.near, false)); }
    else [0, 1].forEach((s) => { const d = legPts(ctx, s).depth; ctx.add(20 + Math.max(-1, Math.min(1, d * 0.05)), "body", (g) => drawLeg(g, ctx, s, false)); });
  }
  if (cfg.lower.type !== "pants") ctx.add(32, "body", (g) => drawLongyi(g, ctx));
  // arms
  [0, 1].forEach((s) => {
    const A = armGeom(ctx, s); let z;
    if (view === "side") z = A.far ? 10 : 70;
    else { const fwd = view === "front" ? A.fwd : -A.fwd; z = fwd > 9 * ctx.f ? 47 : 36; }
    ctx.armZ = ctx.armZ || []; ctx.armZ[s] = z;
    ctx.add(z, "body", TF((g) => drawArm(g, ctx, s, A)));
  });
  // torso, overlay, head
  if (cfg.hairBack) ctx.add(view === "back" ? 54 : view === "side" ? 41 : 34, "body", HC((g) => cfg.hairBack(g, ctx)));
  ctx.add(40, "body", TC((g) => cfg.torso(g, ctx)));
  if (cfg.overlay) ctx.add(44, "body", TC((g) => cfg.overlay(g, ctx)));
  ctx.add(49, "body", TC((g) => drawNeck(g, ctx)));
  ctx.add(50, "body", HC((g) => { drawFace(g, ctx); cfg.hair(g, ctx); if (view === "side" && cfg.earSide !== false) group(g, [P(EL(48.6, 28.4, 2.4, 3.4), tone(cfg.skin, -0.14))]); }));
  if (cfg.overlay2) ctx.add(view === "side" ? 72 : 46, "body", TC((g) => cfg.overlay2(g, ctx)));
  for (const pr of cfg.props || []) { const z = pr.z(ctx); if (z != null) ctx.add(z, pr.layer || "prop", (g) => pr.draw(g, ctx)); }
  // arms must be drawn before props that read ctx.hands: run a dry pass to fill ctx.hands
  return ctx.items.sort((a, b) => a.z - b.z);
}

// ---------- layered rendering ----------
function mk(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
function baseT(g, ctx, total) { g.setTransform(total * S, 0, 0, total * S, 80 * total - 50 * total * S, 180 * total - 208 * total * S); if (ctx.dir === "left") { g.translate(100, 0); g.scale(-1, 1); } }
function outline(src, r) {
  const out = mk(src.width, src.height), o = out.getContext("2d"), sil = mk(src.width, src.height), s = sil.getContext("2d");
  s.drawImage(src, 0, 0); s.globalCompositeOperation = "source-in"; s.fillStyle = LINE; s.fillRect(0, 0, sil.width, sil.height);
  for (let j = 0; j < 8; j++) { const a = (j / 8) * TAU; o.drawImage(sil, Math.cos(a) * r, Math.sin(a) * r); }
  o.drawImage(src, 0, 0); return out;
}
function renderCtx(ctx, layer, total) {
  const W = 160 * total, H = 192 * total, items = build(ctx);
  MIR = ctx.dir === "left"; PATCACHE = PATCACHE || {};
  // dry pass: hand positions for props
  { const t = mk(W, H).getContext("2d"); for (const it of items) if (it.layer === "body") { t.save(); baseT(t, ctx, total); it.fn(t); t.restore(); } }
  const out = mk(W, H), og = out.getContext("2d");
  const layers = layer === "full" ? ["body", ...(ctx.cfg.layers || ["prop"])] : [layer];
  for (const L of layers) {
    if (L === "body") { const c = mk(W, H), g = c.getContext("2d"); for (const it of items) if (it.layer === "body") { g.save(); baseT(g, ctx, total); it.fn(g); g.restore(); } og.drawImage(outline(c, total), 0, 0); continue; }
    const lc = mk(W, H), lg = lc.getContext("2d"); let started = false;
    for (const it of items) {
      if (it.layer === L) { const c = mk(W, H), g = c.getContext("2d"); g.save(); baseT(g, ctx, total); it.fn(g); g.restore(); lg.drawImage(outline(c, total * 0.8), 0, 0); started = true; }
      else if (started && it.layer === "body" && it.occ) {
        const c = mk(W, H), g = c.getContext("2d"); g.save(); baseT(g, ctx, total); it.fn(g); g.restore();
        lg.save(); lg.globalCompositeOperation = "destination-out"; for (let j = 0; j < 8; j++) { const a = (j / 8) * TAU; lg.drawImage(c, Math.cos(a) * total * 1.2, Math.sin(a) * total * 1.2); } lg.drawImage(c, 0, 0); lg.restore();
      }
    }
    og.drawImage(lc, 0, 0);
  }
  return out;
}
KY.render = (cfg, dir, anim, i, n, layer, total) => renderCtx(makeCtx(cfg, dir, anim, i, n), layer, total);
KY.cfg = (id, variant = "day") => KY.chars[id](variant);
KY.makeCtx = makeCtx; KY.build = build; KY.setLW = (v) => { LW = v; }; KY.outline = outline;

// sprite-kit entry: one CHAR per (character, variant, animation, layer, scale); rows = down, up, left, right
KY.makeChar = ({ id, variant = "day", anim, layer, k = 1, name }) => {
  const cfg = KY.cfg(id, variant), [frames, fps] = ANIMS[anim], animations = {};
  for (const dir of ["down", "up", "left", "right"]) animations[`${anim}_${dir}`] = { frames, loop: true, draw: (g, i, n) => {
    const m = g.getTransform().a, c = KY.render(cfg, dir, anim, i, n, layer, k * m);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore();
  } };
  return { name: name || `${id}_${layer}_${anim}`, frame: { w: 160 * k, h: 192 * k }, pixelated: false, fps, animations, uploadPose: { anim: `${anim}_down`, frame: 0, size: 768 } };
};
// ---------- shared prop helpers (torso-canonical coordinates) ----------
// cross-body strap from shoulder sFrom to hip sTo
KY.crossStrap = (g, ctx, sFrom, sTo, col, w = 2.2) => {
  const v = ctx.view;
  if (v === "side") { strap(g, "M47 46.5 Q53 45 56.5 50 L61 96", col, w); strap(g, "M47 46.5 Q42 50 39.5 92", col, w); return; }
  strap(g, D`M${ctx.X(sFrom, 9.5)} 46.6 L${ctx.X(sTo, 13)} 97`, col, w);
};
KY.hipBagZ = (ctx, s) => (ctx.view === "side" ? (ctx.near === s ? 56 : 12) : 45);
KY.hipBag = (g, ctx, s, w, h, col, flapCol, extra) => {
  const v = ctx.view; let x, y = 93;
  if (v === "side") x = ctx.near === s ? 50 - w / 2 : 40 - w / 2; else x = ctx.X(s, 15.5) - w / 2;
  group(g, [P(RR(x, y, w, h, 2), col), P(RR(x, y, w, h * 0.33, 1.5), flapCol, { lw: 0.5 })]);
  if (extra) extra(g, x, y, w, h);
};
KY.handZ = (ctx, s) => (ctx.view === "side" ? (s === ctx.near ? 75 : 11) : (ctx.armZ ? ctx.armZ[s] : 36) + 0.5);
// run fn in the TF frame with the origin at the hand centre (rot = forearm angle when rotate is true)
KY.atHand = (g, ctx, s, fn, rotate = false) => { const H = ctx.hands[s]; if (!H) return; g.save(); ctx.TF(g); g.translate(H.x, H.y); if (rotate) g.rotate(H.ang); fn(g, H); g.restore(); };
KY.h = { PI, TAU, S, LW, LINE, tone, mixc, D, PD, RR, EL, CAP, P, group, ln, strap, fillFlat, clipTo, check, lerpP, shade, blot, mk, outline };
})();
