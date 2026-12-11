// One-off: adds two guarded options to kyat-common.js (no effect on existing characters):
//   lower.checks: vertical check lines on a longyi (with lower.bands gives a checked cloth)
//   face.lowered: upper eyelids drawn down over the eyes in portraits (downcast look)
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const a = "    (lo.bands || []).forEach((t) => ln(g, D`M0 ${wy + (hemY - wy) * t} L100 ${wy + (hemY - wy) * t}`, lo.bandCol, 1.7 * f, 0.9, \"butt\"));";
if (!s.includes(a)) throw "longyi anchor"; if (!s.includes("lo.checks")) s = s.replace(a, a + "\n    if (lo.checks) for (let x = 50 - 16 * f; x < 50 + 18 * f; x += lo.checks * f) ln(g, D`M${x} ${wy} L${x} ${hemY + 4 * f}`, lo.bandCol, 1.5 * f, 0.8, \"butt\");");
const b = "      ln(g, D`M${x - 2.5 * ek} ${ey + 0.2} Q${x} ${ey - 1.9 * ek} ${x + 2.5 * ek} ${ey}`, dark, 0.55);";
if (!s.includes(b)) throw "eye anchor"; if (!s.includes("F.lowered")) s = s.replace(b, "      if (F.lowered) { fillFlat(g, PD(D`M${x - 2.7 * ek} ${ey + 0.5} Q${x} ${ey - 2.4 * ek} ${x + 2.7 * ek} ${ey + 0.3} L${x + 2.7 * ek} ${ey + 0.35 * ek} Q${x} ${ey + 0.9 * ek} ${x - 2.7 * ek} ${ey + 0.55 * ek} Z`), tone(skin, -0.06)); ln(g, D`M${x - 2.5 * ek} ${ey + 0.5 * ek} Q${x} ${ey + 1.0 * ek} ${x + 2.5 * ek} ${ey + 0.4 * ek}`, dark, 0.6); }\n      else " + b.trimStart());
fs.writeFileSync(p, s); console.log("ok");
