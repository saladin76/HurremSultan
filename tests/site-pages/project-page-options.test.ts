import test from "node:test";
import assert from "node:assert/strict";
import { timeLeft } from "../../lib/minbar/countdown";
import { validateWorkspaceSettings } from "../../lib/content-editor/workspace-settings";
import { SETTING_FIELDS } from "../../lib/content-editor/workspace";

const now = new Date("2026-12-14T10:00:00Z");
const row = { id: "aaaaaaaaaaaaaaaaaaaaaaaa", goalType: "OPEN", fundraisingMode: "AMOUNT", targetAmount: 0 };
const other = (n: number) => String(n).padStart(24, "b");

test("the countdown counts days, hours and minutes, and stops at the end (checklist 92)", () => {
  assert.deepEqual(timeLeft(new Date("2026-12-16T13:30:00Z"), now), { days: 2, hours: 3, minutes: 30 });
  assert.deepEqual(timeLeft(new Date("2026-12-14T10:00:20Z"), now), { days: 0, hours: 0, minutes: 1 });
  assert.equal(timeLeft(now, now), null);
  assert.equal(timeLeft(new Date("2026-12-01T00:00:00Z"), now), null);
  assert.equal(timeLeft(new Date("not a date"), now), null);
});

test("the project editor offers the page options", () => {
  const keys = SETTING_FIELDS.campaigns.map((f) => f.key);
  for (const key of ["endsAt", "baselineDonorCount", "relatedMode", "relatedCampaignIds"]) assert.ok(keys.includes(key), key);
});

test("other projects: up to four, never the project itself (checklist 90)", () => {
  const ids = [1, 2, 3, 4].map(other);
  assert.deepEqual(validateWorkspaceSettings("campaigns", row, { relatedMode: "pick", relatedCampaignIds: ids }), { relatedMode: "pick", relatedCampaignIds: ids });
  assert.throws(() => validateWorkspaceSettings("campaigns", row, { relatedCampaignIds: [...ids, other(5)] }));
  assert.throws(() => validateWorkspaceSettings("campaigns", row, { relatedCampaignIds: [row.id] }));
  assert.throws(() => validateWorkspaceSettings("campaigns", row, { relatedCampaignIds: ["not-an-id"] }));
  assert.throws(() => validateWorkspaceSettings("campaigns", row, { relatedMode: "random" }));
});

test("the old site's donor count is a whole number; the end date is read in Istanbul time", () => {
  assert.deepEqual(validateWorkspaceSettings("campaigns", row, { baselineDonorCount: 1250 }), { baselineDonorCount: 1250 });
  assert.throws(() => validateWorkspaceSettings("campaigns", row, { baselineDonorCount: 12.5 }));
  assert.throws(() => validateWorkspaceSettings("campaigns", row, { baselineDonorCount: -1 }));
  const saved = validateWorkspaceSettings("campaigns", row, { endsAt: "2026-12-31T23:59" });
  assert.equal(new Date(String(saved.endsAt)).toISOString(), "2026-12-31T20:59:00.000Z");
  assert.deepEqual(validateWorkspaceSettings("campaigns", row, { endsAt: "" }), { endsAt: null });
});
