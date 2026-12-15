import { LEGACY_SLUGS, SLUGS, type MinbarRoute } from "./routes";
import { ROOT_DESIGN_ROUTES, ROOT_PAGE_FOLDERS, ROOT_SYSTEM_PREFIXES } from "./root-pages";
import { LIVE_SITE_REDIRECTS } from "./live-site-redirects";

/**
 * First path segments a project (campaign or super-category) slug may never take.
 *
 * Projects are served at the site root, `/<locale>/<slug>` (docs/DESIGN_PORT_AUDIT.md,
 * 1.4). A project called `zakat` or `cart` would then shadow that page, so these words
 * are reserved for pages. The list is every page folder under `app/[locale]`, every
 * slug in `routes.ts` (current and legacy), the design's own routes, the app's non-page
 * prefixes (all in `root-pages.ts`), and every old live-site URL that redirects to some
 * other page: the proxy answers those before the project route is reached.
 * `tests/site-pages/site-pages.test.ts` fails when a page folder is missing.
 */

/** Routes that are themselves a project page, so their slug stays free for that project. */
const PROJECT_ROUTES = new Set<MinbarRoute>(["ibadanProject"]);

const firstSegment = (slug: string) => slug.split("/")[0];

/** Old live-site URLs of one segment that the proxy sends elsewhere. */
const LIVE_SITE_KEYS = Object.entries(LIVE_SITE_REDIRECTS)
  .filter(([from, target]) => !from.includes("/") && target !== `project:${from}`)
  .map(([from]) => from);

export const RESERVED_ROOT_SLUGS: ReadonlySet<string> = new Set(
  [
    ...ROOT_PAGE_FOLDERS,
    ...ROOT_DESIGN_ROUTES,
    ...ROOT_SYSTEM_PREFIXES,
    ...(Object.entries(SLUGS) as [MinbarRoute, string][]).filter(([route]) => !PROJECT_ROUTES.has(route)).map(([, slug]) => firstSegment(slug)),
    ...Object.values(LEGACY_SLUGS).flatMap((routes) => Object.values(routes ?? {}).map((slug) => firstSegment(slug ?? ""))),
    ...LIVE_SITE_KEYS,
  ]
    .filter(Boolean)
    .map((slug) => slug.toLowerCase()),
);

/** True when a project slug would take the place of a page. */
export function isReservedRootSlug(slug: string): boolean {
  return RESERVED_ROOT_SLUGS.has(slug.trim().toLowerCase());
}

/** The page folders this list was built from (for the test). */
export const RESERVED_PAGE_FOLDERS: readonly string[] = ROOT_PAGE_FOLDERS;
