import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { LEGACY_SLUGS } from "./lib/data/legacy";

const intl = createMiddleware(routing);

/**
 * Keeps the current site's URLs working (checklist §4 item 25, §19 item 132):
 * collapses doubled slashes (the live menu links to `/tr//waterwells`) and 301s legacy slugs
 * to the matching page, then hands over to next-intl.
 */
export default function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  let path = pathname.replace(/\/{2,}/g, "/");
  const m = path.match(/^\/([a-z]{2})\/([^/]+)\/?$/);
  if (m && LEGACY_SLUGS[m[2].toLowerCase()]) path = `/${m[1]}/${LEGACY_SLUGS[m[2].toLowerCase()]}`;
  if (path !== pathname) {
    const url = req.nextUrl.clone();
    url.pathname = path;
    return NextResponse.redirect(url, 301);
  }
  return intl(req);
}

export const config = {
  // Everything except API routes, Next internals and files with an extension.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
