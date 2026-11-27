export const motion = {
  ease: {
    strike: "cubic-bezier(0.2,0.8,0.2,1)",
    out: "power2.out",
    linear: "none",
  },
  dur: {
    flash: 0.15,
    hover: 0.18,
    reveal: 0.4,
    chip: 0.6,
    route: 0.9,
    logo: 2.4,
  },
  stagger: 0.06,
  /** 12 px along 25°; mirror x in RTL */
  offset25: { x: 10.9, y: 5.1 },
} as const;

export const STRIKE_EASE_CSS = "cubic-bezier(0.2, 0.8, 0.2, 1)";
