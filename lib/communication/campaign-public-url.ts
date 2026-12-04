import { SITE_CONFIG, isSiteHost } from "../site-config";
import { routeForPathname } from "../minbar/routes";
const SITE = SITE_CONFIG.url;
const DONATION_PAGES = new Set(["projects", "projectDetail", "zakatCalculator", "waqf", "recurring"]);

export function publicDonationUrl(value: string): URL | null {
  try {
    const url = new URL(value, SITE);
    if (url.protocol !== "https:" || !isSiteHost(url.hostname) || url.username || url.password) return null;
    // Receipts, sign-in, private documents and payment callback URLs carry access credentials.
    if (/\/(?:api|dashboard|auth|login|receipt|certificates?|success|failure)(?:\/|$)/i.test(url.pathname)) return null;
    if ([...url.searchParams.keys()].some(key => /^(?:t|token|accessToken|signature|orderId|donationId)$/i.test(key))) return null;
    const page = routeForPathname(decodeURIComponent(url.pathname));
    if ((!page || !DONATION_PAGES.has(page)) && !/\/(?:projeler|projects|donate|donations|campaigns|zekatini-filistine-ode)(?:\/|$)/i.test(url.pathname)) return null;
    return url;
  } catch { return null; }
}
