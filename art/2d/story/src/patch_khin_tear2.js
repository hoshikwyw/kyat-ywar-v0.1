// One-off: face.tearK (tear size, default 1 = unchanged) and face.glintK for face.sideTeary; khin_teary uses a bigger tear.
const fs = require("fs"), [kc, sc] = process.argv.slice(2);
let k = fs.readFileSync(kc, "utf8");
const a = 'fillFlat(g, EL(59.15, 28.3, 0.42, 0.42), "#ffffff", 0.95);';
const b = 'ln(g, "M59.7 30.7 Q59.95 31.5 60 32.1", "#f4f8ff", 0.4, 0.6); { const td = PD("M60 31.7 Q60.65 32.75 60 33.2 Q59.35 32.75 60 31.7 Z"); fillFlat(g, td, "#f4f8ff", 0.85); ln(g, td.p, tone(skin, -0.3), 0.18, 0.7); }';
if (!k.includes("F.tearK")) {
  if (!k.includes(a) || !k.includes(b)) throw "anchor";
  k = k.replace(a, 'if (F.glintK) fillFlat(g, EL(59.15, 28.3, 0.42 * F.glintK, 0.42 * F.glintK), "#ffffff", 0.95); else ' + a);
  k = k.replace(b, 'if (F.tearK) { const q = F.tearK, ty = 32.2 + q * 0.9; ln(g, D`M59.7 30.6 Q59.6 ${(30.6 + ty) / 2} 59.3 ${ty + 0.1}`, "#f4f8ff", 0.5, 0.7); ln(g, D`M59.95 30.7 Q59.85 ${(30.7 + ty) / 2} 59.55 ${ty}`, tone(skin, -0.25), 0.15, 0.5);\n        const td = PD(D`M59.3 ${ty} Q${59.3 + 0.65 * q} ${ty + 1.05 * q} 59.3 ${ty + 1.5 * q} Q${59.3 - 0.65 * q} ${ty + 1.05 * q} 59.3 ${ty} Z`); fillFlat(g, td, "#eef4fb", 0.92); ln(g, td.p, tone(skin, -0.38), 0.24, 0.85); fillFlat(g, EL(59.1, ty + 0.95 * q, 0.16 * q, 0.22 * q), "#ffffff", 1); }\n      else { ' + b + ' }');
  fs.writeFileSync(kc, k);
}
let s = fs.readFileSync(sc, "utf8");
if (!s.includes("tearK")) { const c = 'sideTeary: true, sideBrow:'; if (!s.includes(c)) throw "khin anchor"; s = s.replace(c, 'sideTeary: true, tearK: 2.6, glintK: 1.35, sideBrow:'); fs.writeFileSync(sc, s); }
console.log("ok");
