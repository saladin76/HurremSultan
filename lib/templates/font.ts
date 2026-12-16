import { EMAIL_SYMBOL_FONT, markEmailSymbols } from "./email-symbols";
import { SITE_CONFIG, SITE_HOSTNAME, colorRamp, siteName, sitePartnerName } from "../site-config";

/**
 * Email font stacks. The design's emails (HurremSultan-design emails/render.ts)
 * ask for Thmanyah Serif Display, which is licensed and cannot be served to
 * mail clients; its web fallbacks are IBM Plex Sans Arabic (Arabic) and Barlow
 * (Latin). Tahoma/Arial are what every client has when web fonts are blocked.
 */
export const APP_FONT_STACK =
  '"Barlow", "IBM Plex Sans Arabic", Tahoma, Arial, sans-serif';

/** Tahoma has every Urdu letter (ٹ ڈ ڑ ں ے) in all mail clients. */
const URDU_EMAIL_FONT_STACK = 'Tahoma, "Segoe UI", Arial, sans-serif';

export const ARABIC_EMAIL_FONT_STACK = '"IBM Plex Sans Arabic", Tahoma, Arial, sans-serif';

/**
 * What @usewaypoint/email-builder renders for the default `MODERN_SANS` enum.
 * We string-swap this for APP_FONT_STACK so blocks using the editor's default
 * font carry the same look as the rest of the app. Admin-chosen fonts (BOOK_SANS,
 * MODERN_SERIF, etc.) are untouched.
 */
export const MODERN_SANS_STACK =
  '"Helvetica Neue", "Arial Nova", "Nimbus Sans", Arial, sans-serif';

/** Stylesheet URL used by emails AND the editor preview. */
export const APP_FONT_GOOGLE_LINK =
  "https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap";

/** The stack for Arabic-script languages; null for the rest. */
function arabicScriptStack(locale?: string | null): string | null {
  const language = locale?.toLowerCase().split(/[-_]/)[0];
  return language === "ar" ? ARABIC_EMAIL_FONT_STACK : language === "ur" ? URDU_EMAIL_FONT_STACK : null;
}

/** The email font stack for a recipient language. */
export function emailFontStack(locale?: string | null): string {
  return arabicScriptStack(locale) ?? APP_FONT_STACK;
}

