import test from "node:test";
import assert from "node:assert/strict";
import { FUNDRAISER_CODE, newFundraiserCode, parseFundraiserInput } from "../../lib/fundraiser-input";
import { isValidReferralCode } from "../../lib/referral";
import { ROOT_PAGE_FOLDERS } from "../../lib/minbar/root-pages";

test("a personal fundraising page needs a name and keeps only clean, bounded text (checklist 70)", () => {
  assert.deepEqual(parseFundraiserInput({ displayName: "  سارة  " }), { ok: true, value: { displayName: "سارة", title: null, message: null, goalUSD: null } });
  assert.deepEqual(parseFundraiserInput({ displayName: "" }), { ok: false, error: "display-name-required" });
  assert.deepEqual(parseFundraiserInput({}), { ok: false, error: "display-name-required" });
  assert.deepEqual(parseFundraiserInput({ displayName: "x".repeat(61) }), { ok: false, error: "too-long" });
  assert.deepEqual(parseFundraiserInput({ displayName: "A", message: "m".repeat(601) }), { ok: false, error: "too-long" });
  const ok = parseFundraiserInput({ displayName: "A\u0007li", title: "  Help   me ", message: "line one\nline two" });
  assert.ok(ok.ok);
  if (ok.ok) {
    assert.equal(ok.value.displayName, "Ali");
    assert.equal(ok.value.title, "Help me");
    assert.equal(ok.value.message, "line one\nline two");
  }
});

test("the goal is optional, rounded, and kept within sensible bounds", () => {
  const goal = (v: unknown) => parseFundraiserInput({ displayName: "A", goalUSD: v });
  assert.deepEqual(goal(""), { ok: true, value: { displayName: "A", title: null, message: null, goalUSD: null } });
  assert.equal(goal(1999.6).ok && (goal(1999.6) as { value: { goalUSD: number } }).value.goalUSD, 2000);
  assert.equal(goal("5,000").ok, true);
  assert.deepEqual(goal(5), { ok: false, error: "goal-out-of-range" });
  assert.deepEqual(goal(2_000_000), { ok: false, error: "goal-out-of-range" });
  assert.deepEqual(goal("abc"), { ok: false, error: "goal-out-of-range" });
});

test("page codes are valid referral codes, so donations through them are credited", () => {
  for (let i = 0; i < 200; i++) {
    const code = newFundraiserCode();
    assert.match(code, FUNDRAISER_CODE);
    assert.ok(isValidReferralCode(code));
  }
  assert.ok((ROOT_PAGE_FOLDERS as readonly string[]).includes("f"), "/f is a page, not a project slug");
});
