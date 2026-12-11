"use strict";
// Daw Khin Mya (150 cm). Cream eingyi, maroon htamein with gold waves, rose shawl (night: wrapped closer),
// grey bun on top with a gold comb, thanaka. Prop layer: woven bag on the RIGHT hip (strap from the left shoulder)
// and reading glasses on a cord.
KY.chars.daw_khin_mya = (variant = "day") => {
  const { tone, D, PD, RR, EL, P, group, ln, fillFlat } = KY.h;
  const night = variant === "night";
  const BL = "#F2EBDD", ROSE = "#A0525B", HAIR = "#9A958E", GOLD = "#C9A24B", BAG = "#6F7F5E";
  const fringe = (g, x0, x1, y) => { let s = ""; for (let x = x0; x <= x1; x += 2) s += D`M${x} ${y} L${x} ${y + 2.4} `; ln(g, s, tone(ROSE, -0.2), 0.8); };
  return {
    id: "daw_khin_mya", cm: 150, wide: 0.88, hipW: 0.9, lean: -0.02, skin: "#C29070", stride: 0.62,
    face: { shape: "round", mouth: "warm", thanaka: true, lines: true, dark: "#2A2420", browCol: "#6E6862", brow: 0.9 },
    sleeve: { col: BL, t: 1, cuff: false },
    lower: { type: "longyi", col: "#7B2F3A", wave: GOLD },
    feet: { type: "slipper", col: "#2B1E24", strap: "#3a2a30" },
    layers: ["prop"],
    torso(g, ctx) {
      const v = ctx.view;
      if (v === "front") { group(g, [P(RR(37, 46, 26, 58, 6), BL)]); ln(g, "M50 50 L50 103", tone(BL, -0.12), 0.8); ln(g, "M45.5 46.4 Q50 51 54.5 46.4", tone(BL, -0.15), 0.8); }
      else if (v === "back") group(g, [P(RR(37, 46, 26, 58, 6), BL, { vy: 0.2 })]);
      else group(g, [P(RR(40, 46, 20, 58, 7), BL, { vy: 0.2 })]);
    },
    overlay(g, ctx) { // shawl
      const v = ctx.view;
      if (v === "front") {
        if (!night) { group(g, [P(PD("M31 52 Q31.5 45 40 45.5 L44.5 47 Q41.6 62 42 84 L31.6 84 Q30.4 70 31 52 Z"), ROSE), P(PD("M69 52 Q68.5 45 60 45.5 L55.5 47 Q58.4 62 58 84 L68.4 84 Q69.6 70 69 52 Z"), ROSE, { lo: 0.36 })]); fringe(g, 32, 41, 84); fringe(g, 59, 68, 84); }
        else { group(g, [P(PD("M29 53 Q29.5 44.5 40 45 L46.5 46.5 L50.5 70 L49 92 L31 92 Q28.4 72 29 53 Z"), ROSE), P(PD("M71 53 Q70.5 44.5 60 45 L53.5 46.5 L50.5 70 L52 92 L69 92 Q71.6 72 71 53 Z"), ROSE, { lo: 0.36 })]); ln(g, "M50.5 70 L50 92", tone(ROSE, -0.3), 0.8); fringe(g, 32, 48, 92); fringe(g, 52, 68, 92); }
      } else if (v === "back") {
        group(g, [P(PD(night ? "M29 54 Q29 44.5 40 44.5 L60 44.5 Q71 44.5 71 54 L70 100 Q50 104 30 100 Z" : "M31.5 53 Q31.5 45 40 45 L60 45 Q68.5 45 68.5 53 L68 99 Q50 103 32 99 Z"), ROSE, { vy: 0.15 })]);
        fringe(g, 33, 67, night ? 101.5 : 100.5); ln(g, "M50 50 L50 98", tone(ROSE, -0.15), 0.6, 0.6);
      } else {
        group(g, [P(PD(night ? "M36 48 Q42 43.5 53 44 Q61 44.5 62.5 52 L62 80 L52 82 Q44 92 38 100 L35.5 99 Q34.5 70 36 48 Z" : "M37.5 47.5 Q42 44 52 44.5 Q59 45 60 51 L58 66 L47 70 Q41 88 38.5 99 L36.5 98.5 Q36 70 37.5 47.5 Z"), ROSE, { vy: 0.2 })]);
        fringe(g, 36, 39, night ? 99.5 : 98.5);
      }
    },
    overlay2: night ? (g, ctx) => { // night: shawl also wraps the near upper arm in side view
      if (ctx.view !== "side") return; const H = ctx.hands[ctx.near]; if (!H) return;
      const sh = ctx.toTC(H.sh), el = ctx.toTC(H.el);
      group(g, [P(KY.h.CAP(sh, { x: (sh.x * 0.3 + el.x * 0.7), y: (sh.y * 0.3 + el.y * 0.7) }, 7.4, 6.8), ROSE, { vy: 0.3 })]);
    } : null,
    hair(g, ctx) {
      const v = ctx.view;
      const bun = (x, y) => { group(g, [P(EL(x, y, 6.4, 4.8), HAIR, { hi: 0.12 })]); ln(g, D`M${x - 4.5} ${y - 0.5} Q${x} ${y - 4.5} ${x + 4.5} ${y - 0.5}`, "#7e7a73", 0.6); };
      if (v === "front") {
        bun(50, 8); group(g, [P(PD("M38 26.5 Q36.5 10.6 50 10.4 Q63.5 10.6 62 26.5 Q60.5 17.5 54 16.6 Q50 16 50 17.6 Q50 16 46 16.6 Q39.5 17.5 38 26.5 Z"), HAIR, { hi: 0.12 })]);
        ln(g, "M44 6.6 Q50 3.2 56 6.6", "#1b1512", 2.6); ln(g, "M44 6.6 Q50 3.2 56 6.6", GOLD, 1.6); ln(g, "M50 11 L50 16.4", "#7e7a73", 0.7);
      } else if (v === "back") {
        group(g, [P(PD("M37.4 28.5 Q35.6 10 50 9.8 Q64.4 10 62.6 28.5 Q61 34.5 50 35 Q39 34.5 37.4 28.5 Z"), HAIR, { hi: 0.12 })]); bun(50, 8);
        ln(g, "M42 18 Q46 12 50 10.5 M58 18 Q54 12 50 10.5 M45 32 Q48 20 50 12 M55 32 Q52 20 50 12", "#86817a", 0.7);
      } else {
        group(g, [P(PD("M40 31 Q37 11 52 10 Q62 10.4 63.4 21 Q57 16.5 50.5 17.5 Q47.2 22 47.5 31 Q43 34 40 31 Z"), HAIR, { hi: 0.12 })]); bun(49, 8);
        ln(g, "M44.6 5.4 L53.4 5", "#1b1512", 2.6); ln(g, "M44.6 5.4 L53.4 5", GOLD, 1.6);
      }
    },
    props: [
      { layer: "prop", z: (ctx) => KY.hipBagZ(ctx, 0), draw(g, ctx) {
        g.save(); ctx.TC(g); KY.crossStrap(g, ctx, 1, 0, "#5A6A4A", 2);
        KY.hipBag(g, ctx, 0, ctx.view === "side" ? 11 : 14, 14, BAG, tone(BAG, -0.1), (g, x, y, w, h) => {
          ln(g, D`M${x} ${y + 7} L${x + w} ${y + 7} M${x} ${y + 10.5} L${x + w} ${y + 10.5}`, GOLD, 0.9, 1, "butt");
          let s = ""; for (let xx = x + 1; xx < x + w; xx += 2.2) s += D`M${xx} ${y + h} L${xx} ${y + h + 2.6} `; ln(g, s, "#5A6A4A", 0.8);
        });
        g.restore();
      } },
      { layer: "prop", z: (ctx) => (ctx.view === "back" ? 47 : ctx.view === "side" ? 55 : 46), draw(g, ctx) { // glasses on a cord
        g.save(); ctx.TC(g); const v = ctx.view, cord = "#6B5B4B";
        if (v === "front") { ln(g, night ? "M45.5 47 Q48 60 48.5 66" : "M45.5 47 Q50 70 54.5 47", cord, 0.7); if (!night) { group(g, [P(EL(47.6, 69.6, 2.2, 2), "#D9E2E4", { lw: 0.55, flat: true }), P(EL(52.4, 69.6, 2.2, 2), "#D9E2E4", { lw: 0.55, flat: true })]); } }
        else if (v === "back") ln(g, "M44.5 48.5 Q50 46.5 55.5 48.5", cord, 0.8);
        else { ln(g, "M50 47 Q56 58 58.5 66", cord, 0.7); if (!night) group(g, [P(EL(59.2, 67.5, 1.2, 2.1), "#D9E2E4", { lw: 0.55, flat: true })]); }
        g.restore();
      } },
    ],
  };
};
