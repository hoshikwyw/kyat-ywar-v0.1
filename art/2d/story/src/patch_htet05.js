// One-off: HTET_05 redrawn after the storyboard fix (2026-12-11): the phone shows the FEST_03 gathering photo with the glare on the
// empty back-row place; Daw Khin Mya looks up from the phone to Htet's face.
const fs = require("fs"), p = process.argv[2]; let s = fs.readFileSync(p, "utf8");
const i = s.indexOf('S.add("HTET_05"'), j = s.indexOf("// ================= MAY THU", i); if (i < 0 || j < 0) throw "anchor";
s = s.slice(0, i) + `S.add("HTET_05", dir("htet"), (g) => {
  lanternRoom(g, 1120, 100);
  bust(g, "htet", 470, 70, 560, { variant: "night" });
  // Daw Khin Mya: lower than Htet, profile turned to him with her chin lifted, looking up at his face; hand at her mouth
  g.save(); g.translate(880, 560); g.rotate(0.13); g.translate(-880, -560);
  bust(g, "daw_khin_mya", 880, 150, 500, { dir: "left", variant: "night" });
  S.hand(g, 806, 386, -0.9, 170, 3.9, SK.khin, "#A0525B");
  g.restore();
  // the phone held towards us: Thazin's photo, the same gathering as FEST_03; the glare falls on the empty back-row place
  S.hand(g, 500, 560, -1.1, 200, 4.4, SK.htet, CL.jacket); S.hand(g, 740, 560, -2.0, 200, 4.4, SK.htet, CL.jacket);
  const photo = S.off(g, (x) => { S.gathering(x, { gap: 12, blur: 1.8 }); light(x, 900, 80, 700, "#ffd890", 0.18); S.fin.old(x, { amt: 0.9, haze: 0.28, stains: 2, seed: 403 }); });
  S.phone(g, 620, 470, 300, 180, -0.03, (x, w, h) => { x.drawImage(photo, 0, 0, w, h); x.save(); x.globalCompositeOperation = "screen"; const gx = w * (898 / 1280), gy = h * (400 / 720), gr = x.createRadialGradient(gx, gy, 1, gx, gy, w * 0.11); gr.addColorStop(0, "rgba(255,250,235,0.6)"); gr.addColorStop(1, "rgba(255,250,235,0)"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.restore(); }, { glowCol: "#fff2d0" });
  S.fin.modern(g, { warm: 0.16, vig: 0.5, calm: 0.5, seed: 305 });
});

` + s.slice(j);
fs.writeFileSync(p, s); console.log("ok");
