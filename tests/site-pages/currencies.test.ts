import test from "node:test";
import assert from "node:assert/strict";
import { RETIRED_CURRENCY_OPTIONS, SUPPORTED_CURRENCY_CODES } from "../../lib/supported-currencies";
import { currencyForCountry } from "../../lib/geo/country-to-currency";
import { roundSuggestedDonationAmount } from "../../lib/campaign/suggested-donations";
import { currencySymbol, formatMoney } from "../../lib/minbar/money";
import {
  MAX_RATE_JUMP, PEGGED_USD_RATES, STALE_AFTER_MS, acceptHeld, guardRates, publicRates, unavailableCurrencies,
} from "../../lib/exchange/rate-guard";

test("the site offers exactly the twelve currencies of the approved demo (checklist 30)", () => {
  assert.deepEqual([...SUPPORTED_CURRENCY_CODES], ["TRY", "USD", "EUR", "GBP", "SAR", "QAR", "AED", "OMR", "JOD", "KWD", "EGP", "MAD"]);
  for (const retired of RETIRED_CURRENCY_OPTIONS) assert.ok(!SUPPORTED_CURRENCY_CODES.includes(retired.code));
});

test("the visitor's country suggests its currency, anything else is USD (checklist 31)", () => {
  assert.equal(currencyForCountry("QA"), "QAR");
  assert.equal(currencyForCountry("EG"), "EGP");
  assert.equal(currencyForCountry("MA"), "MAD");
  assert.equal(currencyForCountry("TR"), "TRY");
  assert.equal(currencyForCountry("DE"), "EUR");
  for (const country of ["CA", "AU", "BH", "BR", "ID"]) assert.equal(currencyForCountry(country), "USD", country);
  for (const country of ["SA", "AE", "OM", "JO", "KW", "GB", "US"]) assert.ok(SUPPORTED_CURRENCY_CODES.includes(currencyForCountry(country)!), country);
  assert.equal(currencyForCountry("XX"), null);
});

test("converted suggestions are rounded like 350 / 750 / 1500, never 364 or 1456 (checklist 32)", () => {
  assert.equal(roundSuggestedDonationAmount(100 * 3.64), 350);
  assert.equal(roundSuggestedDonationAmount(200 * 3.64), 750);
  assert.equal(roundSuggestedDonationAmount(400 * 3.64), 1500);
  assert.equal(roundSuggestedDonationAmount(100 * 0.307), 30);
  assert.equal(roundSuggestedDonationAmount(10 * 0.307), 3);
  assert.equal(roundSuggestedDonationAmount(22.5), 25);
  assert.equal(roundSuggestedDonationAmount(9), 9);
  assert.equal(roundSuggestedDonationAmount(0), 0);
});

test("symbols sit where each language puts them, Arabic signs only on the Arabic site (checklist 33)", () => {
  assert.equal(currencySymbol("QAR", "ar"), "ر.ق");
  assert.equal(currencySymbol("QAR", "en"), "QAR");
  assert.equal(currencySymbol("EUR", "fr"), "€");
  assert.equal(currencySymbol("CAD"), "C$", "a retired currency still prints on old receipts");
  assert.equal(formatMoney(1500, "SAR", "en"), "SAR 1,500");
  assert.equal(formatMoney(1250, "EUR", "de"), "1.250 €");
  assert.equal(formatMoney(1250, "TRY", "tr"), "₺1.250");
  assert.match(formatMoney(350, "QAR", "ar"), /350\s+ر\.ق/);
  assert.doesNotMatch(formatMoney(350, "QAR", "fr"), /[؀-ۿ]/);
});

test("pegged currencies always use their fixed rate (checklist 34)", () => {
  const { rates } = guardRates({ USD: 1, SAR: 3.9, AED: 3.5, TRY: 40 }, null);
  for (const [code, rate] of Object.entries(PEGGED_USD_RATES)) assert.equal(rates[code], rate, code);
  assert.equal(rates.TRY, 40);
});

test("a rate is never zero or dropped, and a big jump is held for review (checklist 35)", () => {
  const previous = { USD: 1, TRY: 40, EUR: 0.9, EGP: 50 };
  const step1 = guardRates({ USD: 1, TRY: 0, EUR: 0.91, EGP: 50 * (1 + MAX_RATE_JUMP + 0.05) }, previous, {}, new Date("2026-12-15T00:00:00Z"));
  assert.equal(step1.rates.TRY, 40, "a zero keeps the last good value");
  assert.equal(step1.rates.EUR, 0.91, "a small move is taken");
  assert.equal(step1.rates.EGP, 50, "the jump is not taken");
  assert.deepEqual(Object.keys(step1.held), ["EGP"]);
  // Still far off on the next refresh: stays held, the first time it was seen is kept.
  const step2 = guardRates({ USD: 1, TRY: 40, EGP: 60 }, step1.rates, step1.held, new Date("2026-12-15T01:00:00Z"));
  assert.equal(step2.rates.EGP, 50);
  assert.equal(step2.held.EGP.at, "2026-12-15T00:00:00.000Z");
  assert.equal(step2.held.EGP.proposed, 60);
  // The feed settles back near the old value: released without review.
  const step3 = guardRates({ USD: 1, TRY: 40, EGP: 51 }, step2.rates, step2.held);
  assert.equal(step3.rates.EGP, 51);
  assert.deepEqual(step3.held, {});
  // An administrator accepts the jump instead.
  const accepted = acceptHeld(step2.rates, step2.held, "egp");
  assert.equal(accepted?.rates.EGP, 60);
  assert.deepEqual(accepted?.held, {});
  assert.equal(acceptHeld(step2.rates, step2.held, "TRY"), null);
});

test("a held or stale floating rate is hidden from visitors, pegged ones stay (checklist 35)", () => {
  const rates = { USD: 1, TRY: 40, EUR: 0.9, GBP: 0.8, KWD: 0.3, EGP: 50, MAD: 10, ...PEGGED_USD_RATES };
  const now = new Date("2026-12-15T12:00:00Z");
  const fresh = new Date(now.getTime() - 60_000);
  const held = { EGP: { proposed: 60, previous: 50, at: now.toISOString() } };
  assert.deepEqual(unavailableCurrencies(rates, held, fresh, now), { EGP: "held" });
  const visible = publicRates(rates, held, fresh, now);
  assert.equal(visible.rates.EGP, undefined);
  assert.equal(visible.rates.TRY, 40);
  const stale = publicRates(rates, {}, new Date(now.getTime() - STALE_AFTER_MS - 1), now);
  assert.deepEqual(stale.unavailable.sort(), ["EGP", "EUR", "GBP", "KWD", "MAD", "TRY"]);
  assert.equal(stale.rates.SAR, 3.75);
  assert.equal(stale.rates.USD, 1);
});
