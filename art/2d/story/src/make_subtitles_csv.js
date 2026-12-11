// Extracts every subtitle line for the 64 story images (sections 4-8) from the storyboard into story_subtitles.csv (keys,my,en).
const fs = require("fs");
const md = fs.readFileSync("C:/Users/khain/Projects/kyat-ywar/docs/story/cutscene_storyboard_v0.1.md", "utf8").split(/\r?\n/);
const ids = ["INTRO_01", "INTRO_02", "INTRO_03", "INTRO_04", "INTRO_05", "INTRO_06", "INTRO_07", "INTRO_08", "INTRO_09", "INTRO_10", "INTRO_11", "INTRO_12",
  "MATCH_START", "MATCH_MORNING_A", "MATCH_MORNING_B", "MATCH_BANISH", "MATCH_CAUGHT", "LOST_VIEW", "TRAVELERS_WIN_A", "TRAVELERS_WIN_B", "GHOST_WINS_A", "GHOST_WINS_B",
  "HTET_01", "HTET_02", "HTET_03", "HTET_04", "HTET_05", "MAY_01", "MAY_02", "MAY_03", "MAY_04", "ZAW_01", "ZAW_02", "ZAW_03", "ZAW_04",
  "SU_01", "SU_02", "SU_03", "SU_04", "KHIN_01", "KHIN_02", "KHIN_03", "KHIN_04", "KHIN_05", "KAUNG_01", "KAUNG_02", "KAUNG_03", "KAUNG_04", "KAUNG_05",
  "FEST_01", "FEST_02", "FEST_03", "FEST_04", "FEST_05", "FEST_06", "FEST_07", "FEST_08", "FEST_09", "EPI_01", "EPI_02", "EPI_03", "EPI_04", "EPI_05", "EPI_06"];
const q = (v) => '"' + v.replace(/"/g, '""') + '"';
const rows = [[q("keys"), q("my"), q("en")].join(",")];
for (const id of ids) {
  const h = md.findIndex((l) => new RegExp("^#{3,4} " + id + ":").test(l)); if (h < 0) throw new Error("no heading " + id);
  let my = null, en = null; for (let i = h + 1; i < md.length && !/^#{2,4} /.test(md[i]); i++) { const m = md[i].match(/^\s*- (MY|EN): (.*)$/); if (m) { if (m[1] === "MY") my = m[2].trim(); else en = m[2].trim(); } }
  if (!my || !en) throw new Error("no subtitles " + id);
  const ms = my.split(" / "), es = en.split(" / "); if (ms.length !== 2 || es.length !== 2) throw new Error("split " + id + " " + ms.length + " " + es.length);
  rows.push([q(`story.${id}.l1`), q(ms[0]), q(es[0])].join(",")); rows.push([q(`story.${id}.l2`), q(ms[1]), q(es[1])].join(","));
}
fs.writeFileSync("C:/Users/khain/Projects/kyat-ywar/art/2d/story/story_subtitles.csv", rows.join("\r\n") + "\r\n", "utf8");
console.log(rows.length - 1, "lines");
