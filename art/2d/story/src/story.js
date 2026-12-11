"use strict";
// Story images exporter entry: turns window.STORY into pieces (1920x1080 master + 1280x720 copy) + contact sheets.
(() => {
const P = (window.PIECES = []), W = 1280, H = 720;
const run = (s) => (g) => { g.save(); g.fillStyle = "#000"; g.fillRect(0, 0, W, H); s.draw(g); g.restore(); };
for (const s of window.STORY) P.push({ name: s.id.toLowerCase(), w: W, h: H, dir: s.dir || "", scales: [["", 1.5], ["_1280", 1]], draw: run(s) });
// contact sheets (draw each scene small); cols x rows of 16:9 thumbs with gaps
const sheet = (name, dir, list, cols, groups) => { const tw = 300, th = 169, gap = 14, rows = groups ? groups.reduce((t, gr) => t + Math.ceil(list.filter((s) => s.group === gr).length / cols), 0) : Math.ceil(list.length / cols);
  const w = cols * tw + (cols + 1) * gap, h = rows * th + (rows + 1) * gap;
  P.push({ name, w, h, dir, scales: [["", 1]], draw: (g) => { g.fillStyle = "#1A1714"; g.fillRect(0, 0, w, h); let r = 0, c = 0, gi = 0;
    list.forEach((s, j) => { if (groups && j > 0 && s.group !== list[j - 1].group && c !== 0) { r++; c = 0; } const x = gap + c * (tw + gap), y = gap + r * (th + gap); g.save(); g.beginPath(); g.rect(x, y, tw, th); g.clip(); g.translate(x, y); g.scale(tw / W, th / H); run(s)(g); g.restore(); g.strokeStyle = "rgba(237,227,207,0.5)"; g.lineWidth = 1; g.strokeRect(x + 0.5, y + 0.5, tw - 1, th - 1); c++; if (c >= cols) { c = 0; r++; } }); } }); };
const first = window.STORY.filter((s) => !s.dir), chars = window.STORY.filter((s) => (s.dir || "").startsWith("characters")).map((s) => Object.assign({ group: s.dir }, s));
const fest = window.STORY.filter((s) => s.dir === "festival"), epi = window.STORY.filter((s) => s.dir === "epilogue");
if (fest.length) sheet("festival_preview", "festival", fest, 3, null);
if (epi.length) sheet("epilogue_preview", "epilogue", epi, 3, null);
if (first.length) sheet("story_preview", "", first, 4, null);
if (chars.length) { const groups = [...new Set(chars.map((s) => s.group))]; sheet("characters_preview", "characters", chars, 5, groups); }
})();
