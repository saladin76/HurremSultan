import { SUPPORTED_LOCALES } from "../locales";
import { miaPath, routeForPathname } from "./routes";
import { redirectLiveSitePath } from "./live-site-redirects";

/**
 * Where a hero slide's button leads, as a path in `locale`.
 *
 * Editors (and the design seed) write links the short way: `/zakat`, `/yemen-relief`,
 * `/bagislar/x`, `#quick_donate`, a full URL. Without this a locale-less link went through
 * the proxy to `/<locale>/zakat`, which is not a page, and the button ended on a 404:
 *   - a full URL, a `#anchor`, `mailto:` or `tel:` is kept as written;
 *   - a page of this site (`/bagislar`, `/ar/qurbani`) gets the visitor's locale;
 *   - a URL of the old live site (`/zakat`, `/kurban`) goes where that URL now redirects;
 *   - any other single word is a project slug (`/yemen-relief` → `/<locale>/yemen-relief`).
 */
export function localizeSlideLink(link: string | null | undefined, locale: string): string {
  const raw = (link ?? "").trim();
  if (!raw) return "";
  if (/^(https?:|mailto:|tel:|#)/i.test(raw) || !raw.startsWith("/")) return raw;

  const hashAt = raw.indexOf("#");
  const beforeHash = hashAt >= 0 ? raw.slice(0, hashAt) : raw;
  const hash = hashAt >= 0 ? raw.slice(hashAt) : "";
  const queryAt = beforeHash.indexOf("?");
  const pathPart = (queryAt >= 0 ? beforeHash.slice(0, queryAt) : beforeHash).replace(/\/+$/, "");
  const query = queryAt >= 0 ? beforeHash.slice(queryAt) : "";

  const segments = pathPart.split("/").filter(Boolean);
  if ((SUPPORTED_LOCALES as readonly string[]).includes(segments[0] ?? "")) segments.shift();
  const path = `/${[locale, ...segments].join("/")}`;
  /* The old site's URLs first: a single word is otherwise read as a project slug. */
  const live = redirectLiveSitePath(path);
  if (live) return live.path + query + (hash || (live.hash ? `#${live.hash}` : ""));
  if (routeForPathname(path)) return path + query + hash;
  if (segments.length === 1) return miaPath("projectDetail", locale, segments[0]) + query + hash;
  return path + query + hash;
}
