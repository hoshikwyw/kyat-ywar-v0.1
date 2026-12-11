// One-off: story_notes.md FEST_02 entry after the pose/shirt fix.
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const rep = (a, b) => { if (!s.includes(a)) throw "anchor: " + a.slice(0, 50); s = s.replace(a, b); };
rep("The young grandfather stands facing us by the shade, clearly visible (he has given up his seat).", "The young grandfather stands in side view beside the shaded plank seat he has given up, turned towards the feverish girl, one arm held out towards her and the seat.");
rep("slightly slimmer, in a plain white shirt, checked longyi and slippers, with no camera, bag or jacket. The kit has no gesture for offering the seat, so it is shown by him standing beside the shade.", "slightly slimmer, in a plain white band-collar shirt (no lapels, no pocket), checked longyi and slippers, with no camera, bag or jacket. The pose is the sprite's side view with the near arm set forward by an arm hook (`htet_young_offer`). His expression is neutral and calm, because the side view has no smile short of a grin, and his eyes look ahead rather than down at her.");
fs.writeFileSync(p, s); console.log("ok");
