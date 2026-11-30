import type { EmailTemplate } from "./templates";

/**
 * Renders a template to e-mail-client-safe HTML: tables, inline styles, no web fonts
 * required (Thmanyah Serif Display is requested, with Tahoma/Arial fallbacks that every client has).
 */
const SITE = "https://hurremsultanvakfi.org";
const TINT: Record<string, string> = { "#00745A": "#E3F2EF", "#C764A6": "#F6E6F0", "#215292": "#EEF2F9", "#C9A227": "#FBF7EA", "#173E48": "#EEF1F2", "#18787f": "#E4F1F2", "#a3402b": "#FBEDEA" };
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function fill(text: string, vars: Record<string, string> = {}) {
  return text.replace(/«([^»]+)»/g, (m, k: string) => (k in vars ? vars[k] : m));
}

export function renderEmail(t: EmailTemplate, vars: Record<string, string> = {}, opts: { baseUrl?: string } = {}) {
  const base = opts.baseUrl ?? SITE;
  const f = (s: string) => esc(fill(s, vars));
  const font = "'Thmanyah Serif Display','IBM Plex Sans Arabic',Tahoma,Arial,sans-serif";
  const head = "'Thmanyah Serif Display',Tahoma,Arial,sans-serif";
  const rows = t.rows
    .map(([k, v]) => `<tr><td style="padding:11px 0;border-bottom:1px solid #EEE9DF;font-size:14px;color:#46606a">${f(k)}</td><td align="left" style="padding:11px 0;border-bottom:1px solid #EEE9DF;font-size:14px;font-weight:700;color:#173E48">${f(v)}</td></tr>`)
    .join("");
  const total = t.total ? `<tr><td style="padding-top:14px;font-size:15px">المجموع</td><td align="left" style="padding-top:14px;font-family:${head};font-size:30px;font-weight:800;color:#00745A">${f(t.total)}</td></tr>` : "";
  const btn = (label: string, primary: boolean) =>
    `<tr><td style="padding:0 28px 10px"><a href="${base}/ar/account" style="display:block;text-align:center;border-radius:999px;padding:14px;font-size:16px;font-weight:700;text-decoration:none;${primary ? `background:${t.color};color:#ffffff` : "color:#173E48;border:1px solid #D9E3E0"}">${f(label)}</a></td></tr>`;
  const hero = t.img ? `<tr><td style="padding:0 28px 18px"><img src="${base}${t.img}" alt="" width="504" style="display:block;width:100%;height:auto;border-radius:16px"></td></tr>` : "";
  const isOtp = t.key === "otp";

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${f(t.subject)}</title></head>
<body style="margin:0;padding:0;background:#EEE9DF">
<span style="display:none!important;max-height:0;overflow:hidden;opacity:0">${f(t.pre)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEE9DF;font-family:${font};color:#173E48" dir="rtl">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;background:#ffffff;border-radius:20px;overflow:hidden">
<tr><td style="padding:22px 28px"><table role="presentation" width="100%"><tr>
<td><img src="${base}/images/mark-hurrem.png" alt="وقف حُرّم سلطان" height="46" style="height:46px"> <img src="${base}/images/logo-nisa.png" alt="نساء الإحسان" height="46" style="height:46px"></td>
<td align="left" style="font-size:12px;color:#5d7378">${f(t.label)}</td></tr></table></td></tr>
<tr><td style="background:${TINT[t.color] ?? "#F7F5F0"};border-top:4px solid ${t.color};padding:30px 28px">
<div style="color:${t.color};font-weight:700;font-size:14px">${f(t.label)}</div>
<h1 style="margin:8px 0 0;font-family:${head};font-size:${isOtp ? 52 : 38}px;line-height:1.1;letter-spacing:${isOtp ? "6px" : "0"};color:#173E48">${f(t.title).replace(/\n/g, "<br>")}</h1>
<p style="margin:12px 0 0;font-size:15px;line-height:1.8;color:#46606a">${f(t.intro).replace(/\n/g, "<br>")}</p>
</td></tr>
${rows || total ? `<tr><td style="padding:16px 28px 4px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}${total}</table></td></tr>` : ""}
<tr><td style="height:16px"></td></tr>
${hero}
${t.cta ? btn(t.cta, true) : ""}
${t.cta2 ? btn(t.cta2, false) : ""}
${t.note ? `<tr><td style="padding:6px 28px 20px;font-size:12px;line-height:1.7;color:#5d7378">${f(t.note)}</td></tr>` : ""}
<tr><td style="background:#173E48;color:#C9DCD8;padding:20px 28px;font-size:12px;line-height:1.8">وقف حُرّم سلطان · رقم السجل المركزي 7071 · الفاتح/إسطنبول<br><span dir="ltr">+90 212 525 19 53</span> · info@hurremsultanvakfi.org · <a href="${base}/ar/account?tab=settings" style="color:#C9DCD8">إدارة رسائلي</a></td></tr>
</table></td></tr></table>
</body></html>`;
}

export function renderWhatsApp(t: EmailTemplate, vars: Record<string, string> = {}) {
  return fill(t.wa || `${t.title.replace(/\n/g, " ")} — ${t.pre}`, vars);
}
