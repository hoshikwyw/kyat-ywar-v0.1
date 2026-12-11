"use strict";
// Htet Aung (172 cm). Day: open olive field jacket. Night: jacket zipped half-way. Prop layer: camera + strap.
KY.chars.htet = (variant = "day") => {
  const { tone, D, PD, RR, EL, P, group, ln, strap, fillFlat } = KY.h;
  const night = variant === "night";
  const J = "#5E6B3A", JD = "#4F5B30", SHIRT = "#E9E4D6", NOTE = "#2F4A35", HAIR = "#1E1A17";
  const CB = "#1F1F22", CT = "#B9B9B4", LENS = "#3a3a40", STRAP = "#7A4E2D";
  const hairHi = "#3b332d";
  return {
    id: "htet", cm: 172, lean: 0.05, skin: "#B27B55",
    face: { shape: "oval", mouth: "half" },
    sleeve: { col: J, t: 0.7, cuff: true, cuffCol: tone(J, -0.1) },
    lower: { type: "pants", col: "#3A3A3F" },
    feet: { type: "shoe", col: "#2A211B" },
    layers: ["prop"],
    torso(g, ctx) {
      const v = ctx.view;
      if (v === "front") {
        group(g, [P(RR(36, 46, 28, 62, 6), SHIRT)]);
        ln(g, "M45 46.6 Q50 51.5 55 46.6", tone(SHIRT, -0.2), 0.9);
        if (!night) {
          group(g, [P(PD("M33 53 Q33 46 40 46 L45.5 46 L45.5 108.5 L33 108.5 Z"), J), P(PD("M67 53 Q67 46 60 46 L54.5 46 L54.5 108.5 L67 108.5 Z"), J, { lo: 0.36 })]);
          group(g, [P(PD("M45.5 46 L41 46.8 L45.3 61 Z"), JD, { lw: 0.5 }), P(PD("M54.5 46 L59 46.8 L54.7 61 Z"), JD, { lw: 0.5 })]);
        } else {
          group(g, [P(PD("M33 53 Q33 46 40 46 L45.5 46 L50 74 L50 108.5 L33 108.5 Z"), J), P(PD("M67 53 Q67 46 60 46 L54.5 46 L50 74 L50 108.5 L67 108.5 Z"), J, { lo: 0.36 })]);
          group(g, [P(PD("M45.5 46 L41 46.8 L47.5 62 Z"), JD, { lw: 0.5 }), P(PD("M54.5 46 L59 46.8 L52.5 62 Z"), JD, { lw: 0.5 })]);
          ln(g, "M50 74 L50 108", tone(J, -0.4), 0.9); fillFlat(g, RR(49, 73.5, 2, 3.6, 0.5), "#B9B9B4");
        }
        const cx = ctx.X(1, 10.5); // chest pocket on the character's LEFT
        group(g, [P(RR(cx - 3, 81.5, 6, 8, 0.8), NOTE, { lw: 0.5 }), P(RR(cx - 4.75, 86.5, 9.5, 10, 1.2), JD, { lw: 0.5 })]);
        ln(g, D`M${cx - 4.5} 89 L${cx + 4.5} 89`, tone(JD, -0.25), 0.7);
      } else if (v === "back") {
        group(g, [P(RR(33, 46, 34, 64.5, 7), J, { vy: 0.2 })]);
        ln(g, "M50 50 L50 109.5", JD, 1); ln(g, "M34 106.5 L66 106.5", JD, 0.7, 0.7);
        group(g, [P(PD("M40 47.5 Q50 43 60 47.5 L59.5 51 Q50 47.2 40.5 51 Z"), JD, { lw: 0.5 })]);
      } else {
        group(g, [P(RR(52, 46, 11.5, night ? 30 : 58, 4), SHIRT)]);
        group(g, [P(night ? PD("M46.5 46 L60.5 46 Q61.5 46 61.4 50 L61 74 Q62 76 62 80 L62 110 L38.5 110 L38.5 54 Q38.5 46 46.5 46 Z") : RR(38.5, 46, 22, 64, 8), J, { vy: 0.2 })]);
        ln(g, night ? "M61 74 L62 109" : "M60.2 52 L60.2 108", tone(J, -0.35), 0.8);
        group(g, [P(PD("M46 46.5 L55.5 44.5 L56.5 51 L48.5 52.5 Z"), JD, { lw: 0.5 })]);
        if (ctx.near === 1) { group(g, [P(RR(night ? 57.4 : 56.6, 80.5, 3.6, 6, 0.8), NOTE, { lw: 0.5 })]); ln(g, "M55 86.4 L61 86.4", tone(JD, -0.2), 0.8); }
      }
    },
    hair(g, ctx) {
      const v = ctx.view;
      if (v === "front") {
        group(g, [P(PD("M37.6 27.5 Q35.2 9.5 50 9.2 Q64.8 9.5 62.4 27.5 Q61.6 21.5 59 20 L57.4 23.4 L55.2 19.8 L51.6 23.8 L49.2 19.8 L46 23.4 L44.2 20 Q40 21 37.6 27.5 Z"), HAIR, { hi: 0.12 })]);
        ln(g, "M42 15 Q50 10.8 58 14", hairHi, 1.4);
      } else if (v === "back") {
        group(g, [P(PD("M37.4 28.5 Q35.6 9.6 50 9.2 Q64.4 9.6 62.6 28.5 Q61 36.2 50 37 Q39 36.2 37.4 28.5 Z"), HAIR, { hi: 0.12 })]);
        ln(g, "M42 15 Q50 11 58 15", hairHi, 1.4); ln(g, "M45 31 Q50 33.5 55 31", "#2c2622", 0.8);
      } else {
        group(g, [P(PD("M40.5 31.5 Q37 11 52 9.6 Q62 9.6 64.8 20.5 L61.6 20 L62 23.6 L58.4 20.8 Q55 19.6 52 21.4 L48.5 22 Q46.6 27 47 33.5 Q42.6 35 40.5 31.5 Z"), HAIR, { hi: 0.12 })]);
        ln(g, "M44 15 Q50 11.5 57 12.5", hairHi, 1.4);
      }
    },
    props: [{
      layer: "prop",
      z: (ctx) => (ctx.view === "front" ? 45 : ctx.view === "back" ? 46 : 55),
      draw(g, ctx) {
        g.save(); ctx.TC(g); const v = ctx.view, sw = ctx.anim === "idle" ? 0 : Math.sin(ctx.R.q * 2) * (ctx.anim === "run" ? 1.2 : 0.6);
        if (v === "front") {
          g.translate(sw, 0);
          strap(g, "M43 46.5 L44.5 68.5", STRAP, 2); strap(g, "M57 46.5 L55.5 68.5", STRAP, 2);
          group(g, [P(RR(41, 68, 18, 12, 2.2), CB), P(RR(41, 66.5, 18, 3.6, 1.2), CT), P(PD("M45.5 66.8 L47 63.4 L53 63.4 L54.5 66.8 Z"), tone(CT, -0.12))]);
          const lx = ctx.X(0, 6.5); fillFlat(g, RR(lx - 2.1, 65.1, 4.2, 1.5, 0.6), CT); // film-advance lever, character's right
          group(g, [P(EL(50, 75, 4.7, 4.7), CT, { lw: 0.6 }), P(EL(50, 75, 3.4, 3.4), LENS, { line: false })]);
          fillFlat(g, EL(51, 74, 0.9, 0.9), "#d8dde6", 0.7);
        } else if (v === "back") {
          strap(g, "M40.5 50 Q50 45 59.5 50", STRAP, 2.2);
        } else {
          g.translate(sw * 0.4, 0);
          strap(g, "M47.5 47.5 Q51 42.8 55.5 44.2 L61.6 66.2", STRAP, 2);
          group(g, [P(RR(60, 66, 9.5, 12, 1.6), CB), P(RR(60, 64.6, 9.5, 3, 1), CT), P(PD("M62 64.8 L63.2 62 L66.6 62 L67.8 64.8 Z"), tone(CT, -0.12)), P(RR(69.5, 68.2, 5.5, 8, 1.2), LENS)]);
          ln(g, "M75 68.8 L75 75.6", CT, 1);
          if (ctx.near === 0) fillFlat(g, RR(61, 63.2, 3.4, 1.4, 0.6), CT);
        }
        g.restore();
      },
    }],
  };
};
