/**
 * The first path segments that belong to a page of this site, not to a project.
 *
 * Projects live at the site root, `/<locale>/<slug>` (the design's URL scheme), so a
 * single segment after the locale is a project unless it is one of these. This module
 * has no imports on purpose: `routes.ts` (to tell a project URL from a page) and
 * `reserved-slugs.ts` (to stop a project from taking a page's name) both read it.
 *
 * `tests/site-pages/site-pages.test.ts` fails when a folder under `app/[locale]` is
 * missing from `ROOT_PAGE_FOLDERS`.
 */
export const ROOT_PAGE_FOLDERS = [
  "about-us", "accessibility", "account", "auth", "bagislar", "bank-accounts", "become-a-partner", "blog",
  "campaign", "campaigns", "cart", "category", "certificates", "checkout", "contact-us", "cookie-policy",
  "donation-failed", "donation-policy", "error", "f", "get-involved", "gift", "videos", "maintenance", "msharya-alqds-alwqfy",
  "news", "newsletter", "our-sectors", "payment-cancelled", "payment-failed", "payment-processing", "privacy", "profile", "qurbani",
  "ramadan", "receipt", "recurring-donation", "reminders", "search", "she-is-the-support", "site-map", "success", "terms", "volunteer",
  "waqf", "zakat-calculator",
] as const;

/** Routes of `../HurremSultan-design` that this app will serve. */
export const ROOT_DESIGN_ROUTES = ["projects", "project", "zakat", "certificate", "emails", "404"] as const;

/** Non-page prefixes: APIs, the dashboard, Next internals, files at the root. */
export const ROOT_SYSTEM_PREFIXES = ["api", "dashboard", "_next", "admin", "static", "public", "images", "site", "brand", "fonts", "sitemap", "robots", "favicon", "manifest", "icon", "apple-icon"] as const;

const ROOT_SEGMENTS: ReadonlySet<string> = new Set(
  [...ROOT_PAGE_FOLDERS, ...ROOT_DESIGN_ROUTES, ...ROOT_SYSTEM_PREFIXES].map((s) => s.toLowerCase()),
);

/** True when `segment` (the first one after the locale) names a page, not a project. */
export function isRootPageSegment(segment: string): boolean {
  return ROOT_SEGMENTS.has(segment.trim().toLowerCase());
}
