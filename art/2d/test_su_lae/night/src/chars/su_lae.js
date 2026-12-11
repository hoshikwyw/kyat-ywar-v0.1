"use strict";
// Su Lae Yee (160 cm). Navy work jacket with orange hi-vis bands (an "H" on the back), cargo trousers, safety boots.
// Prop layer "prop": tool bag on the LEFT hip (strap from the right shoulder) + signal meter in the RIGHT hand.
// Prop layer "lamp": headlamp, around the neck by day, on the head at night.
KY.chars.su_lae = (variant = "day") => {
  const { tone, D, PD, RR, EL, P, group, ln, fillFlat, clipTo, CAP, lerpP } = KY.h;
  const night = variant === "night";
  const NAVY = "#243556", OR = "#F07F1E", HAIR = "#1A1614", BAG = "#5A4632";
  const bands = (g, shape, vert) => clipTo(g, shape, () => {
    g.fillStyle = OR; g.fillRect(0, 72, 100, 4); g.fillRect(0, 82, 100, 4);
    if (vert) { g.fillRect(41, 46, 4, 30); g.fillRect(55, 46, 4, 30); }
  });
  return {
    id: "su_lae", cm: 160, wide: 0.97, lean: 0.0, skin: "#B98060", hold: [true, false],
    face: { shape: "heart", mouth: "confident", dark: HAIR },
    sleeve: { col: NAVY, t: 1, cuff: true, cuffCol: tone(NAVY, -0.2) },
    lower: { type: "pants", col: "#4A4A44", pocket: "#3D3D38" },
    feet: { type: "boot", col: "#3A2E24", sole: "#1E1814" },
    earSide: false,
    layers: ["prop", "lamp"],
    armDecor(g, ctx, s, A) { // orange band round each sleeve
      const a = lerpP(A.sh, A.el, 0.58), b = lerpP(A.sh, A.el, 0.72), r = 5.0 * ctx.f + 0.7 * ctx.f;
      group(g, [P(CAP(a, b, r, r * 0.97), A.far ? tone(OR, -0.17) : OR, { lw: 0.45 })]);
    },
    torso(g, ctx) {
      const v = ctx.view;
      if (v === "front") {
        const j = RR(35, 46, 30, 60, 7); group(g, [P(j, NAVY)]); bands(g, j, false);
        ln(g, "M50 48 L50 105", "#1A2640", 1); group(g, [P(RR(42, 44, 16, 5, 2), tone(NAVY, -0.12), { lw: 0.5 })]);
        ln(g, "M36 101.5 L64 101.5", "#1A2640", 0.8, 0.8);
      } else if (v === "back") {
        const j = RR(35, 46, 30, 60, 7); group(g, [P(j, NAVY, { vy: 0.2 })]); bands(g, j, true);
        group(g, [P(RR(42, 44.5, 16, 4.5, 2), tone(NAVY, -0.12), { lw: 0.5 })]);
      } else {
        const j = RR(38.5, 46, 22.5, 60, 8); group(g, [P(j, NAVY, { vy: 0.2 })]); bands(g, j, false);
        group(g, [P(PD("M46 46 L55.5 44.5 L56.5 50 L48.5 51.5 Z"), tone(NAVY, -0.12), { lw: 0.5 })]);
      }
    },
    hair(g, ctx) {
      const v = ctx.view;
      if (v === "front") { group(g, [P(PD("M36 34 Q34.2 9.4 50 9.2 Q65.8 9.4 64 34 L60.6 34 Q61 26 60.4 21 L39.6 21 Q39 26 39.4 34 Z"), HAIR, { hi: 0.12 })]); ln(g, "M41 14 Q50 10.5 59 14", "#3a312b", 1.2); }
      else if (v === "back") { group(g, [P(PD("M36 35 Q34.2 9.4 50 9.2 Q65.8 9.4 64 35 Q50 37.5 36 35 Z"), HAIR, { hi: 0.12 })]); ln(g, "M41 14 Q50 10.5 59 14", "#3a312b", 1.2); }
      else { group(g, [P(PD("M38.5 35.5 Q36.5 10 52 9.6 Q63 10 64.4 21.5 L57 21.5 Q53.5 22 52.5 26 L50 26 Q48.6 31 50.4 35.6 Q44 37 38.5 35.5 Z"), HAIR, { hi: 0.12 })]); ln(g, "M43 14 Q50 11 58 13", "#3a312b", 1.2); }
    },
    props: [
      { layer: "prop", z: (ctx) => KY.hipBagZ(ctx, 1), draw(g, ctx) { // tool bag, left hip
        g.save(); ctx.TC(g); KY.crossStrap(g, ctx, 0, 1, BAG, 2.5);
        KY.hipBag(g, ctx, 1, ctx.view === "side" ? 12 : 17, 14, BAG, "#4A3828", (g, x, y, w) => { group(g, [P(RR(x + w * 0.6, y - 6, 2.4, 7, 0.6), "#9A9A9A", { lw: 0.5 })]); });
        g.restore();
      } },
      { layer: "prop", z: (ctx) => KY.handZ(ctx, 0), draw(g, ctx) { // signal meter, right hand
        const f = ctx.f, side = ctx.view === "side";
        KY.atHand(g, ctx, 0, (g) => {
          if (side) { group(g, [P(RR(-2.5 * f, -10 * f, 5 * f, 13 * f, 1.2 * f), "#2E2E2E")]); fillFlat(g, RR(-1.5 * f, -8.6 * f, 2.6 * f, 4.4 * f, 0.4 * f), "#7FD1A0"); }
          else { group(g, [P(RR(-5 * f, -11 * f, 10 * f, 14 * f, 1.6 * f), "#2E2E2E")]); if (ctx.view === "front") fillFlat(g, RR(-3.4 * f, -9.4 * f, 6.8 * f, 5 * f, 0.6 * f), "#7FD1A0"); }
          group(g, [P(EL(0, 1 * f, 3.6 * f, 3.6 * f), tone("#B98060", ctx.hands[0].far ? -0.17 : 0), { vy: 1 })]);
        });
      } },
      { layer: "lamp", z: (ctx) => (ctx.view === "side" ? 52 : 51), draw(g, ctx) {
        const v = ctx.view, LAMP = "#2E2E2E", LENS = "#EDEDED";
        g.save();
        if (!night) { // around the neck
          ctx.TC(g);
          if (v === "front") { ln(g, "M42.5 47 Q50 50.5 57.5 47", "#1b1512", 3.2); ln(g, "M42.5 47 Q50 50.5 57.5 47", LAMP, 1.8); group(g, [P(EL(50, 50.6, 3, 2.6), LAMP), P(EL(50, 50.8, 1.9, 1.6), LENS, { line: false })]); }
          else if (v === "back") { ln(g, "M42.5 48.5 Q50 46 57.5 48.5", "#1b1512", 3.2); ln(g, "M42.5 48.5 Q50 46 57.5 48.5", LAMP, 1.8); }
          else { ln(g, "M47 47.5 L56.5 48.5", "#1b1512", 3.2); ln(g, "M47 47.5 L56.5 48.5", LAMP, 1.8); group(g, [P(RR(55.5, 46.2, 3.6, 4.6, 1), LAMP)]); fillFlat(g, RR(58.4, 47, 0.9, 3, 0.3), LENS); }
        } else { // on the head
          ctx.HC(g);
          if (v === "front") { ln(g, "M37.6 18 Q50 13.6 62.4 18", "#1b1512", 3.4); ln(g, "M37.6 18 Q50 13.6 62.4 18", LAMP, 2); group(g, [P(RR(46, 12.4, 8, 5.6, 1.6), LAMP)]); fillFlat(g, EL(50, 15.2, 2.4, 2), LENS); }
          else if (v === "back") { ln(g, "M37.4 19.5 Q50 23 62.6 19.5", "#1b1512", 3.4); ln(g, "M37.4 19.5 Q50 23 62.6 19.5", LAMP, 2); group(g, [P(RR(46.5, 19.6, 7, 3.4, 1), "#222")]); }
          else { ln(g, "M39.6 21.5 Q50 17 62.5 15.2", "#1b1512", 3.4); ln(g, "M39.6 21.5 Q50 17 62.5 15.2", LAMP, 2); group(g, [P(RR(60, 11.8, 4.6, 6.4, 1.4), LAMP)]); fillFlat(g, RR(63.8, 12.8, 1, 4.4, 0.4), LENS); }
        }
        g.restore();
      } },
    ],
  };
};
