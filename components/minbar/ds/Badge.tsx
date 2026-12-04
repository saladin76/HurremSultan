import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

/**
 * Small label used for project categories (Gaza / Al-Quds / Waqf / Zakat), the
 * "Official" tag over project images, and status pills.
 *
 * Ported from the design-system bundle
 * (`Minbar/_ds/<ds>/_ds_bundle.js` → `components/badges/Badge.jsx`). The tone
 * colours resolve through CSS variables, so the locked palette in
 * `styles/minbar/minbar.css`  not the design-system defaults  is what renders.
 */
export type BadgeTone = "gold" | "red" | "green" | "deep" | "onImage";

const TONES: Record<BadgeTone, { fg: string; bg: string; bd: string }> = {
  gold: { fg: "var(--gold-2)", bg: "var(--brand-accent-soft)", bd: "rgba(201,162,39,.40)" },
  red: { fg: "var(--red)", bg: "rgba(0,116,90,.10)", bd: "rgba(0,116,90,.30)" },
  green: { fg: "var(--brand-primary-dark)", bg: "var(--brand-primary-soft)", bd: "rgba(0,152,121,.30)" },
  deep: { fg: "var(--deep)", bg: "rgba(23,62,72,.06)", bd: "var(--border)" },
  onImage: { fg: "var(--red)", bg: "#fff", bd: "transparent" },
};

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  children?: ReactNode;
  tone?: BadgeTone;
  solid?: boolean;
  style?: CSSProperties;
}

export default function Badge({
  children,
  tone = "gold",
  solid = false,
  style,
  ...rest
}: BadgeProps) {
  const t = TONES[tone] ?? TONES.gold;
  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    borderRadius: "var(--r-pill)",
    padding: "5px 12px",
    fontSize: 13,
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: 0,
    color: solid ? "#fff" : t.fg,
    background: solid ? t.fg : t.bg,
    border: `1px solid ${solid ? t.fg : t.bd}`,
    ...style,
  };
  return (
    <span style={base} {...rest}>
      {children}
    </span>
  );
}
