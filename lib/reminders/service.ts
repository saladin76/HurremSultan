import "server-only";
import { randomBytes } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/seo";
import { sendArchivedEmail } from "@/lib/communication/system-email";
import { SUPPORTED_LOCALES } from "@/lib/locales";
import { firstReminderAt, nextReminderAt, reminderDayOfMonth } from "./schedule";
import { reminderEmail } from "./email";

/**
 * Giving reminders (BASE_PLAN decision 9): a free Friday or monthly email with
 * a link that puts the last gift back in the cart. Never a charge.
 *
 *  1. The checkout asks for one with the PENDING order (`requestReminder`).
 *  2. `dispatchDonationPaid` activates it (`activateRemindersForDonation`),
 *     copying the donor's email, language and lines from the paid donation.
 *  3. The `giving-reminders` cron sends the due ones (`runDueReminders`).
 *  4. The donor pauses, resumes, changes or stops it from the account page or
 *     the manage link in every email.
 */

export type ReminderLine = { kind: "campaign" | "category"; id: string; slug?: string | null; title?: string | null; amount: number; amountUSD?: number | null };
export type ReminderAction = "pause" | "resume" | "stop" | "friday" | "monthly";
type Cadence = "FRIDAY" | "MONTHLY";

/** An order older than this cannot gain a reminder (a stale tab, a replay). */
const REQUEST_WINDOW_MS = 6 * 3600 * 1000;
const SEND_BATCH = 200;

const token = () => randomBytes(24).toString("base64url");
const locale = (value: string | null | undefined) => (value && (SUPPORTED_LOCALES as readonly string[]).includes(value) ? value : "ar");

/** Step 1. Idempotent per order: asking again replaces the earlier choice. */
export async function requestReminder(input: { donationId: string; cadence: Cadence }): Promise<{ ok: true } | { ok: false; reason: "NOT_FOUND" | "TOO_LATE" }> {
  if (!/^[a-f0-9]{24}$/i.test(input.donationId)) return { ok: false, reason: "NOT_FOUND" };
  // An order is created as PAID without `paidAt`; the bank's confirmation sets `paidAt`.
  const donation = await prisma.donation.findUnique({ where: { id: input.donationId }, select: { id: true, status: true, paidAt: true, createdAt: true, subscriptionId: true } });
  if (!donation || donation.subscriptionId) return { ok: false, reason: "NOT_FOUND" };
  if (donation.status !== "PAID") return { ok: false, reason: "TOO_LATE" };
  if (Date.now() - donation.createdAt.getTime() > REQUEST_WINDOW_MS) return { ok: false, reason: "TOO_LATE" };
  await prisma.givingReminder.deleteMany({ where: { donationId: donation.id, status: "PENDING" } });
  await prisma.givingReminder.create({ data: { donationId: donation.id, cadence: input.cadence, lines: [], token: token() } });
  // The order may already be paid (a fast 3D return): activate at once.
  if (donation.paidAt) await activateRemindersForDonation(donation.id);
  return { ok: true };
}

/** Step 2. Called by `dispatchDonationPaid` once the bank has confirmed the order. Safe to call twice. */
export async function activateRemindersForDonation(donationId: string): Promise<number> {
  const pending = await prisma.givingReminder.findMany({ where: { donationId, status: "PENDING" }, select: { id: true, cadence: true } });
  if (!pending.length) return 0;
  const lang = locale((await prisma.donation.findUnique({ where: { id: donationId }, select: { locale: true } }))?.locale);
  const donation = await prisma.donation.findUnique({
    where: { id: donationId },
    select: {
      status: true, currency: true, locale: true, paidAt: true, createdAt: true,
      donor: { select: { id: true, email: true, phone: true } },
      items: { select: { amount: true, amountUSD: true, campaign: { select: { id: true, slug: true, title: true, translations: { where: { locale: lang }, select: { title: true } } } } } },
      categoryItems: { select: { amount: true, amountUSD: true, category: { select: { id: true, slug: true, name: true, translations: { where: { locale: lang }, select: { name: true } } } } } },
    },
  });
  if (!donation || donation.status !== "PAID" || !donation.paidAt) return 0;
  const lines: ReminderLine[] = [
    ...donation.items.map((i) => ({ kind: "campaign" as const, id: i.campaign.id, slug: i.campaign.slug, title: i.campaign.translations[0]?.title || i.campaign.title, amount: i.amount, amountUSD: i.amountUSD })),
    ...donation.categoryItems.map((i) => ({ kind: "category" as const, id: i.category.id, slug: i.category.slug, title: i.category.translations[0]?.name || i.category.name, amount: i.amount, amountUSD: i.amountUSD })),
  ];
  const paidAt = donation.paidAt ?? donation.createdAt;
  for (const row of pending) {
    // Nothing to remind about (a waqf-only order) or nowhere to send it: stop quietly.
    const usable = lines.length > 0 && !!donation.donor.email;
    await prisma.givingReminder.update({
      where: { id: row.id },
      data: {
        status: usable ? "ACTIVE" : "STOPPED",
        userId: donation.donor.id,
        email: donation.donor.email,
        phone: donation.donor.phone,
        locale: lang,
        currency: donation.currency,
        lines,
        dayOfMonth: row.cadence === "MONTHLY" ? reminderDayOfMonth(paidAt) : null,
        nextAt: usable ? firstReminderAt(row.cadence, paidAt) : null,
      },
    });
  }
  return pending.length;
}

