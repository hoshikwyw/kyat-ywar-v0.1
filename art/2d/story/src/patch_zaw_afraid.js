// One-off: guarded options in kyat-common.js (defaults unchanged):
//   face.wide: wide, frightened eyes in portraits (more white, smaller iris, raised upper lid; wet shine as a thin light line on the lower lid)
//   face.mouthPath: a custom mouth line (overrides face.mouth)
//   face.stubble as a number: stubble opacity (true keeps 0.3)
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
if (s.includes("F.wide")) { console.log("already"); process.exit(0); }
const rep = (a, b, all) => { if (!s.includes(a)) throw "anchor: " + a.slice(0, 50); s = all ? s.split(a).join(b) : s.replace(a, b); };
rep('    for (const x of [45.6, 54.4]) { fillFlat(g, EL(x, ey, 2.3 * ek, 1.35 * ek), "#efe8dc");',
'    for (const x of [45.6, 54.4]) { if (F.wide) { fillFlat(g, EL(x, ey - 0.2, 2.5 * ek, 1.95 * ek), "#f2ece2"); fillFlat(g, EL(x + 0.1, ey, 1.0 * ek, 1.05 * ek), "#2a1a12"); fillFlat(g, EL(x + 0.1, ey + 0.05, 0.42 * ek, 0.46 * ek), "#0e0806"); fillFlat(g, EL(x + 0.45, ey - 0.4, 0.32 * ek, 0.32 * ek), "#ffffff", 0.9);\n        ln(g, D`M${x - 2.6 * ek} ${ey - 0.1} Q${x} ${ey - 3.0 * ek} ${x + 2.6 * ek} ${ey - 0.3}`, dark, 0.7); ln(g, D`M${x - 2.1 * ek} ${ey + 1.6 * ek} Q${x} ${ey + 2.2 * ek} ${x + 2.1 * ek} ${ey + 1.5 * ek}`, tone(skin, -0.3), 0.35);\n        if (F.wet) ln(g, D`M${x - 1.9 * ek} ${ey + 1.3 * ek} Q${x} ${ey + 1.85 * ek} ${x + 1.9 * ek} ${ey + 1.2 * ek}`, "#fffaf0", 0.42, typeof F.wet === "number" ? F.wet : 0.5); continue; }\n      fillFlat(g, EL(x, ey, 2.3 * ek, 1.35 * ek), "#efe8dc");');
rep('"#2a1d16", 0.3);', '"#2a1d16", typeof F.stubble === "number" ? F.stubble : 0.3);', true);
rep('  else ln(g, MOUTH[F.mouth || "half"], F.mouthCol || "#6E3F2A", 0.95);', '  else ln(g, F.mouthPath || MOUTH[F.mouth || "half"], F.mouthCol || "#6E3F2A", 0.95);');
fs.writeFileSync(p, s); console.log("ok");
