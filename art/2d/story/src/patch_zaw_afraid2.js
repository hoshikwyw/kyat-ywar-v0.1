// One-off: zaw_sad -> zaw_afraid (MAY_03 only): wide eyes, inner brows up hard, tense down-turned mouth, light wet line, soft stubble.
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const i = s.indexOf('// Zaw with a breaking face'), j = s.indexOf("const SK = {", i); if (i < 0 || j < 0) throw "anchor";
s = s.slice(0, i) + '// Zaw frightened and close to tears (MAY_03 only): his own face settings, wide eyes, inner brows drawn up hard, tense down-turned mouth, wet line, softer stubble\nS.derive("zaw", "zaw_afraid", [], { face: { shape: "square", mouth: "gruff", mouthPath: "M46.2 36.2 Q50 34.6 53.8 36.2", brow: 1.8, stubble: 0.12, dark: "#1F1B18", wide: true, wet: 0.9, browShape: "M42 25.4 L47.8 22.6 M52.2 22.6 L58 25.4" } });\n' + s.slice(j);
if (!s.includes('bust(g, "zaw_sad",')) throw "bust"; s = s.replace('bust(g, "zaw_sad",', 'bust(g, "zaw_afraid",');
fs.writeFileSync(p, s); console.log("ok");
