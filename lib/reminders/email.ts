import "server-only";
import { brandEmailButton, brandEmailHtml, brandEmailNote, brandEmailSection } from "@/lib/templates/font";
import { SITE_CONFIG } from "@/lib/site-config";
import { localeDirection } from "@/lib/locales";
import type { ReminderLine } from "./service";

type ReminderCopy = Record<string, string>;

async function copyFor(locale: string): Promise<ReminderCopy> {
  try {
    const messages = (await import(`@/i18n/messages/${locale}.json`)).default as { reminders?: ReminderCopy };
    if (messages.reminders) return messages.reminders;
  } catch { /* unknown locale: Arabic below */ }
  return ((await import("@/i18n/messages/ar.json")).default as { reminders: ReminderCopy }).reminders;
}

const escape = (value: string) => value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function money(amount: number, currency: string, locale: string): string {
  try {
    return new Intl.NumberFormat(locale === "ar" ? "ar-u-nu-latn" : locale, { style: "currency", currency, maximumFractionDigits: amount % 1 ? 2 : 0 }).format(amount);
  } catch {
    return `${amount} ${currency}`;
  }
}

/** The reminder email: the lines of the last gift, a "donate now" button and the manage link. */
export async function reminderEmail(input: {
  locale: string;
  cadence: "FRIDAY" | "MONTHLY";
  currency: string;
  lines: ReminderLine[];
  payUrl: string;
  manageUrl: string;
}): Promise<{ subject: string; html: string; text: string }> {
  const t = await copyFor(input.locale);
  const dir = localeDirection(input.locale);
  const cadence = input.cadence === "FRIDAY" ? t.cadenceFriday : t.cadenceMonthly;
  const intro = t.emailIntro.replace("{cadence}", cadence);
  const c = SITE_CONFIG.colors;
  const rows = input.lines
    .map((line) => `<tr><td style="padding:8px 0;border-bottom:1px solid ${c.line}">${escape(line.title || "")}</td><td dir="ltr" align="${dir === "rtl" ? "left" : "right"}" style="padding:8px 0;border-bottom:1px solid ${c.line};font-weight:700;white-space:nowrap">${escape(money(line.amount, input.currency, input.locale))}</td></tr>`)
    .join("");
  const html = brandEmailHtml({
    locale: input.locale,
    dir,
    subject: t.emailSubject,
    title: t.emailSubject,
    intro,
    preheader: intro,
    body: [
      rows ? brandEmailSection(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>`, "0 28px 8px") : "",
      brandEmailButton(input.payUrl, t.emailButton),
      brandEmailNote(`${escape(t.noCharge)}<br><a href="${escape(input.manageUrl)}" style="color:${c.muted}">${escape(t.emailManage)}</a>`),
    ].join("\n"),
  });
  const text = [t.emailSubject, intro, ...input.lines.map((l) => `- ${l.title}: ${money(l.amount, input.currency, input.locale)}`), `${t.emailButton}: ${input.payUrl}`, t.noCharge, `${t.emailManage}: ${input.manageUrl}`].join("\n\n");
  return { subject: t.emailSubject, html, text };
}
