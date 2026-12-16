/**
 * When a giving reminder goes out. Pure, so it is pinned by tests.
 *
 * Reminders leave at 09:00 Istanbul time (06:00 UTC; Türkiye keeps UTC+3 all
 * year): every Friday, or every month on the day the donor first gave
 * (capped at the 28th so February never skips a month).
 */
export type ReminderCadenceValue = "FRIDAY" | "MONTHLY";

const SEND_HOUR_UTC = 6;
const FRIDAY = 5;

/** The day of the month a monthly reminder keeps (1-28). */
export function reminderDayOfMonth(from: Date): number {
  return Math.min(from.getUTCDate(), 28);
}

/** The first send time strictly after `after`. */
export function nextReminderAt(cadence: ReminderCadenceValue, after: Date, dayOfMonth?: number | null): Date {
  if (cadence === "FRIDAY") {
    const at = new Date(Date.UTC(after.getUTCFullYear(), after.getUTCMonth(), after.getUTCDate(), SEND_HOUR_UTC));
    let days = (FRIDAY - at.getUTCDay() + 7) % 7;
    if (days === 0 && at.getTime() <= after.getTime()) days = 7;
    at.setUTCDate(at.getUTCDate() + days);
    return at;
  }
  const day = Math.min(Math.max(Math.trunc(dayOfMonth ?? reminderDayOfMonth(after)), 1), 28);
  let at = new Date(Date.UTC(after.getUTCFullYear(), after.getUTCMonth(), day, SEND_HOUR_UTC));
  if (at.getTime() <= after.getTime()) at = new Date(Date.UTC(after.getUTCFullYear(), after.getUTCMonth() + 1, day, SEND_HOUR_UTC));
  return at;
}

/** The first reminder after a gift: never the same week (Friday) or month (monthly). */
export function firstReminderAt(cadence: ReminderCadenceValue, paidAt: Date): Date {
  if (cadence === "FRIDAY") return nextReminderAt("FRIDAY", new Date(paidAt.getTime() + 24 * 3600 * 1000));
  return nextReminderAt("MONTHLY", new Date(Date.UTC(paidAt.getUTCFullYear(), paidAt.getUTCMonth(), reminderDayOfMonth(paidAt), SEND_HOUR_UTC)), reminderDayOfMonth(paidAt));
}
