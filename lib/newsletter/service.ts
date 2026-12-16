import "server-only";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/seo";
import { SUPPORTED_LOCALES, localeDirection } from "@/lib/locales";
import { sendArchivedEmail } from "@/lib/communication/system-email";
import { brandEmailButton, brandEmailHtml, brandEmailNote } from "@/lib/templates/font";

/**
 * Footer newsletter, double opt-in.
 *
 *  1. `subscribe` stores the address as PENDING and emails a confirmation link.
 *  2. `confirmSubscription` (the link) marks it CONFIRMED.
 *  3. `unsubscribe` (the link in every newsletter, and the confirmation email)
 *     marks it UNSUBSCRIBED; the row stays so the address is never re-added
 *     without a new, confirmed signup.
 *
 * The answer to the browser is the same whether or not the address was known,
 * so the form cannot be used to test who is subscribed.
 */

const RESEND_WINDOW_MS = 10 * 60 * 1000;
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

const locale = (value: unknown) => (typeof value === "string" && (SUPPORTED_LOCALES as readonly string[]).includes(value) ? value : "ar");
const newToken = () => crypto.randomBytes(24).toString("base64url");

export function normalizeNewsletterEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && EMAIL.test(email) ? email : null;
}

type Copy = Record<string, string>;

async function copyFor(lang: string): Promise<Copy> {
  try {
    const messages = (await import(`@/i18n/messages/${lang}.json`)).default as { newsletter?: Copy };
    if (messages.newsletter) return messages.newsletter;
  } catch { /* unknown locale: Arabic below */ }
  return ((await import("@/i18n/messages/ar.json")).default as { newsletter: Copy }).newsletter;
}

export function newsletterLinks(row: { token: string; locale: string }) {
  const token = encodeURIComponent(row.token);
  return {
    confirmUrl: `${SITE_URL}/${row.locale}/newsletter/${token}?action=confirm`,
    unsubscribeUrl: `${SITE_URL}/${row.locale}/newsletter/${token}?action=unsubscribe`,
  };
}

const escape = (value: string) => value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendConfirmation(row: { email: string; token: string; locale: string }) {
  const t = await copyFor(row.locale);
  const { confirmUrl, unsubscribeUrl } = newsletterLinks(row);
  const html = brandEmailHtml({
    locale: row.locale,
    dir: localeDirection(row.locale),
    subject: t.emailSubject,
    title: t.emailSubject,
    intro: t.emailIntro,
    preheader: t.emailIntro,
    body: [
      brandEmailButton(confirmUrl, t.emailButton),
      brandEmailNote(`${escape(t.emailIgnore)}<br><a href="${escape(unsubscribeUrl)}">${escape(t.unsubscribe)}</a>`),
    ].join("\n"),
  });
  const text = [t.emailSubject, t.emailIntro, `${t.emailButton}: ${confirmUrl}`, t.emailIgnore].join("\n\n");
  return sendArchivedEmail({ to: row.email, subject: t.emailSubject, html, text, locale: row.locale, origin: "SYSTEM", purpose: "UTILITY", templateName: "NEWSLETTER_CONFIRM" }).catch(() => ({ ok: false as const }));
}

/** Step 1. Always resolves to `{ ok: true }` for a well-formed address. */
export async function subscribe(input: { email: unknown; locale?: unknown; source?: string }): Promise<{ ok: true } | { ok: false; reason: "INVALID" }> {
  const email = normalizeNewsletterEmail(input.email);
  if (!email) return { ok: false, reason: "INVALID" };
  const lang = locale(input.locale);
  const now = new Date();
  const existing = await prisma.newsletterSubscriber.findUnique({ where: { email } });
  if (existing?.status === "CONFIRMED") return { ok: true };
  if (existing?.lastSentAt && now.getTime() - existing.lastSentAt.getTime() < RESEND_WINDOW_MS) return { ok: true };
  const row = existing
    ? await prisma.newsletterSubscriber.update({ where: { id: existing.id }, data: { status: "PENDING", locale: lang, token: newToken(), lastSentAt: now, unsubscribedAt: null } })
    : await prisma.newsletterSubscriber.create({ data: { email, locale: lang, status: "PENDING", token: newToken(), source: input.source?.slice(0, 40) ?? "footer", lastSentAt: now } });
  await sendConfirmation(row);
  return { ok: true };
}

const validToken = (token: unknown): token is string => typeof token === "string" && /^[A-Za-z0-9_-]{20,64}$/.test(token);

/** Step 2. */
export async function confirmSubscription(token: unknown): Promise<"CONFIRMED" | "INVALID"> {
  if (!validToken(token)) return "INVALID";
  const row = await prisma.newsletterSubscriber.findUnique({ where: { token } });
  if (!row || row.status === "UNSUBSCRIBED") return "INVALID";
  if (row.status !== "CONFIRMED") await prisma.newsletterSubscriber.update({ where: { id: row.id }, data: { status: "CONFIRMED", confirmedAt: new Date() } });
  return "CONFIRMED";
}

/** Step 3. */
export async function unsubscribe(token: unknown): Promise<"UNSUBSCRIBED" | "INVALID"> {
  if (!validToken(token)) return "INVALID";
  const row = await prisma.newsletterSubscriber.findUnique({ where: { token } });
  if (!row) return "INVALID";
  if (row.status !== "UNSUBSCRIBED") await prisma.newsletterSubscriber.update({ where: { id: row.id }, data: { status: "UNSUBSCRIBED", unsubscribedAt: new Date() } });
  return "UNSUBSCRIBED";
}
