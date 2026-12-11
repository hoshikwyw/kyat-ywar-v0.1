"use strict";
// Vote-screen portraits. The same head, hair, torso and prop code as the sprites (so they are the same people), drawn
// large, front view, idle frame 0, with a thinner outline and a soft painted, slightly faded old-photo finish.
// No fade/damage effect is baked in (that is a Godot shader).
(() => {
const IDS = ["htet", "may_thu", "zaw", "su_lae", "daw_khin_mya", "kaung"];
const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
function rnd(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function grain(g, W, H, amt, seed) { const r = rnd(seed); for (let n = 0; n < (W * H) / 30; n++) { g.fillStyle = r() < 0.5 ? `rgba(255,245,225,${amt * r()})` : `rgba(20,12,8,${amt * r()})`; g.fillRect(r() * W, r() * H, 1 + r() * 1.5, 1 + r() * 1.5); } }
const cache = {};
KY.portrait = (id, W, H, dark) => {
  const key = id + W + dark; if (cache[key]) return cache[key];
  const cfg = KY.cfg(id, "day"), ctx = KY.makeCtx(cfg, "down", "idle", 0, 6); ctx.R.blink = false;
  const items = KY.build(ctx).filter((it) => it.z >= 33);
  const sc = (W / 512) * 8.4, fig = mk(W, H), g = fig.getContext("2d");
  const T = () => g.setTransform(sc, 0, 0, sc, W / 2 - 50 * sc, H * 0.43 - (ctx.M.headCY + ctx.headDrop) * sc);
  KY.setLW(0.3); KY.DETAIL = true;
  for (const it of items) { g.save(); T(); it.fn(g); g.restore(); }
  KY.setLW(1.1); KY.DETAIL = false;
  // painted finish, only on the figure
  g.save(); g.globalCompositeOperation = "source-atop";
  let gr = g.createRadialGradient(W * 0.36, H * 0.3, 0, W * 0.36, H * 0.3, W * 0.75); gr.addColorStop(0, "rgba(255,236,205,0.12)"); gr.addColorStop(1, "rgba(255,236,205,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  gr = g.createLinearGradient(W * 0.2, H * 0.2, W * 0.9, H); gr.addColorStop(0, "rgba(40,24,14,0)"); gr.addColorStop(1, "rgba(40,24,14,0.34)"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(196,168,122,0.06)"; g.fillRect(0, 0, W, H); // faded print
  grain(g, W, H, 0.09, id.length * 97 + W);
  g.restore();
  const out = mk(W, H), o = out.getContext("2d");
  if (dark) {
    o.fillStyle = "#1A1714"; o.fillRect(0, 0, W, H);
    const bg = o.createRadialGradient(W * 0.5, H * 0.38, 0, W * 0.5, H * 0.38, W * 0.62); bg.addColorStop(0, "rgba(120,96,70,0.38)"); bg.addColorStop(1, "rgba(120,96,70,0)"); o.fillStyle = bg; o.fillRect(0, 0, W, H);
    grain(o, W, H, 0.06, 7 + W);
  }
  o.drawImage(KY.outline(fig, (W / 512) * 2.2), 0, 0);
  return (cache[key] = out);
};
const P = (window.PIECES = []);
const put = (g, c, k, w, h) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingQuality = "high"; g.drawImage(c, 0, 0, w * k, h * k); g.restore(); };
for (const id of IDS) {
  P.push({ name: `portrait_${id}`, w: 512, h: 640, scales: [["", 1]], draw: (g, i, n, k) => put(g, KY.portrait(id, 512, 640, false), k, 512, 640) });
  P.push({ name: `portrait_${id}_dark`, w: 512, h: 640, scales: [["", 1]], draw: (g, i, n, k) => put(g, KY.portrait(id, 512, 640, true), k, 512, 640) });
  P.push({ name: `portrait_${id}_256`, w: 256, h: 320, scales: [["", 1]], draw: (g, i, n, k) => put(g, KY.portrait(id, 512, 640, false), k, 256, 320) });
  P.push({ name: `portrait_${id}_dark_256`, w: 256, h: 320, scales: [["", 1]], draw: (g, i, n, k) => put(g, KY.portrait(id, 512, 640, true), k, 256, 320) });
}
P.push({ name: "portraits_preview", w: 1600, h: 360, scales: [["", 1]], draw: (g, i, n, k) => {
  g.fillStyle = "#1A1714"; g.fillRect(0, 0, 1600, 360);
  IDS.forEach((id, j) => { const x = 22 + j * 262; g.fillStyle = "#EDE3CF"; g.fillRect(x - 4, 16, 264, 328); g.drawImage(KY.portrait(id, 512, 640, true), x + 4, 24, 248, 310); });
} });
})();
