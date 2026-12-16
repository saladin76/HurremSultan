import test from "node:test";
import assert from "node:assert/strict";
import { albarakaChargeFor, chargeCurrencyFor, isTurkishCardLikely, ziraatChargeFor } from "../../lib/donations/charge-currency";
import { convertAmountBetween } from "../../lib/exchange/convert";

test("stage 1 card detection: in Turkey, or a +90 phone (checklist 41)", () => {
  assert.equal(isTurkishCardLikely({ ipCountry: "TR", phoneCountry: null }), true);
  assert.equal(isTurkishCardLikely({ ipCountry: "DE", phoneCountry: "TR" }), true);
  assert.equal(isTurkishCardLikely({ ipCountry: "QA", phoneCountry: "QA" }), false);
  assert.equal(isTurkishCardLikely(null), false);
});

test("a card that looks Turkish is charged in lira on every Turkish bank, whatever the display currency (checklist 37)", () => {
  for (const currency of ["USD", "EUR", "SAR", "GBP", "TRY"]) {
    assert.equal(chargeCurrencyFor({ gateway: "ALBARAKA", currency, turkishCard: true, albarakaPolicy: "USD" }), "TRY", currency);
    assert.equal(chargeCurrencyFor({ gateway: "ZIRAAT", currency, turkishCard: true, ziraatAccepted: ["TRY", "USD", "EUR"] }), "TRY", currency);
    assert.equal(chargeCurrencyFor({ gateway: "PAYFOR", currency, turkishCard: true }), "TRY", currency);
  }
});

test("display-only currencies are never charged by the Turkish banks (checklist 36)", () => {
  for (const currency of ["GBP", "KWD", "EGP", "MAD"]) {
    assert.equal(ziraatChargeFor(currency, ["TRY", "USD", "EUR"]), "USD", currency);
    assert.equal(albarakaChargeFor(currency, "DONOR"), "TRY", currency);
    assert.equal(chargeCurrencyFor({ gateway: "PAYFOR", currency }), "TRY", currency);
  }
});

test("Albaraka keeps its policy for other cards; Stripe charges what is on screen", () => {
  assert.equal(albarakaChargeFor("EUR", "TRY"), "TRY");
  assert.equal(albarakaChargeFor("EUR", "USD"), "USD");
  assert.equal(albarakaChargeFor("EUR", "DONOR"), "EUR");
  assert.equal(albarakaChargeFor("SAR", "DONOR"), "TRY");
  assert.equal(chargeCurrencyFor({ gateway: "STRIPE", currency: "gbp" }), "GBP");
  assert.equal(chargeCurrencyFor({ gateway: "STRIPE", currency: "DEFAULT" }), "USD");
});

test("conversion between any two currencies goes through the dollar table", () => {
  const rates = { USD: 1, TRY: 40, SAR: 3.75, EUR: 0.9 };
  assert.equal(convertAmountBetween(375, "SAR", "USD", rates), 100);
  assert.equal(convertAmountBetween(375, "SAR", "TRY", rates), 4000);
  assert.equal(convertAmountBetween(90, "EUR", "EUR", rates), 90);
  assert.throws(() => convertAmountBetween(10, "XYZ", "USD", rates), /Missing USD-base rate/);
});
