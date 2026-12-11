"use strict";
// Ghost form (~185 cm). Clean, solid sprite: no fade, smear, scratches or drips (those are a Godot shader).
// Very thin, long arms and hands, head tilted forward and down, dark featureless face blot, long wet hair,
// faded festival clothes from about fifty years ago (cream blouse, diagonal sash, longyi to the ground hiding the feet). Floats.
KY.chars.ghost = () => {
  const { tone, D, PD, RR, EL, P, group, ln, fillFlat, strap } = KY.h;
  const BL = "#D8CDB4", SASH = "#A8806A", HAIR = "#2a241c", SKIN = "#B8A98A";
  const strands = (g, list, w = 1.6) => list.forEach((d) => { ln(g, d, "#1b1512", w + 1.2); ln(g, d, HAIR, w); });
  return {
    id: "ghost", ghost: true, cm: 185, wide: 0.8, shW: 0.88, hipW: 0.85, lean: 0.08, skin: SKIN, armK: 1.2, handK: 1.55, limbK: 0.78, wristK: 0.9,
    headDrop: 3, headTilt: 0.38, headSquash: 0.93, neckW: 7,
    face: { blank: true },
    sleeve: { col: BL, t: 0.8, cuff: false },
    lower: { type: "ghost", col: "#9C8B6A", bands: [0.55, 0.75], bandCol: "#8C7A5B", flare: 17 },
    feet: { type: "shoe", col: "#000000" },
    layers: [],
    torso(g, ctx) {
      const v = ctx.view;
      if (v === "front" || v === "back") {
        group(g, [P(PD("M38 48 Q38 45 44 44.5 L56 44.5 Q62 45 62 48 L63 104 L37 104 Z"), BL)]);
        g.save(); g.clip(PD("M38 48 Q38 45 44 44.5 L56 44.5 Q62 45 62 48 L63 104 L37 104 Z").p);
        strap(g, D`M${ctx.X(1, 12)} 47 L${ctx.X(0, 13)} 93`, SASH, 3); g.restore();
        if (v === "front") ln(g, "M45.5 45 Q50 50 54.5 45", tone(BL, -0.25), 0.8);
      } else {
        group(g, [P(RR(41, 44.5, 19, 60, 7), BL, { vy: 0.2 })]);
        g.save(); g.clip(RR(41, 44.5, 19, 60, 7).p); strap(g, "M45 46 L60 80", SASH, 3); g.restore();
      }
    },
    hairBack(g, ctx) { // long wet hair behind the head (front view: behind the shoulders; back view: down the back)
      const v = ctx.view;
      if (v === "front") group(g, [P(PD("M37 22 Q36 8 50 7.5 Q64 8 63 22 L66 58 Q60 62 56 56 L44 56 Q40 62 34 58 Z"), HAIR, { hi: 0.05 })]);
      else if (v === "back") { group(g, [P(PD("M37 24 Q36 8 50 7.5 Q64 8 63 24 L65.5 70 Q62 76 58 72 Q54 80 50 75 Q46 80 42 72 Q38 76 34.5 70 Z"), HAIR, { hi: 0.06 })]); ln(g, "M42 30 L41 70 M46 32 L46 74 M50 30 L50 74 M54 32 L54 74 M58 30 L59 70", "#3a3226", 0.7); }
      else group(g, [P(PD("M42 14 Q40 30 38 50 Q36 68 40 76 Q44 72 45 62 Q47 46 50 30 Z"), HAIR, { hi: 0.05 })]);
    },
    hair(g, ctx) {
      const v = ctx.view;
      if (v === "front") {
        group(g, [P(PD("M37.4 28 Q35.4 7.6 50 7.4 Q64.6 7.6 62.6 28 Q61 15.5 50 14.6 Q39 15.5 37.4 28 Z"), HAIR, { hi: 0.06 })]);
        strands(g, ["M39.5 16 Q37.5 34 38.4 52", "M42.4 15 Q41.5 30 42.4 44", "M60.5 16 Q62.5 34 61.6 52", "M57.6 15 Q58.5 30 57.6 44", "M48 14.8 Q47 22 47.6 30"], 1.6);
      } else if (v === "back") {
        group(g, [P(PD("M37.4 28.5 Q35.6 8 50 7.6 Q64.4 8 62.6 28.5 Q61 37 50 38 Q39 37 37.4 28.5 Z"), HAIR, { hi: 0.06 })]);
        strands(g, ["M41 26 Q40 38 41.6 50", "M50 28 Q49.4 40 50.4 54", "M59 26 Q60 38 58.4 50"], 1.6);
      } else {
        group(g, [P(PD("M40 32 Q37 9 52 8 Q63 8.4 65 18 Q58 13 52 14.6 Q49 22 49.6 32 Q44 36 40 32 Z"), HAIR, { hi: 0.06 })]);
        strands(g, ["M60 13.8 Q63.5 22 62.6 34", "M56 14 Q57 26 55.6 38", "M47 22 Q45 34 44 48"], 1.5);
      }
    },
    props: [],
  };
};
