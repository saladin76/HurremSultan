/**
 * Monthly giving is a reminder only (BASE_PLAN decision 9, checklist items 60,
 * 86 and 110): the bank offers no automatic monthly debit, so the public site
 * never starts a recurring charge. A donor who wants to give regularly picks a
 * free reminder (every Friday or monthly) that sends a payment link.
 *
 * The recurring engine (Subscription, Albaraka plans, the dashboard) stays in
 * place for plans that already exist; set this to `true` to offer it again.
 */
export const PUBLIC_RECURRING = false;

/** Cadences a donor can be reminded at. */
export const REMINDER_CADENCES = ["friday", "monthly"] as const;
export type ReminderCadence = (typeof REMINDER_CADENCES)[number];

export function isReminderCadence(value: unknown): value is ReminderCadence {
  return typeof value === "string" && (REMINDER_CADENCES as readonly string[]).includes(value);
}
