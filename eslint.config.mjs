import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/** @type {import("eslint").Linter.Config[]} */
const config = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "public/**",
      "sanity/**",
    ],
  },
  ...nextVitals,
  ...nextTs,
  {
    files: ["components/three/**/*.{ts,tsx}"],
    rules: {
      // R3F/Three mutate camera, renderer and materials every frame by design.
      "react-hooks/immutability": "off",
    },
  },
  {
    files: [
      "components/ui/ReduceMotionToggle.tsx",
      "components/motion/Cursor.tsx",
      "components/media/LazyVideo.tsx",
      "components/sections/Hero.tsx",
    ],
    rules: {
      // Client-only hydration from matchMedia / localStorage / observers.
      "react-hooks/set-state-in-effect": "off",
    },
  },
];

export default config;
