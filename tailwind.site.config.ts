import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";
import { SITE_CONFIG } from "./lib/site-config";

/**
 * Utilities for the pages rebuilt from the approved design (`components/site/**`).
 *
 * The design is written in Tailwind with its own colour names (`text-green`, `bg-ivory`,
 * `text-ink-mute` …). This config gives those names their values from `SITE_CONFIG.colors`,
 * so the design's markup can be ported class for class.
 *
 * Every utility is scoped under `.site-page` (`important`). That keeps these names away from
 * the rest of the site, and lets them win over the public base rules in `minbar.css`
 * (`.mia-scope a { color: inherit }`, `.mia-scope button { font: inherit }`), which would
 * otherwise beat a single-class utility. The page wrapper is `<SitePage>` in
 * `components/site/SitePage.tsx`. No preflight: `app/[locale]/globals.css` already has it.
 */
const C = SITE_CONFIG.colors;

export default {
  content: ["./components/site/**/*.{ts,tsx}"],
  important: ".site-page",
  corePlugins: { preflight: false, container: false },
  theme: {
    extend: {
      colors: {
        green: { DEFAULT: C.primary, dark: C.primaryDark, mid: C.primaryMid, mint: C.primarySoft, line: "#C4DCD6" },
        teal: { DEFAULT: C.teal },
        blue: { DEFAULT: C.info, soft: "#EEF2F9" },
        pink: { DEFAULT: C.secondary, deep: C.secondaryDark, blush: C.secondarySoft, line: "#E7C9DC", ink: C.secondaryInk },
        navy: { DEFAULT: C.navy, line: C.navyLine, mute: "#9FBAB5", soft: C.navySoft },
        gold: { DEFAULT: C.accent, soft: C.accentLine, cream: C.accentSoft, ink: C.accentDark },
        ivory: { DEFAULT: C.surface, line: C.line, rule: C.sand },
        ink: { DEFAULT: C.ink, body: C.inkBody, mute: C.muted },
        field: C.field,
        danger: C.danger,
        /* The design colours the Turkish-lira badge on the bank page with its own pair. */
        lira: { DEFAULT: "#A3402B", soft: "#FBEDEA" },
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-heading)"],
      },
      borderRadius: { "4xl": "2rem" },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        /* Home hero slider: the text of a new slide, and the timer of the current one. */
        "hero-in": { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
        "hero-progress": { from: { transform: "scaleX(0)" }, to: { transform: "scaleX(1)" } },
        /* Slow zoom on the current slide photo (Ken Burns, checklist item 45). */
        "ken-burns": { from: { transform: "scale(1)" }, to: { transform: "scale(1.09)" } },
        /* Home scene: a picked item appears; the child waves once the day is complete. */
        "scene-pop": { from: { opacity: "0", transform: "scale(.6)" }, to: { opacity: "1", transform: "scale(1)" } },
        "scene-wave": { "0%, 100%": { transform: "rotate(0deg)" }, "50%": { transform: "rotate(-18deg)" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "hero-in": "hero-in .5s ease-out",
        "hero-progress": "hero-progress 7s linear forwards",
        "ken-burns": "ken-burns 9s ease-out forwards",
        "scene-pop": "scene-pop .45s cubic-bezier(.2,.9,.3,1.3) both",
        "scene-wave": "scene-wave .9s ease-in-out 3",
      },
      boxShadow: {
        card: "0 2px 16px rgba(23,62,72,.06)",
        lift: "0 12px 40px rgba(23,62,72,.10)",
      },
    },
  },
  plugins: [
    /* The design's `container`, `section`, `field` and `label` (its globals.css), under names
       that cannot meet Tailwind's own `.container`. */
    plugin(({ addComponents, theme }) => {
      const md = `@media (min-width: ${theme("screens.md")})`;
      addComponents({
        ".site-page .site-container": { width: "100%", maxWidth: "1240px", marginInline: "auto", paddingInline: "14px", [md]: { paddingInline: "24px" } },
        ".site-page .site-section": { marginTop: "3.5rem", [md]: { marginTop: "6rem" } },
        ".site-page .site-label": { display: "flex", flexDirection: "column", gap: "0.375rem", fontSize: "0.875rem" },
        ".site-page .site-field": {
          height: "52px", width: "100%", borderRadius: "1rem", border: `1px solid ${C.field}`, background: "#fff",
          paddingInline: "0.875rem", fontSize: "1rem", outline: "none",
          "&:focus": { borderColor: C.primary, boxShadow: `0 0 0 2px ${C.primary}33` },
        },
      });
    }),
  ],
} satisfies Config;
