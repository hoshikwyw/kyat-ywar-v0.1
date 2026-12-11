"use strict";
// May Thu Kyaw (157 cm). Day: teal blouse, navy htamein. Night: + open cream cardigan. Watch on the RIGHT wrist (body).
// Prop layer: khaki first-aid pouch on the RIGHT hip, strap from the LEFT shoulder.
KY.chars.may_thu = (variant = "day") => {
  const { tone, D, PD, RR, EL, P, group, ln, fillFlat } = KY.h;
  const night = variant === "night";
  const TEAL = "#3F7F7A", CARD = "#EFE6D2", HAIR = "#1B1714", POUCH = "#A8946A", STRAPC = "#8B7A55";
  return {
    id: "may_thu", cm: 157, wide: 0.92, hipW: 0.95, lean: 0.01, skin: "#C48C66", stride: 0.8,
    face: { shape: "round", mouth: "calm", dark: HAIR },
    sleeve: night ? { col: CARD, t: 1, cuff: true, cuffCol: tone(CARD, -0.08), loose: 1.3 } : { col: TEAL, t: 0.3, cuff: false },
    lower: { type: "longyi", col: "#2E3550", bands: [0.42, 0.62, 0.82], bandCol: "#46517E" },
    feet: { type: "sandal", col: "#5B3A28", strap: "#5B3A28" },
    layers: ["prop"],
    armDecor(g, ctx, s, A) { // digital watch, character's right wrist
      if (s !== 0) return; const w = A.wr, a = A.ang, f = ctx.f;
      g.save(); g.translate(w.x, w.y); g.rotate(a);
      group(g, [P(RR(-1.6 * f, -3.6 * f, 3.2 * f, 7.2 * f, 0.8 * f), A.far ? "#151515" : "#222222", { lw: 0.5, flat: true })]);
      if (ctx.view !== "back" || true) fillFlat(g, RR(-1.1 * f, -1.6 * f, 2.2 * f, 3.2 * f, 0.5 * f), A.far ? tone("#9FD3C7", -0.2) : "#9FD3C7");
      g.restore();
    },
    torso(g, ctx) {
      const v = ctx.view;
      if (v === "front") {
        group(g, [P(RR(36.5, 46, 27, 59, 7), TEAL)]);
        fillFlat(g, PD("M45.4 46 Q50 52.5 54.6 46 Z"), "#C48C66");
        ln(g, "M45.4 46.2 Q50 52.5 54.6 46.2", tone(TEAL, -0.3), 0.8); ln(g, "M52 51 Q56 56 56.5 66", tone(TEAL, -0.25), 0.8);
        if (night) group(g, [P(PD("M33.5 53 Q33.5 46 40 46 L44.6 46 L44 106 L33.5 106 Z"), CARD), P(PD("M66.5 53 Q66.5 46 60 46 L55.4 46 L56 106 L66.5 106 Z"), CARD, { lo: 0.34 })]);
      } else if (v === "back") {
        group(g, [P(night ? RR(33.5, 46, 33, 60, 7) : RR(36.5, 46, 27, 59, 7), night ? CARD : TEAL, { vy: 0.2 })]);
        if (night) ln(g, "M35 102.5 L65 102.5", tone(CARD, -0.15), 0.8);
      } else {
        group(g, [P(RR(40, 46, 20.5, 59, 7.5), TEAL, { vy: 0.2 })]);
        if (night) { group(g, [P(PD("M46 46 L57 46 L58 105 L38.5 105 L38.5 54 Q38.5 46 46 46 Z"), CARD, { vy: 0.2 })]); ln(g, "M57.4 50 L58 104", tone(CARD, -0.2), 0.8); }
      }
    },
    hair(g, ctx) {
      const v = ctx.view;
      if (v === "front") { group(g, [P(PD("M37.8 27 Q36 9.6 50 9.4 Q64 9.6 62.2 27 Q61 18 54 16 Q50 15.2 50 17 Q50 15.2 46 16 Q39 18 37.8 27 Z"), HAIR, { hi: 0.12 })]); ln(g, "M50 10 L50 16.5", "#3a312b", 0.8); ln(g, "M42 13.5 Q46 11 49 11", "#3a312b", 1.2); }
      else if (v === "back") {
        group(g, [P(PD("M37.4 28.5 Q35.6 9.6 50 9.2 Q64.4 9.6 62.6 28.5 Q61 33.5 50 34.5 Q39 33.5 37.4 28.5 Z"), HAIR, { hi: 0.12 }), P(EL(50, 35.8, 7, 5.6), HAIR)]);
        ln(g, "M42 16 Q46 26 48 31 M58 16 Q54 26 52 31 M50 11 L50 31", "#3a312b", 0.8); group(g, [P(RR(44.5, 30.2, 11, 2.6, 1), TEAL, { lw: 0.5 })]);
      } else {
        group(g, [P(PD("M40 31 Q37 11 52 9.6 Q62 10 63.6 21 Q57 16.5 50 17.5 Q47 22 47.5 31 Q43 34 40 31 Z"), HAIR, { hi: 0.12 }), P(EL(39.2, 33.5, 5.4, 6), HAIR)]);
        group(g, [P(RR(42.3, 28, 2.6, 8.5, 1), TEAL, { lw: 0.5 })]); ln(g, "M45 13 Q52 11 59 14", "#3a312b", 1.1);
      }
    },
    props: [{ layer: "prop", z: (ctx) => KY.hipBagZ(ctx, 0), draw(g, ctx) {
      g.save(); ctx.TC(g);
      if (ctx.view !== "side" || ctx.near === 0) KY.crossStrap(g, ctx, 1, 0, STRAPC, 2.2); else KY.crossStrap(g, ctx, 1, 0, STRAPC, 2.2);
      KY.hipBag(g, ctx, 0, 13, 12, POUCH, "#95825A", (g, x, y, w) => ln(g, D`M${x + w / 2 - 2} ${y + 6.5} L${x + w / 2 + 2} ${y + 6.5}`, "#7d6c49", 0.8));
      g.restore();
    } }],
  };
};
