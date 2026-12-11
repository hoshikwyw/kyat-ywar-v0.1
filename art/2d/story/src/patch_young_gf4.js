// One-off: plain white shirt torso for htet_young / htet_young_down (no lapels, no pocket), FEST_02 turned to the girl.
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const rep = (a, b) => { if (!s.includes(a)) throw "anchor: " + a.slice(0, 50); s = s.replace(a, b); };
rep('const YGREP = [', `YG.torso = function (g, ctx) { const { tone, RR, PD, P, group, ln } = KY.h, SH = "#EEE9DC", v = ctx.view; // plain white shirt with a small band collar
  if (v === "front") { group(g, [P(RR(34, 46, 32, 63, 7), SH)]); ln(g, "M44.6 46.4 Q50 50.6 55.4 46.4", tone(SH, -0.25), 0.9); ln(g, "M50 50 L50 108", tone(SH, -0.12), 0.6); }
  else if (v === "back") { group(g, [P(RR(33, 46, 34, 64.5, 7), SH, { vy: 0.2 })]); ln(g, "M41 48 Q50 45 59 48", tone(SH, -0.25), 0.8); }
  else { group(g, [P(RR(39, 46, 21, 63, 8), SH, { vy: 0.2 })]); ln(g, "M54 46.5 Q57.5 48.5 59.5 46.8", tone(SH, -0.25), 0.8); } };
const YGREP = [`);
fs.writeFileSync(p, s); console.log("ok");