export function reminderLinks(row: { token: string; locale: string }) {
  return {
    payUrl: `${SITE_URL}/${row.locale}/cart?reminder=${encodeURIComponent(row.token)}`,
    manageUrl: `${SITE_URL}/${row.locale}/reminders/${encodeURIComponent(row.token)}`,
  };
}

/** Step 3. Sends what is due; each row moves to its next date whether or not the provider took it. */
export async function runDueReminders(options: { now?: Date; dryRun?: boolean } = {}) {
  const now = options.now ?? new Date();
  const due = await prisma.givingReminder.findMany({ where: { status: "ACTIVE", nextAt: { lte: now } }, orderBy: { nextAt: "asc" }, take: SEND_BATCH });
  let sent = 0, failed = 0;
  for (const row of due) {
    if (options.dryRun) continue;
    const lines = (Array.isArray(row.lines) ? row.lines : []) as ReminderLine[];
    let ok = false;
    if (row.email && lines.length) {
      const message = await reminderEmail({ locale: row.locale, cadence: row.cadence, currency: row.currency, lines, ...reminderLinks(row) });
      const result = await sendArchivedEmail({ to: row.email, ...message, locale: row.locale, recipientUserId: row.userId, origin: "SYSTEM", purpose: "UTILITY", templateName: "GIVING_REMINDER" }).catch(() => ({ ok: false as const }));
      ok = result.ok;
    }
    if (ok) sent++; else failed++;
    await prisma.givingReminder.update({
      where: { id: row.id },
      data: { nextAt: nextReminderAt(row.cadence, now, row.dayOfMonth), ...(ok ? { lastSentAt: now, sentCount: { increment: 1 } } : {}) },
    });
  }
  return { ok: true, due: due.length, sent, failed, dryRun: !!options.dryRun };
}

/** What the donor may see of a reminder: never the email or the token of another. */
export function publicReminder(row: { id: string; cadence: Cadence; status: string; currency: string; lines: unknown; nextAt: Date | null; locale: string }) {
  return { id: row.id, cadence: row.cadence, status: row.status, currency: row.currency, lines: (Array.isArray(row.lines) ? row.lines : []) as ReminderLine[], nextAt: row.nextAt?.toISOString() ?? null, locale: row.locale };
}

async function apply(where: { id: string } | { token: string }, action: ReminderAction) {
  const row = await prisma.givingReminder.findUnique({ where: where as { id: string } });
  if (!row || row.status === "PENDING" || row.status === "STOPPED") return null;
  const now = new Date();
  const data =
    action === "pause" ? { status: "PAUSED" as const }
    : action === "stop" ? { status: "STOPPED" as const, nextAt: null }
    : action === "resume" ? { status: "ACTIVE" as const, nextAt: nextReminderAt(row.cadence, now, row.dayOfMonth) }
    : (() => {
        const cadence: Cadence = action === "friday" ? "FRIDAY" : "MONTHLY";
        const dayOfMonth = cadence === "MONTHLY" ? row.dayOfMonth ?? reminderDayOfMonth(now) : null;
        return { cadence, dayOfMonth, ...(row.status === "ACTIVE" ? { nextAt: nextReminderAt(cadence, now, dayOfMonth) } : {}) };
      })();
  return prisma.givingReminder.update({ where: { id: row.id }, data });
}

export async function reminderByToken(value: string) {
  if (!value || value.length > 64) return null;
  return prisma.givingReminder.findUnique({ where: { token: value } });
}

export const updateReminderByToken = (value: string, action: ReminderAction) => apply({ token: value }, action);

export async function listUserReminders(userId: string) {
  const rows = await prisma.givingReminder.findMany({ where: { userId, status: { in: ["ACTIVE", "PAUSED"] } }, orderBy: { createdAt: "desc" }, take: 50 });
  return rows.map(publicReminder);
}

export async function updateUserReminder(userId: string, id: string, action: ReminderAction) {
  if (!/^[a-f0-9]{24}$/i.test(id)) return null;
  const owned = await prisma.givingReminder.findFirst({ where: { id, userId }, select: { id: true } });
  return owned ? apply({ id }, action) : null;
}
