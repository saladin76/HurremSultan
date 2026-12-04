import { NextRequest, NextResponse } from "next/server";
import { verifyEmailUnsubscribeToken } from "@/lib/communication/email-unsubscribe";
import { suppressEmailRecipient } from "@/lib/communication/email-suppression";
import { emailUnsubscribeCopy } from "@/lib/communication/unsubscribe-copy";
import { SITE_CONFIG, siteName } from "@/lib/site-config";
import { emailFontStack } from "@/lib/templates/font";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function esc(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch] ?? ch));
}

/** The page chrome of the design's emails: sand page, white card, logo, pill button. */
function page(locale: string, dir: string, title: string, content: string): string {
  const c = SITE_CONFIG.colors;
  return `<!doctype html><html lang="${locale}" dir="${dir}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><body style="margin:0;font-family:${esc(emailFontStack(locale))};background:${c.sand};color:${c.ink};padding:40px 16px"><main style="max-width:520px;margin:auto;background:#FFFFFF;border-radius:20px;overflow:hidden"><div style="padding:22px 28px"><img src="${SITE_CONFIG.logo.email}" alt="${esc(siteName(locale))}" height="46" style="height:46px;width:auto"></div><div style="background:${c.surface};border-top:4px solid ${c.ink};padding:28px">${content}</div></main></body></html>`;
}

function params(req: NextRequest) {
  return {
    email: (req.nextUrl.searchParams.get("email") ?? "").trim().toLowerCase(),
    token: req.nextUrl.searchParams.get("token"),
    locale: (req.nextUrl.searchParams.get("locale") ?? "ar").toLowerCase().split(/[-_]/)[0],
  };
}

export async function GET(req: NextRequest) {
  const { email, token, locale } = params(req);
  if (!email || !verifyEmailUnsubscribeToken(email, token)) return new NextResponse("Invalid unsubscribe link", { status: 400 });
  const copy = emailUnsubscribeCopy(locale);
  const title = esc(copy.label), text = esc(copy.question), button = esc(copy.button);
  const action = `${req.nextUrl.pathname}?${req.nextUrl.searchParams.toString()}`;
  const c = SITE_CONFIG.colors;
  return new NextResponse(page(copy.locale, copy.dir, title, `<h1 style="margin:0 0 12px;font-size:26px;line-height:1.3;color:${c.ink}">${title}</h1><p style="margin:0 0 8px;font-size:15px;line-height:1.8;color:${c.inkBody}">${text}</p><p style="margin:0 0 20px;color:${c.muted};font-size:13px">${esc(email)}</p><form method="post" action="${esc(action)}"><button style="border:0;border-radius:999px;background:${c.primary};color:#FFFFFF;padding:14px 24px;font:inherit;font-size:16px;font-weight:700;cursor:pointer" type="submit">${button}</button></form>`), { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "referrer-policy": "no-referrer" } });
}

export async function POST(req: NextRequest) {
  const { email, token, locale } = params(req);
  if (!email || !verifyEmailUnsubscribeToken(email, token)) return NextResponse.json({ ok: false, error: "invalid unsubscribe token" }, { status: 400 });
  await suppressEmailRecipient(email, "unsubscribe");
  if (req.headers.get("accept")?.includes("text/html")) {
    const copy = emailUnsubscribeCopy(locale);
    const c = SITE_CONFIG.colors;
    return new NextResponse(page(copy.locale, copy.dir, esc(copy.label), `<h1 style="margin:0 0 12px;font-size:26px;line-height:1.3;color:${c.ink}">${esc(copy.label)}</h1><p role="status" style="margin:0;font-size:15px;line-height:1.8;color:${c.inkBody}">${esc(copy.done)}</p>`), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "referrer-policy": "no-referrer" } });
  }
  return NextResponse.json({ ok: true, unsubscribed: true }, { status: 200 });
}
