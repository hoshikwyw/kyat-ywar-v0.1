// One-off: guarded portrait options in kyat-common.js (no effect unless a face sets them):
//   face.heavy: upper eyelids lowered over the top third of the eyes (soft, tired/sad look)
//   face.wet:   a faint wet shine along the lower lid
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const a = "      else ln(g, D`M${x - 2.5 * ek} ${ey + 0.2} Q${x} ${ey - 1.9 * ek} ${x + 2.5 * ek} ${ey}`, dark, 0.55);";
if (!s.includes(a)) throw "anchor"; if (s.includes("F.heavy")) { console.log("already"); process.exit(0); }
s = s.replace(a, "      else if (F.heavy) { fillFlat(g, PD(D`M${x - 2.7 * ek} ${ey + 0.1} Q${x} ${ey - 2.4 * ek} ${x + 2.7 * ek} ${ey} L${x + 2.5 * ek} ${ey - 0.2 * ek} Q${x} ${ey - 0.75 * ek} ${x - 2.5 * ek} ${ey - 0.05 * ek} Z`), tone(skin, -0.06)); ln(g, D`M${x - 2.5 * ek} ${ey - 0.05 * ek} Q${x} ${ey - 0.75 * ek} ${x + 2.5 * ek} ${ey - 0.2 * ek}`, dark, 0.6); }\n" + a + "\n      if (F.wet) fillFlat(g, EL(x - 0.5 * ek, ey + 0.8 * ek, 1.1 * ek, 0.26 * ek), \"#ffffff\", 0.5);");
fs.writeFileSync(p, s); console.log("ok");
