import { LEGACY_SLUGS, SLUGS } from "./routes";

/**
 * First path segments a project (campaign or super-category) slug may never take.
 *
 * The design serves projects at the site root, `/<locale>/<slug>`
 * (docs/DESIGN_PORT_AUDIT.md, 1.4). A project called `zakat` or `cart` would then
 * shadow that page, so these words are reserved for pages. The list is every page
 * folder under `app/[locale]`, every slug in `routes.ts` (current and legacy), the
 * design's own routes, and the app's non-page prefixes.
 * `tests/site-pages/reserved-slugs.test.ts` fails when a page folder is missing here.
 */
const PAGE_FOLDERS = [
  "about-us", "accessibility", "account", "auth", "bagislar", "bank-accounts", "become-a-partner", "blog",
  "campaign", "campaigns", "cart", "category", "certificates", "checkout", "contact-us", "cookie-policy",
  "donation-failed", "donation-policy", "error", "get-involved", "gift", "videos", "maintenance", "msharya-alqds-alwqfy",
  "news", "newsletter", "payment-cancelled", "payment-failed", "payment-processing", "privacy", "profile", "qurbani",
  "ramadan", "receipt", "recurring-donation", "reminders", "search", "she-is-the-support", "success", "terms", "volunteer",
  "waqf", "zakat-calculator",
] as const;

/** Routes of `../HurremSultan-design` that this app will serve. */
const DESIGN_ROUTES = ["projects", "project", "zakat", "certificate", "emails", "404"] as const;

/** Non-page prefixes: APIs, the dashboard, Next internals, files at the root. */
const SYSTEM_PREFIXES = ["api", "dashboard", "_next", "admin", "static", "public", "images", "site", "brand", "fonts", "sitemap", "robots", "favicon", "manifest", "icon", "apple-icon"] as const;

const firstSegment = (slug: string) => slug.split("/")[0];

export const RESERVED_ROOT_SLUGS: ReadonlySet<string> = new Set(
  [
    ...PAGE_FOLDERS,
    ...DESIGN_ROUTES,
    ...SYSTEM_PREFIXES,
    ...Object.values(SLUGS).map(firstSegment),
    ...Object.values(LEGACY_SLUGS).flatMap((routes) => Object.values(routes ?? {}).map((slug) => firstSegment(slug ?? ""))),
  ]
    .filter(Boolean)
    .map((slug) => slug.toLowerCase()),
);

/** True when a project slug would take the place of a page. */
export function isReservedRootSlug(slug: string): boolean {
  return RESERVED_ROOT_SLUGS.has(slug.trim().toLowerCase());
}

/** The page folders this list was built from (for the test). */
export const RESERVED_PAGE_FOLDERS: readonly string[] = PAGE_FOLDERS;
