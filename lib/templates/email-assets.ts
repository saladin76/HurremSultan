import { SITE_CONFIG } from "../site-config";
export const INSTITUTION_EMAIL_LOGO_PATH = SITE_CONFIG.logo.email;

/** An inline logo is recognised by its alt text naming the organisation (any locale). */
const ORG_NAMES = [...new Set(Object.values(SITE_CONFIG.name))].map((n) => n.toLowerCase());
const namesOrg = (alt: string) => ORG_NAMES.some((name) => alt.toLowerCase().includes(name));

/** Email clients cannot resolve relative paths; many strip base64 image URLs.
 * Repair the identifiable institutional logo without replacing donor/project photos. */
export function normalizeEmailAssets(html: string, siteUrl: string = SITE_CONFIG.url): string {
  let origin: string = SITE_CONFIG.url;
  try { const site = new URL(siteUrl); if (site.protocol === "https:") origin = site.origin; } catch {}
  return html.replace(/<(?:img|a)\b[^>]*>/gi, tag => {
    const isImage = /^<img\b/i.test(tag);
    const institutionalClass = /\bclass\s*=\s*(["'])(?:[^"']*\s)?logo(?:\s[^"']*)?\1/i.test(tag) && html.includes("mia-auto-mail");
    const alt = /\balt\s*=\s*(["'])(.*?)\1/i.exec(tag)?.[2] ?? "";
    return tag.replace(/\b(src|href)\s*=\s*(["'])(.*?)\2/gi, (attribute, key: string, quote: string, value: string) => {
      let next = value;
      if (isImage && key.toLowerCase() === "src" && /^data:image\//i.test(value) && (namesOrg(alt) || institutionalClass)) {
        next = new URL(INSTITUTION_EMAIL_LOGO_PATH, origin).href;
      } else if (/^\/(?!\/)/.test(value)) next = new URL(value, origin).href;
      return next === value ? attribute : `${key}=${quote}${next}${quote}`;
    });
  });
}
