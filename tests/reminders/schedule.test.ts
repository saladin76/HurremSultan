import test from "node:test";
import assert from "node:assert/strict";
import { firstReminderAt, nextReminderAt, reminderDayOfMonth } from "../../lib/reminders/schedule";

const iso = (d: Date) => d.toISOString();

test("Friday reminders leave on the next Friday at 06:00 UTC", () => {
  // Wednesday 2026-12-16 10:00 UTC → Friday 2026-12-18 06:00 UTC
  assert.equal(iso(nextReminderAt("FRIDAY", new Date("2026-12-16T10:00:00Z"))), "2026-12-18T06:00:00.000Z");
  // Friday before 06:00 → the same day
  assert.equal(iso(nextReminderAt("FRIDAY", new Date("2026-12-18T05:00:00Z"))), "2026-12-18T06:00:00.000Z");
  // Friday after 06:00 → a week later
  assert.equal(iso(nextReminderAt("FRIDAY", new Date("2026-12-18T06:00:00Z"))), "2026-12-25T06:00:00.000Z");
});

test("monthly reminders keep the day, capped at the 28th", () => {
  assert.equal(reminderDayOfMonth(new Date("2026-01-31T12:00:00Z")), 28);
  assert.equal(iso(nextReminderAt("MONTHLY", new Date("2026-01-28T07:00:00Z"), 28)), "2026-02-28T06:00:00.000Z");
  assert.equal(iso(nextReminderAt("MONTHLY", new Date("2026-12-10T07:00:00Z"), 15)), "2026-12-15T06:00:00.000Z");
  assert.equal(iso(nextReminderAt("MONTHLY", new Date("2026-12-20T07:00:00Z"), 15)), "2027-01-15T06:00:00.000Z");
});

test("the first reminder is never in the week or month of the gift", () => {
  // Paid on a Thursday: not the next morning, the Friday after.
  assert.equal(iso(firstReminderAt("FRIDAY", new Date("2026-12-17T20:00:00Z"))), "2026-12-25T06:00:00.000Z");
  assert.equal(iso(firstReminderAt("MONTHLY", new Date("2026-12-14T20:00:00Z"))), "2027-01-14T06:00:00.000Z");
});
