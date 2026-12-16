/**
 * Which currency the card is actually charged in, per gateway (checklist 36–39, 41).
 * Pure, so the rules are tested directly (tests/payments/charge-currency.test.ts).
 *
 * The donor picks a display currency; the gateway decides the charge:
 *  - A card that is probably Turkish is charged in Turkish lira, whatever the
 *    display currency (37). Stage 1 (41): the visitor is in Turkey or gave a
 *    +90 phone. Stage 2 (42, the bank's BIN service) replaces the guess once
 *    Ziraat provides it.
 *  - PayFor's merchant account is lira only.
 *  - Ziraat Bankası: lira stays lira, euro stays euro, every other currency is
 *    charged in dollars (38), each only when the merchant account takes it,
 *    otherwise lira.
 *  - Albaraka follows ALBARAKA_CHARGE_CURRENCY (lib/albaraka.ts).
 *  - Stripe charges the display currency itself.
 * GBP, KWD, EGP and MAD are therefore never charged by the Turkish banks: they
 * are display currencies, and the amount that binds is the one charged (36).
 */
import { normalizeCurrencyCode } from "../exchange/convert";

export type ChargeGateway = "PAYFOR" | "ALBARAKA" | "STRIPE" | "ZIRAAT";
export type AlbarakaPolicy = "TRY" | "USD" | "DONOR";

/** Stage 1 of card detection: where the visitor is, or the phone they gave. */
export function isTurkishCardLikely(input: { ipCountry?: string | null; phoneCountry?: string | null } | null | undefined): boolean {
  return input?.ipCountry === "TR" || input?.phoneCountry === "TR";
}

export function albarakaChargeFor(display: string, policy: AlbarakaPolicy, turkishCard = false): "TRY" | "USD" | "EUR" {
  const c = normalizeCurrencyCode(display);
  if (turkishCard) return "TRY";
  if (policy === "USD") return "USD";
  if (policy === "DONOR" && (c === "USD" || c === "EUR" || c === "TRY")) return c;
  return "TRY";
}

export function ziraatChargeFor(display: string, accepted: readonly string[], turkishCard = false): string {
  const c = normalizeCurrencyCode(display);
  if (turkishCard || c === "TRY") return "TRY";
  const wanted = c === "EUR" ? "EUR" : "USD";
  return accepted.includes(wanted) ? wanted : "TRY";
}

export function chargeCurrencyFor(input: {
  gateway: ChargeGateway;
  currency: string;
  turkishCard?: boolean;
  albarakaPolicy?: AlbarakaPolicy;
  ziraatAccepted?: readonly string[];
}): string {
  const turkish = input.turkishCard === true;
  switch (input.gateway) {
    case "STRIPE": return normalizeCurrencyCode(input.currency);
    case "PAYFOR": return "TRY";
    case "ZIRAAT": return ziraatChargeFor(input.currency, input.ziraatAccepted ?? ["TRY"], turkish);
    case "ALBARAKA": return albarakaChargeFor(input.currency, input.albarakaPolicy ?? "TRY", turkish);
  }
}
