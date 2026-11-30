import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        poster: ["var(--font-poster)", "Impact", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        neon: {
          DEFAULT: "#9eff1f",
          soft: "#4ade80",
          deep: "#16a34a",
        },
      },
      keyframes: {
        "orb-drift-a": {
          "0%, 100%": { transform: "translate3d(-5%, -3%, 0) scale(1)" },
          "50%": { transform: "translate3d(6%, 5%, 0) scale(1.1)" },
        },
        "orb-drift-b": {
          "0%, 100%": { transform: "translate3d(5%, 3%, 0) scale(1.05)" },
          "50%": { transform: "translate3d(-6%, -5%, 0) scale(0.95)" },
        },
        "particle-float": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)", opacity: "0.25" },
          "50%": { transform: "translate3d(14px, -32px, 0)", opacity: "0.75" },
        },
        "shard-drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(22px, -26px, 0) rotate(14deg)" },
        },
        "beam-x": {
          "0%": { transform: "translate3d(-30%, 0, 0)", opacity: "0" },
          "18%": { opacity: "0.7" },
          "82%": { opacity: "0.7" },
          "100%": { transform: "translate3d(130%, 0, 0)", opacity: "0" },
        },
        "beam-y": {
          "0%": { transform: "translate3d(0, -30%, 0)", opacity: "0" },
          "18%": { opacity: "0.55" },
          "82%": { opacity: "0.55" },
          "100%": { transform: "translate3d(0, 130%, 0)", opacity: "0" },
        },
        "grain-shift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "25%": { transform: "translate3d(-2%, 2%, 0)" },
          "50%": { transform: "translate3d(2%, -2%, 0)" },
          "75%": { transform: "translate3d(-1%, -2%, 0)" },
        },
      },
      animation: {
        "orb-a": "orb-drift-a 18s ease-in-out infinite",
        "orb-b": "orb-drift-b 25s ease-in-out infinite",
        "particle-8": "particle-float 8s ease-in-out infinite",
        "particle-12": "particle-float 12s ease-in-out infinite",
        "shard-18": "shard-drift 18s ease-in-out infinite",
        "shard-25": "shard-drift 25s ease-in-out infinite",
        "beam-x-10": "beam-x 10s linear infinite",
        "beam-x-16": "beam-x 16s linear infinite",
        "beam-y-14": "beam-y 14s linear infinite",
        "grain-8": "grain-shift 8s steps(4) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
