import type { CSSProperties } from "react";
import { SITE_CONFIG, colorRamp } from "@/lib/site-config";

/**
 * The shared look of the receipt and the certificates (design repo
 * `components/pages/documents.tsx`): palette, type and the two brand curves.
 * Every colour comes from `lib/site-config.ts`; everything is inline so the
 * PDF renderer needs no stylesheet besides `public/fonts/certificates.css`.
 */

const c = SITE_CONFIG.colors;

export const DOC_COLORS = {
  primary: c.primary,
  primaryMid: c.primaryMid,
  secondary: c.secondary,
  secondaryDark: c.secondaryDark,
  secondarySoft: c.secondarySoft,
  secondaryInk: c.secondaryInk,
  accentDark: c.accentDark,
  accentSoft: c.accentSoft,
  accentLine: c.accentLine,
  ink: c.ink,
  inkBody: c.inkBody,
  muted: c.muted,
  navy: c.navy,
  surface: c.surface,
  sand: c.sand,
  line: c.line,
  /* The curves are drawn translucent in the design; opaque tints of the same
     colours avoid Chromium PDF compositing of translucent layers. */
  curveSecondary: colorRamp(c.secondary)[200],
  curvePrimary: colorRamp(c.primaryMid)[200],
} as const;

/* Arabic: Thmanyah Serif Display (licensed; used when the site declares it),
   IBM Plex Sans Arabic as its fallback. Latin: Barlow / Barlow Condensed. */
const ARABIC = `"Thmanyah Serif Display", "IBM Plex Sans Arabic"`;

/** Body type for an edition: Arabic-first when RTL, Barlow-first otherwise. */
export function docTextFont(dir: "rtl" | "ltr"): string {
  return dir === "rtl" ? `${ARABIC}, Barlow, system-ui, sans-serif` : `Barlow, ${ARABIC}, system-ui, sans-serif`;
}

/** Display type (titles, names, figures). */
export function docDisplayFont(dir: "rtl" | "ltr"): string {
  return dir === "rtl" ? `${ARABIC}, "Barlow Condensed", Barlow, sans-serif` : `"Barlow Condensed", Barlow, ${ARABIC}, sans-serif`;
}

/** Arabic text that stays Arabic in every edition (the verses, the basmala). */
export const DOC_ARABIC_FONT = `${ARABIC}, serif`;

/** The certificate ground: a cream glow from the top fading to white. */
export const CERTIFICATE_GROUND: CSSProperties = {
  position: "absolute", inset: 0, pointerEvents: "none",
  backgroundColor: "#fff",
  backgroundImage: `radial-gradient(circle at 50% 0%, ${c.accentSoft}, #fff 60%)`,
};

/**
 * The two brand curves (secondary over primary) as a background layer,
 * stretched to the box. `paths` are drawn in a `width`×`height` view box.
 */
export function brandCurves(width: number, height: number, paths: [string, string], extra = ""): CSSProperties {
  const stroke = (d: string, colour: string) =>
    `<path d="${d}" fill="none" stroke="${colour}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">${extra}${stroke(paths[0], DOC_COLORS.curveSecondary)}${stroke(paths[1], DOC_COLORS.curvePrimary)}</svg>`;
  return {
    position: "absolute", pointerEvents: "none",
    backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",
  };
}

/** True when a distinct seal is configured (not just the logo mark again). */
export const HAS_DISTINCT_SEAL = Boolean(SITE_CONFIG.logo.seal) && SITE_CONFIG.logo.seal !== SITE_CONFIG.logo.mark.src;
