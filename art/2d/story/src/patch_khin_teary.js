// One-off: guarded side-view (profile) face options in kyat-common.js (defaults unchanged):
//   face.sideBrow: custom profile brow line
//   face.sideTeary: softened lid, wet glint, light line on the lower lid, one small tear on the cheek
// and "khin_teary" (Daw Khin Mya, HTET_05 only) in story-chars.js.
const fs = require("fs"), [kc, sc] = process.argv.slice(2);
let k = fs.readFileSync(kc, "utf8");
if (!k.includes("F.sideTeary")) {
  const a = '    ln(g, "M56.2 25 L60.8 24.5", F.browCol || dark, F.brow || 1.1);';
  if (!k.includes(a)) throw "brow anchor";
  k = k.replace(a, '    if (F.sideTeary) { fillFlat(g, EL(58.7, 27.1, 1.45 * ek, 0.75 * ek), skin); ln(g, "M57.3 27.6 Q58.7 26.9 60.1 27.7", dark, 0.55); fillFlat(g, EL(59.15, 28.3, 0.42, 0.42), "#ffffff", 0.95);\n      ln(g, "M57.3 30.2 Q58.7 30.9 60.2 30.1", "#fffaf0", 0.45, 0.9); ln(g, "M58.3 30.8 Q58.1 31.6 58.15 32.1", "#f4f8ff", 0.35, 0.55); fillFlat(g, PD("M58.15 31.7 Q58.75 32.7 58.15 33.1 Q57.55 32.7 58.15 31.7 Z"), "#f4f8ff", 0.8); }\n    ln(g, F.sideBrow || "M56.2 25 L60.8 24.5", F.browCol || dark, F.brow || 1.1);');
  fs.writeFileSync(kc, k);
}
let s = fs.readFileSync(sc, "utf8");
if (!s.includes("khin_teary")) {
  const b = "const SK = {"; if (!s.includes(b)) throw "SK anchor";
  s = s.replace(b, '// Daw Khin Mya moved to tears (HTET_05 only): her own face settings plus inner brow drawn up, softened lid, wet eye, one small tear\nS.derive("daw_khin_mya", "khin_teary", [], { face: { shape: "round", mouth: "warm", thanaka: true, lines: true, dark: "#2A2420", browCol: "#6E6862", brow: 0.9, sideTeary: true, sideBrow: "M56.2 25.3 L60.8 23.7" } });\n' + b);
  const c = 'bust(g, "daw_khin_mya", 880, 168, 500, { dir: "left", variant: "night" });'; if (!s.includes(c)) throw "bust anchor";
  s = s.replace(c, 'bust(g, "khin_teary", 880, 168, 500, { dir: "left", variant: "night" });');
  fs.writeFileSync(sc, s);
}
console.log("ok");
