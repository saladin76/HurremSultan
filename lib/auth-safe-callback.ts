import { SITE_CONFIG } from "./site-config";
const ORIGIN = SITE_CONFIG.url;
/** Only a same-origin local path may leave the sign-in and authentication error pages. */
export function safeAuthCallback(raw: unknown, locale = "ar", fallback = `/${locale}/checkout`): string {
 if (typeof raw !== "string" || !raw || raw === "undefined" || /[\\\u0000-\u001f\u007f]/.test(raw) || !(raw.startsWith("/") || raw.startsWith("https://"))) return fallback;
 try {
  const url = new URL(raw, ORIGIN);
  let path = url.pathname;
  for (let i = 0; i < 2; i++) path = decodeURIComponent(path);
  if (url.origin !== ORIGIN || url.username || url.password || /[\\\u0000-\u001f\u007f]/.test(path) || /(?:^|\/)(?:api|auth)(?:\/|$)/i.test(path) || path.startsWith("//")) return fallback;
  return url.pathname + url.search + url.hash;
 } catch { return fallback; }
}
