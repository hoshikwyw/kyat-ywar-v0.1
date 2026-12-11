// One-off: "htet_sad" (Htet with a quiet sad face: drawn-up inner brows, heavy lids, wet shine, flat mouth), used only in HTET_05.
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const rep = (a, b) => { if (!s.includes(a)) throw "anchor: " + a.slice(0, 50); s = s.replace(a, b); };
rep("const SK = {", '// Htet with a quiet sad face (HTET_05 only)\nS.derive("htet", "htet_sad", [], { face: { shape: "oval", mouth: "gruff", heavy: true, wet: true, browShape: "M42.6 25.5 L47.6 24.1 M52.4 24.1 L57.4 25.5" } });\nconst SK = {');
rep('  bust(g, "htet", 470, 70, 560, { variant: "night" });\n  // Daw Khin Mya: lower', '  bust(g, "htet_sad", 470, 70, 560, { variant: "night" });\n  // Daw Khin Mya: lower');
fs.writeFileSync(p, s); console.log("ok");
