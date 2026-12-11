"use strict";
// Zaw Min Htike (168 cm). Day: checked shirt open over a white vest, khaki longyi with a front knot, towel on the RIGHT
// shoulder (body). Night: + open dark olive-grey work jacket, towel over it. Prop layer: rubber torch in the LEFT hand.
KY.chars.zaw = (variant = "day") => {
  const { tone, D, PD, RR, EL, P, group, ln, fillFlat, check } = KY.h;
  const night = variant === "night";
  const SH = "#8A4A35", VEST = "#EDEAE2", HAIR = "#1F1B18", GREY = "#8C8780", TOWEL = "#D9D2BF", WJ = "#4F4A3E";
  const chk = (g, c = SH) => ({ fill: check(g, c) });
  const towel = (g, ctx) => {
    const v = ctx.view;
    if (v === "side") {
      if (ctx.near === 0) { group(g, [P(PD("M44 44.5 Q51 41 57.5 44.5 L60.5 46 L61.5 83 L55 83 L54.5 50 L45 50 L44 79 L38 79 L38.6 48 Q40 45 44 44.5 Z"), TOWEL, { vy: 0.2 })]); ln(g, "M55.5 83 L55.5 85.5 M57.5 83 L57.5 85.5 M59.5 83 L59.5 85.5 M39 79 L39 81.5 M41 79 L41 81.5 M43 79 L43 81.5", "#BFB7A1", 0.8); }
      else group(g, [P(PD("M44 46 Q50 42 56 46 L55 48 L45 48 Z"), TOWEL)]);
      return;
    }
    const cx = ctx.X(0, 12.5), len = v === "front" ? 85 : 80;
    group(g, [P(PD(D`M${cx - 6} 46 Q${cx} 42.5 ${cx + 6} 46 L${cx + 5.4} ${len} L${cx - 5.4} ${len} Z`), TOWEL, { vy: 0.15 })]);
    let fr = ""; for (let k = -4; k <= 4; k += 2) fr += D`M${cx + k} ${len} L${cx + k} ${len + 2.6} `; ln(g, fr, "#BFB7A1", 0.8);
    ln(g, D`M${cx - 5} ${len - 4} L${cx + 5} ${len - 4}`, "#C9C1AA", 0.8);
  };
  return {
    id: "zaw", cm: 168, wide: 1.16, shW: 1.1, hipW: 1.14, lean: 0.07, headDrop: 1.5, skin: "#8E5A3C", faceW: 1.06, stride: 0.85, limbK: 1.12,
    hold: [false, true],
    face: { shape: "square", mouth: "gruff", brow: 1.8, stubble: true, dark: HAIR, browShape: "M42 24.4 L47.8 25.4 M52.2 25.4 L58 24.4" },
    sleeve: night ? { col: WJ, t: 0.62, cuff: true, cuffCol: tone(WJ, -0.12) } : { col: SH, t: 0.55, cuff: true, cuffCol: tone(SH, -0.1), pat: true },
    lower: { type: "longyi", col: "#8B7D5A", knot: true, folds: true },
    feet: { type: "slipper", col: "#3B3A35", strap: "#2a2926" },
    layers: ["prop"],
    torso(g, ctx) {
      const v = ctx.view;
      if (v === "front") {
        group(g, [P(PD("M38 47 L62 47 Q66.5 78 63.5 105 L36.5 105 Q33.5 78 38 47 Z"), VEST)]);
        ln(g, "M44.5 47.5 Q50 53 55.5 47.5", tone(VEST, -0.2), 0.8);
        group(g, [P(PD("M31.5 55 Q31.5 47 40 47 L44.5 47 L43 105 L31.5 105 Z"), SH, chk(g)), P(PD("M68.5 55 Q68.5 47 60 47 L55.5 47 L57 105 L68.5 105 Z"), SH, { ...chk(g), lo: 0.36 })]);
        group(g, [P(PD("M44.5 47 L40 47.5 L44 56 Z"), tone(SH, -0.15), { lw: 0.5 }), P(PD("M55.5 47 L60 47.5 L56 56 Z"), tone(SH, -0.15), { lw: 0.5 })]);
        if (night) group(g, [P(PD("M30 56 Q30 46.5 39 46.5 L42.5 46.5 L40.5 107 L30 107 Z"), WJ), P(PD("M70 56 Q70 46.5 61 46.5 L57.5 46.5 L59.5 107 L70 107 Z"), WJ, { lo: 0.36 })]);
      } else if (v === "back") {
        group(g, [P(RR(31.5, 47, 37, 59, 9), SH, { ...chk(g), vy: 0.2 })]);
        if (night) { group(g, [P(RR(30, 46.5, 40, 61, 9), WJ, { vy: 0.2 })]); ln(g, "M50 50 L50 106", tone(WJ, -0.25), 0.8); }
      } else {
        group(g, [P(PD("M50 47 L58 47 Q67 72 64.5 105 L50 105 Z"), VEST)]);
        group(g, [P(RR(37.5, 47, 22, 59, 9), SH, { ...chk(g), vy: 0.2 })]);
        if (night) group(g, [P(RR(36.5, 46.5, 23.5, 61, 9), WJ, { vy: 0.2 })]);
        group(g, [P(PD("M45 46.5 L55 45 L56 50 L47.5 51.5 Z"), tone(night ? WJ : SH, -0.15), { lw: 0.5 })]);
      }
    },
    overlay: towel,
    hair(g, ctx) {
      const v = ctx.view;
      if (v === "front") {
        group(g, [P(PD("M37.2 27.5 Q35.5 9.4 50 9.3 Q64.5 9.4 62.8 27.5 Q61.8 21 59 19.6 L57.4 21.6 L56 18.6 L53 21 L50.5 18.2 L47.6 21.2 L45 18.6 L43.2 21.4 L41.4 19.8 Q38.6 21.5 37.2 27.5 Z"), HAIR, { hi: 0.1 })]);
        fillFlat(g, PD("M37.3 27 Q36.6 21 38.6 18.5 L40.4 20.2 Q38.6 22.5 38.4 27 Z"), GREY); fillFlat(g, PD("M62.7 27 Q63.4 21 61.4 18.5 L59.6 20.2 Q61.4 22.5 61.6 27 Z"), GREY);
      } else if (v === "back") {
        group(g, [P(PD("M37.3 28.5 Q35.6 9.6 50 9.2 Q64.4 9.6 62.7 28.5 L61.5 32 L59.5 30.6 L57.5 34.2 L55 32.4 L52.5 35.4 L50 33 L47.5 35.4 L45 32.4 L42.5 34.2 L40.5 30.6 L38.5 32 Z"), HAIR, { hi: 0.1 })]);
        fillFlat(g, PD("M37.4 28 Q36.4 21 38 18 L39.4 25 Z"), GREY); fillFlat(g, PD("M62.6 28 Q63.6 21 62 18 L60.6 25 Z"), GREY);
      } else {
        group(g, [P(PD("M40.3 31.5 Q37 11 52 9.6 Q62 9.8 64.2 20 L61.5 19.6 L61.8 22 L58.6 20.4 Q55 20 52 21.4 L48.6 22 Q47 26 47.4 31 L44.5 33 L42.6 31.2 Z"), HAIR, { hi: 0.1 })]);
        fillFlat(g, PD("M47.2 22.4 L50.6 21.8 Q49.6 26 49.8 29.5 L47.4 30.5 Q47 26 47.2 22.4 Z"), GREY);
      }
    },
    props: [{ layer: "prop", z: (ctx) => KY.handZ(ctx, 1), draw(g, ctx) {
      const f = ctx.f;
      KY.atHand(g, ctx, 1, (g) => {
        group(g, [P(RR(-4 * f, -2.8 * f, 20 * f, 5.6 * f, 1.4 * f), "#2B2B2B"), P(RR(14.5 * f, -3.7 * f, 6 * f, 7.4 * f, 1.4 * f), "#232323")]);
        fillFlat(g, RR(10.5 * f, -2.85 * f, 2.4 * f, 5.7 * f, 0.4 * f), "#E3B341");
        fillFlat(g, EL(20.6 * f, 0, 0.9 * f, 3.1 * f), "#F4EBC3");
        group(g, [P(EL(0, 0, 3.6 * f, 4 * f), tone("#8E5A3C", ctx.hands[1].far ? -0.17 : 0), { vy: 1 })]);
      }, true);
    } }],
  };
};
