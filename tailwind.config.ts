import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

/** Hürrem Sultan × Nisa al-Ihsan — Visual Identity Board V01 (#هي_السند). */
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./emails/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "14px", md: "24px" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        green: { DEFAULT: "#00745A", dark: "#005a46", mid: "#009879", mint: "#E3F2EF", line: "#C4DCD6" },
        teal: { DEFAULT: "#18787F" },
        blue: { DEFAULT: "#215292", soft: "#EEF2F9" },
        pink: { DEFAULT: "#C764A6", deep: "#9B3F7D", blush: "#F6E6F0", line: "#E7C9DC", ink: "#5a3550" },
        navy: { DEFAULT: "#173E48", line: "#2c5560", mute: "#9fbab5", soft: "#C9DCD8" },
        gold: { DEFAULT: "#C9A227", soft: "#E3D3A0", cream: "#FBF7EA", ink: "#8a6d12" },
        ivory: { DEFAULT: "#F7F5F0", line: "#E6E1D6", rule: "#EEE9DF" },
        ink: { DEFAULT: "#173E48", body: "#46606a", mute: "#5d7378" },
        field: "#D9E3E0",
      },
      fontFamily: {
        sans: ["var(--font-text)"],
        display: ["var(--font-display)"],
      },
      borderRadius: { "4xl": "2rem" },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: { "accordion-down": "accordion-down 0.2s ease-out", "accordion-up": "accordion-up 0.2s ease-out" },
      boxShadow: {
        card: "0 2px 16px rgba(23,62,72,.06)",
        lift: "0 12px 40px rgba(23,62,72,.10)",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