export function applyAppFont(html: string, locale?: string): string {
  const arabic = arabicScriptStack(locale);
  let out = html.replace(/<[a-z][^>]*>/gi, tag => {
    const symbolic = /data-email-symbol=["']true["']/i.test(tag);
    return tag.replace(/\bstyle\s*=\s*(["'])(.*?)\1/gi, (_attribute, quote: string, css: string) => {
      const decoded = css.replace(/&quot;/g, '"').replace(/&#(?:39|x27);/gi, "'").replace(/&amp;/g, "&");
      const next = arabic && !symbolic
        ? decoded.replace(/font-family\s*:\s*[^;]*/gi, `font-family:${arabic}`)
        : decoded.split(MODERN_SANS_STACK).join(APP_FONT_STACK);
      const escaped = next.replace(/&/g, "&amp;").replace(quote === '"' ? /"/g : /'/g, quote === '"' ? "&quot;" : "&#39;");
      return `style=${quote}${escaped}${quote}`;
    });
  });
  const linkTag = `<link rel="stylesheet" href="${APP_FONT_GOOGLE_LINK}" />`;
  if (out.includes(APP_FONT_GOOGLE_LINK)) return out;
  if (out.includes("<head>")) {
    out = out.replace("<head>", `<head>${linkTag}`);
  } else if (/<head[^>]*>/.test(out)) {
    out = out.replace(/<head([^>]*)>/, `<head$1>${linkTag}`);
  } else out = out.replace(/<html[^>]*>/i, `$&<head>${linkTag}</head>`);
  return out;
}

/** Transactional mail has a restrained scale in every language. Explicit
 * inline styles also work in email clients which discard head stylesheets. */
export function automaticEmailHtml(html: string, locale?: string): string {
  const font = emailFontStack(locale);
  const styled = markEmailSymbols(html).replace(/<(body|main|table|td|div|p|span|a|strong|b|li|h[1-6])\b([^>]*)>/gi, (_tag, tag: string, attrs: string) => {
    const heading = /^h[1-6]$/i.test(tag);
    const symbolic = /data-email-symbol=["']true["']/i.test(attrs);
    const baseSize = heading ? (/^h1$/i.test(tag) ? 22 : 18) : 14;
    const styleMatch = /\bstyle\s*=\s*(["'])(.*?)\1/i.exec(attrs);
    let css = (styleMatch?.[2] ?? "").replace(/&quot;/g, '"').replace(/&#(?:39|x27);/gi, "'").replace(/&amp;/g, "&");
    const requested = /(?:^|;)\s*font-size\s*:\s*([\d.]+)px\b/i.exec(css);
    const size = requested ? Math.min(Number(requested[1]), symbolic ? 64 : baseSize) : baseSize;
    const symbolLineHeight = symbolic ? /(?:^|;)\s*line-height\s*:\s*([^;]+)/i.exec(css)?.[1] : null;
    css = css.replace(/(?:^|;)\s*(?:font-family|font-size|line-height|-webkit-text-size-adjust)\s*:[^;]*/gi, "");
    css = css.replace(/;{2,}/g, ";").replace(/^;|;$/g, "");
    css += `${css ? ";" : ""}font-family:${symbolic ? EMAIL_SYMBOL_FONT : font};font-size:${size}px;line-height:${symbolLineHeight || (heading ? "1.5" : "1.8")};-webkit-text-size-adjust:100%`;
    const rest = attrs.replace(/\bstyle\s*=\s*(["'])(.*?)\1/i, "").trim();
    return `<${tag}${rest ? ` ${rest}` : ""} style="${css.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">`;
  });
  const light = '<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light">';
  const htmlWithScheme = /<meta[^>]+name=["']color-scheme["']/i.test(styled)
    ? styled
    : /<head\b[^>]*>/i.test(styled) ? styled.replace(/<head\b[^>]*>/i, `$&${light}`) : styled.replace(/<html\b[^>]*>/i, `$&<head>${light}</head>`);
  return applyAppFont(htmlWithScheme, locale);
}

/* ── Brand email layout ──────────────────────────────────────────────────────
 * The email-client-safe shell of the design (emails/render.ts): sand page,
 * white rounded card, logo header, tinted title band with a coloured top rule,
 * pill buttons and a navy footer. Tables and inline styles only. Used by the
 * emails that are written in code (sign-in code, verification, gift, documents,
 * subscription requests). Every text argument is HTML the caller has escaped.
 */

const EMAIL_COLORS = SITE_CONFIG.colors;
const escapeAttr = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The light band behind the title for a band colour, from the palette. */
function emailTint(color: string): string {
  const c = EMAIL_COLORS;
  const soft: Record<string, string> = { [c.primary]: c.primarySoft, [c.secondary]: c.secondarySoft, [c.accent]: c.accentSoft };
  return soft[color] ?? colorRamp(color)[50];
}

/** Inline styles shared by code-built emails. */
export const BRAND_EMAIL_STYLE = {
  text: `margin:0 0 12px;font-size:15px;line-height:1.8;color:${EMAIL_COLORS.inkBody}`,
  strong: `font-weight:700;color:${EMAIL_COLORS.ink}`,
  muted: `margin:0;font-size:12px;line-height:1.7;color:${EMAIL_COLORS.muted}`,
  quote: `margin:0 0 16px;padding:12px 16px;border-inline-start:3px solid ${EMAIL_COLORS.secondary};border-radius:12px;background:${EMAIL_COLORS.surface};font-size:15px;line-height:1.8;color:${EMAIL_COLORS.ink}`,
} as const;

/** A content row of the card. */
export function brandEmailSection(html: string, padding = "16px 28px 4px"): string {
  return `<tr><td style="padding:${padding};font-size:15px;line-height:1.8;color:${EMAIL_COLORS.inkBody}">${html}</td></tr>`;
}

/** A full-width pill button row (`secondary`: outlined). `href` is a raw URL. */
export function brandEmailButton(href: string, label: string, options: { secondary?: boolean; color?: string } = {}): string {
  const color = options.color ?? EMAIL_COLORS.primary;
  const look = options.secondary
    ? `color:${EMAIL_COLORS.ink};border:1px solid ${EMAIL_COLORS.field};background:#FFFFFF`
    : `background:${color};color:#FFFFFF;border:1px solid ${color}`;
  return `<tr><td style="padding:0 28px 10px"><a href="${escapeAttr(href)}" style="display:block;text-align:center;border-radius:999px;padding:14px;font-size:16px;font-weight:700;text-decoration:none;${look}">${label}</a></td></tr>`;
}

/** The small grey note under the buttons. */
export function brandEmailNote(html: string): string {
  return `<tr><td style="padding:6px 28px 20px;font-size:12px;line-height:1.7;color:${EMAIL_COLORS.muted}">${html}</td></tr>`;
}

export type BrandEmailInput = {
  locale: string;
  dir: "rtl" | "ltr";
  /** Band heading, and the `<title>` unless `subject` is given (escaped HTML). */
  title: string;
  /** Document `<title>` (escaped HTML). */
  subject?: string;
  /** Kicker above the heading and in the header corner (escaped HTML). */
  label?: string;
  /** Paragraph under the heading (escaped HTML). */
  intro?: string;
  /** Rows of the card after the band: `brandEmailSection`/`brandEmailButton`/`brandEmailNote`. */
  body?: string;
  /** Hidden inbox preview text (escaped HTML). */
  preheader?: string;
  /** Band colour (default: primary). */
  color?: string;
  /** Absolute site origin for the logos (default: the configured URL). */
  origin?: string;
  /** Absolute logo URL (default: origin + `SITE_CONFIG.logo.email`). */
  logoSrc?: string;
};

export function brandEmailHtml(input: BrandEmailInput): string {
  const c = EMAIL_COLORS;
  const origin = (input.origin || SITE_CONFIG.url).replace(/\/$/, "");
  const font = emailFontStack(input.locale);
  const color = input.color ?? c.primary;
  const end = input.dir === "rtl" ? "left" : "right";
  const name = escapeAttr(siteName(input.locale));
  const logo = input.logoSrc || `${origin}${SITE_CONFIG.logo.email}`;
  const partner = SITE_CONFIG.logo.partner.src
    ? ` <img src="${escapeAttr(`${origin}${SITE_CONFIG.logo.partner.src}`)}" alt="${escapeAttr(sitePartnerName(input.locale))}" height="46" style="display:inline-block;height:46px;width:auto;border:0;vertical-align:middle">`
    : "";
  const label = input.label ?? "";
  const contact = SITE_CONFIG.contact;
  return `<!doctype html>
<html lang="${escapeAttr(input.locale)}" dir="${input.dir}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${input.subject ?? input.title}</title><link rel="stylesheet" href="${APP_FONT_GOOGLE_LINK}" /></head>
<body style="margin:0;padding:0;background:${c.sand};-webkit-text-size-adjust:100%">
${input.preheader ? `<span style="display:none!important;max-height:0;overflow:hidden;opacity:0">${input.preheader}</span>` : ""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${c.sand}" style="background:${c.sand};font-family:${escapeAttr(font)};color:${c.ink}" dir="${input.dir}">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" style="width:100%;max-width:560px;background:#FFFFFF;border-radius:20px;overflow:hidden">
<tr><td style="padding:22px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td><a href="${escapeAttr(origin)}" style="text-decoration:none"><img src="${escapeAttr(logo)}" alt="${name}" height="46" style="display:inline-block;height:46px;width:auto;border:0;vertical-align:middle"></a>${partner}</td>
<td align="${end}" style="font-size:12px;color:${c.muted}">${label}</td></tr></table></td></tr>
<tr><td style="background:${emailTint(color)};border-top:4px solid ${color};padding:30px 28px">
${label ? `<div style="color:${color};font-weight:700;font-size:14px">${label}</div>` : ""}
<h1 style="margin:8px 0 0;font-size:32px;line-height:1.25;font-weight:700;color:${c.ink}">${input.title}</h1>
${input.intro ? `<p style="margin:12px 0 0;font-size:15px;line-height:1.8;color:${c.inkBody}">${input.intro}</p>` : ""}
</td></tr>
<tr><td style="height:16px"></td></tr>
${input.body ?? ""}
<tr><td style="background:${c.navy};color:${c.navySoft};padding:20px 28px;font-size:12px;line-height:1.8">${name}<br>${escapeAttr(contact.address)}<br><span dir="ltr">${escapeAttr(contact.phone)}</span> · <a href="mailto:${escapeAttr(contact.email)}" style="color:${c.navySoft}">${escapeAttr(contact.email)}</a> · <a href="${escapeAttr(origin)}" style="color:${c.navySoft}">${escapeAttr(SITE_HOSTNAME)}</a></td></tr>
</table></td></tr></table>
</body></html>`;
}
