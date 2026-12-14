// One-off: van prop seen from the front-left (depth drawn up-left so the front face with the windscreen is visible); tidy the pole.
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
s = s.replace("drawn up-right by (40,-66).", "drawn up-left by (-40,-66), so the front face shows on the left.");
const i = s.indexOf('prop("van",'), j = s.indexOf('prop("loudspeaker_pole",'), k = s.indexOf('P.push({ name: "tileset_preview"'); if (i < 0 || j < 0 || k < 0) throw "anchor";
let v = s.slice(i, j), pole = s.slice(j, k);
const rep = (a, b) => { if (!v.includes(a)) throw "van: " + a; v = v.split(a).join(b); };
rep("x0 = 20, x1 = 395", "x0 = 60, x1 = 435"); rep("dx = 40, dy = -66", "dx = -40, dy = -66");
rep("[[112, 182], [190, 260], [268, 338], [346, 386]]", "[[152, 222], [230, 300], [308, 378], [386, 426]]"); rep("for (const x of [106, 188])", "for (const x of [146, 228])");
rep('L(g, "M268 " + (yt + 64) + " L338 "', 'L(g, "M308 " + (yt + 64) + " L378 "'); rep("for (const wx of [86, 328])", "for (const wx of [126, 368])"); rep("g.ellipse(40 + i * 54", "g.ellipse(80 + i * 54");
pole = pole.replace(' g.save(); g.translate(x + d * 33, 39); g.rotate(d * -0.45); g.restore();', '').replace('\n  g.fillStyle = "rgba(156,100,50,0.35)"; g.beginPath(); g.ellipse(64, 40, 0.1, 0.1, 0, 0, TAU); g.fill();', '');
s = s.slice(0, i) + v + pole + s.slice(k); fs.writeFileSync(p, s); console.log("ok");
