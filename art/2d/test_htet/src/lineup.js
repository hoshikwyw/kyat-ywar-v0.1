"use strict";
// Lineup previews: all travelers facing down, idle frame 0, same scale (2x), feet on one baseline; ghost at the far right.
(() => {
const P = (window.PIECES = []);
const IDS = ["kaung", "htet", "zaw", "su_lae", "may_thu", "daw_khin_mya"];
const lineup = (variant, ghost) => (g) => {
  const w = 1560, h = 440; g.fillStyle = "#e7e3da"; g.fillRect(0, 0, w, h); g.strokeStyle = "#b8b0a0"; g.lineWidth = 1;
  for (const cm of [150, 160, 170, 180]) { const y = 400 - cm * 0.8 * 2; g.setLineDash([4, 6]); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.setLineDash([]); g.strokeStyle = "#5a4632"; g.beginPath(); g.moveTo(0, 400); g.lineTo(w, 400); g.stroke();
  const list = ghost ? [...IDS, "ghost"] : IDS;
  list.forEach((id, j) => { const cfg = KY.cfg(id, id === "ghost" ? "day" : variant), an = id === "ghost" ? "idle_float" : "idle";
    const c = KY.render(cfg, "down", an, 0, KY.ANIMS[an][0], "full", 2); g.drawImage(c, 20 + j * 215 - 40, 400 - 360); });
};
P.push({ name: "test_lineup", w: 1560, h: 440, scales: [["", 1]], draw: lineup("day", true) });
P.push({ name: "test_lineup_night", w: 1560, h: 440, scales: [["", 1]], draw: lineup("night", false) });
P.push({ name: "test_lineup_dirs", w: 1560, h: 1760, scales: [["", 1]], draw: (g) => { for (const [r, dir] of ["down", "up", "left", "right"].entries()) { g.save(); g.translate(0, r * 440); lineup("day", true).call(null, g); g.restore(); }
  // re-render with directions
  for (const [r, dir] of ["down", "up", "left", "right"].entries()) { g.fillStyle = "#e7e3da"; g.fillRect(0, r * 440, 1560, 398); [...IDS, "ghost"].forEach((id, j) => { const cfg = KY.cfg(id), an = id === "ghost" ? "idle_float" : "idle"; g.drawImage(KY.render(cfg, dir, an, 0, KY.ANIMS[an][0], "full", 2), 20 + j * 215 - 40, r * 440 + 40); }); } } });
})();
