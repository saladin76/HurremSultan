import test from "node:test";
import assert from "node:assert/strict";
import { canToggleCartMonthly, toggleCartMonthly, type MinbarCartItem } from "../../lib/minbar/cart";

for (const freqKey of ["daily", "friday"] as const) test(`${freqKey} retains its cadence and schedule when the monthly shortcut is invoked`, () => {
  const item: MinbarCartItem = { freqKey, amount: 1, currency: "USD", schedule: { hour: 9, minute: 0 } };
  assert.equal(canToggleCartMonthly(item), false);
  assert.equal(toggleCartMonthly(item), item);
});
test("monthly is a reminder only: a one-time row never turns into a monthly charge", () => {
  const item: MinbarCartItem = { freqKey: "once", amount: 1, currency: "USD", _autoMonthly: true };
  assert.equal(canToggleCartMonthly(item), false);
  assert.equal(toggleCartMonthly(item), item);
  assert.equal(item.freqKey, "once");
});
