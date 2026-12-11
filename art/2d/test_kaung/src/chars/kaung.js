"use strict";
// Kaung Khant (176 cm). Oversized yellow hoodie (hood down by day, UP at night), black joggers, white shoes with red heels.
// Prop layer: phone on a gimbal in the LEFT hand, action camera on the chest strap, small crossbody bag on the RIGHT hip.
KY.chars.kaung = (variant = "day") => {
  const { tone, D, PD, RR, EL, P, group, ln, fillFlat, strap } = KY.h;
  const night = variant === "night";
  const Y = "#F2C230", YD = "#D9A91E", HAIR = "#15110F", BAG = "#2D2D30";
  return {
    id: "kaung", cm: 176, wide: 0.97, shW: 1.02, hipW: 0.9, lean: 0.03, skin: "#A87050", armK: 1.04, limbK: 0.9, hold: [false, true],
    face: { shape: "oval", mouth: "grin", eyeK: 1.3, dark: HAIR },
    sleeve: { col: Y, t: 1, cuff: true, cuffCol: YD, loose: 1.35 },
    lower: { type: "pants", col: "#26262A", legK: 0.86, hemK: 0.78 },
    feet: { type: "shoe", col: "#F2F2EE", heel: "#CF3B32", sole: "#bdbdb6" },
    earSide: !night,
    layers: ["prop"],
    torso(g, ctx) {
      const v = ctx.view;
      if (v === "front") {
        group(g, [P(RR(32.5, 45, 35, 63, 9), Y)]);
        if (!night) group(g, [P(PD("M37 47 Q50 38 63 47 Q50 51.5 37 47 Z"), YD, { lw: 0.6 })]);
        else ln(g, "M44 46.5 Q50 50 56 46.5", tone(Y, -0.25), 0.8);
        ln(g, "M46 48.5 L45.2 62 M54 48.5 L54.8 62", "#ffffff", 1.2);
        group(g, [P(PD("M40 82 L60 82 L62.5 96 L37.5 96 Z"), "#E3B42A", { lw: 0.6 })]);
        group(g, [P(RR(32.5, 100.5, 35, 7.5, 3), YD, { lw: 0.6 })]);
      } else if (v === "back") {
        group(g, [P(RR(32.5, 45, 35, 63, 9), Y, { vy: 0.2 })]); group(g, [P(RR(32.5, 100.5, 35, 7.5, 3), YD, { lw: 0.6 })]);
        if (!night) { group(g, [P(PD("M37 45.5 Q50 39.5 63 45.5 L60 69 Q50 75 40 69 Z"), YD, { lw: 0.7 })]); ln(g, "M41 50 Q50 46 59 50 L57 65 Q50 69 43 65 Z", "#C49520", 0.8); }
      } else {
        group(g, [P(RR(37.5, 45, 25.5, 63, 9), Y, { vy: 0.2 })]); group(g, [P(RR(37.5, 100.5, 25.5, 7.5, 3), YD, { lw: 0.6 })]);
        if (!night) group(g, [P(PD("M37.5 47 Q43 42 50.5 45 L48 66 Q41 69 37.5 63 Z"), YD, { lw: 0.7 })]);
        ln(g, "M57 49 L58.5 61", "#ffffff", 1.1);
      }
    },
    hair(g, ctx) {
      const v = ctx.view, spikes = () => group(g, [P(PD("M41.5 11.5 L43 6.8 L45.6 9.6 L47.6 5.4 L50.4 9 L53.2 5.2 L55 9.4 L57.6 7 L58.4 11.5 Z"), HAIR)]);
      if (v === "front") {
        if (!night) spikes();
        group(g, [P(PD("M37.5 25 Q36 8 51 8.6 Q64 9.4 62.5 25 Q61.5 19 58.5 18 L57.5 22.8 L55 17.5 L52.5 23 L50 17.6 L47.2 22.8 L45 17.6 L42.6 22.2 Q39.5 20 37.5 25 Z"), HAIR, { hi: 0.12 })]);
        if (night) { group(g, [P(PD("M33.5 43 Q30.5 5 50 4.6 Q69.5 5 66.5 43 Q63.5 38 62.6 27 Q61 15.6 50 15.2 Q39 15.6 37.4 27 Q36.5 38 33.5 43 Z"), Y, { vy: 0.4 })]); ln(g, "M38.6 27 Q39.5 17 50 16.6 Q60.5 17 61.4 27", tone(Y, -0.3), 0.9); }
      } else if (v === "back") {
        if (!night) { spikes(); group(g, [P(PD("M37.5 27 Q36 8 51 8.6 Q64 9.4 62.5 27 Q60 35 50 35.5 Q40 35 37.5 27 Z"), HAIR, { hi: 0.12 })]); }
        else { group(g, [P(PD("M33.5 42 Q30.5 5 50 4.6 Q69.5 5 66.5 42 Q50 47 33.5 42 Z"), Y, { vy: 0.3 })]); ln(g, "M50 6 L50 42", tone(Y, -0.2), 0.8); }
      } else {
        if (!night) spikes();
        group(g, [P(PD("M40 30 Q37 10 52 9 Q63 9.5 65.8 18 L61.5 18.4 L62.6 22.6 L58.6 19.6 L57 23.5 L54 20.4 Q51 21 49 22 Q47 27 47.5 32 Q43 34 40 30 Z"), HAIR, { hi: 0.12 })]);
        if (night) group(g, [P(PD("M36.5 41 Q32.5 6.5 51 5.6 Q64.5 6 66 16.6 Q60.6 16.4 58.4 21.4 Q57 30 58.6 40.6 Q47 44 36.5 41 Z"), Y, { vy: 0.3 })]);
      }
    },
    props: [
      { layer: "prop", z: (ctx) => KY.hipBagZ(ctx, 0), draw(g, ctx) { // strap + action cam + bag
        g.save(); ctx.TC(g); const v = ctx.view; KY.crossStrap(g, ctx, 1, 0, BAG, 2.4);
        KY.hipBag(g, ctx, 0, ctx.view === "side" ? 10 : 12, 9, BAG, "#3a3a3e");
        if (v === "front") { const x = ctx.X(1, 7); group(g, [P(RR(x - 3.6, 54, 7.2, 6, 1), "#444444")]); fillFlat(g, EL(x - 0.8, 57, 1.6, 1.6), "#111"); fillFlat(g, EL(x + 2.2, 55.3, 0.8, 0.8), "#E03A3A"); }
        else if (v === "side") { group(g, [P(RR(56.8, 52, 4.2, 6, 1), "#444444")]); fillFlat(g, RR(60.4, 53.4, 1, 3, 0.4), "#111"); fillFlat(g, EL(59, 52.6, 0.7, 0.7), "#E03A3A"); }
        g.restore();
      } },
      { layer: "prop", z: (ctx) => KY.handZ(ctx, 1), draw(g, ctx) { // phone on a gimbal, left hand
        const f = ctx.f, side = ctx.view === "side";
        KY.atHand(g, ctx, 1, (g) => {
          group(g, [P(RR(-1.7 * f, -15 * f, 3.4 * f, 16 * f, 1 * f), "#333333"), P(EL(0, -15.5 * f, 2.2 * f, 2.2 * f), "#222")]);
          if (side) group(g, [P(RR(-1.2 * f, -23 * f, 2.6 * f, 9.5 * f, 0.8 * f), "#111111")]);
          else { group(g, [P(RR(-6 * f, -22.5 * f, 12 * f, 7 * f, 1.2 * f), "#111111")]); if (ctx.view === "front") fillFlat(g, EL(3.6 * f, -20.8 * f, 1 * f, 1 * f), "#555"); else fillFlat(g, RR(-5 * f, -21.6 * f, 10 * f, 5.2 * f, 0.6 * f), "#2b3d52"); }
          group(g, [P(EL(0, 0, 3.6 * f, 4 * f), tone("#A87050", ctx.hands[1].far ? -0.17 : 0), { vy: 1 })]);
        });
      } },
    ],
  };
};
