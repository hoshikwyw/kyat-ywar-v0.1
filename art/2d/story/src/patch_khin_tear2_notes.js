// One-off: story_notes.md HTET_05 entry, bigger tear (2026-12-11).
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const rep = (a, b) => { if (!s.includes(a)) throw "anchor: " + a.slice(0, 50); s = s.replace(a, b); };
rep("one small tear on her cheek).", "one clear tear on a wet track down her cheek, beside her hand).");
rep("`face.sideTeary` and `face.sideBrow`; only HTET_05 uses them.", "`face.sideTeary` and `face.sideBrow`, sized with `face.tearK` 2.6 and `face.glintK` 1.35; only HTET_05 uses them.");
fs.writeFileSync(p, s); console.log("ok");
