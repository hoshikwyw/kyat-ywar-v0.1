// One-off: face.wet may be a number (shine opacity; true keeps 0.5). Adds "zaw_sad" (MAY_03 only).
const fs = require("fs"), [kc, sc] = process.argv.slice(2);
let k = fs.readFileSync(kc, "utf8"); const a = '"#ffffff", 0.5); ln(g, D`M${x - 1.8 * ek}';
if (!k.includes("typeof F.wet")) { if (!k.includes(a)) throw "wet anchor"; k = k.replace(a, '"#ffffff", typeof F.wet === "number" ? F.wet : 0.5); ln(g, D`M${x - 1.8 * ek}'); fs.writeFileSync(kc, k); }
let s = fs.readFileSync(sc, "utf8");
const rep = (x, y) => { if (!s.includes(x)) throw "anchor: " + x.slice(0, 50); s = s.replace(x, y); };
rep("const SK = {", '// Zaw with a breaking face (MAY_03 only): his own face settings, inner brows drawn up hard, heavy lids, stronger wet shine\nS.derive("zaw", "zaw_sad", [], { face: { shape: "square", mouth: "gruff", brow: 1.8, stubble: true, dark: "#1F1B18", heavy: true, wet: 0.85, browShape: "M42 25.8 L47.8 23.2 M52.2 23.2 L58 25.8" } });\nconst SK = {');
rep('  bust(g, "zaw", 520, 120, 470, { variant: "night" });', '  bust(g, "zaw_sad", 520, 132, 470, { variant: "night" });');
fs.writeFileSync(sc, s); console.log("ok");
