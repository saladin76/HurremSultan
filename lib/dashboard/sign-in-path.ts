/** Request header the proxy sets on dashboard requests, so the root layout knows which screen was asked for. */
export const DASHBOARD_PATH_HEADER = "x-dashboard-path";

/** `/en/dashboard/donations` → `/dashboard/donations`. Null when the path is not a localized dashboard URL. */
export function unlocalizedDashboardPath(pathname: string, locales: readonly string[]): string | null {
  const [, locale, section, ...rest] = pathname.split("/");
  if (section !== "dashboard" || !locales.includes(locale)) return null;
  return ["", "dashboard", ...rest].join("/");
}

/** Sign-in page that returns to the dashboard screen that was asked for. */
export function dashboardSignInHref(path?: string | null): string {
  const target = path && /^\/dashboard(?:[/?]|$)/.test(path) ? path : "/dashboard";
  return `/auth/signin?callbackUrl=${encodeURIComponent(target)}`;
}
