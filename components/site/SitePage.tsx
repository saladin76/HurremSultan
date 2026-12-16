import { localeDirection } from "@/lib/locales";
import type { ReactNode } from "react";

/**
 * Wrapper of every page rebuilt from the approved design (`../HurremSultan-design`).
 *
 * The design's Tailwind classes (see `tailwind.site.config.ts`) only apply inside it, and
 * the public phone overrides in `styles/minbar/minbar.css` skip it, so the page keeps the
 * design's own mobile type scale and spacing. Utilities apply to descendants only: never
 * put a design class on this element itself.
 */
export default function SitePage({ children }: { children: ReactNode }) {
  return <div className="site-page">{children}</div>;
}

/** Arrow pointing "forward" in the reading direction (the design writes `←` in Arabic). */
export function forwardArrow(locale: string): string {
  return localeDirection(locale) === "rtl" ? "←" : "→";
}
