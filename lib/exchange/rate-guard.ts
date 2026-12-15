/**
 * Safety rules for the USD-base rate table (checklist 34–36). Pure: no Prisma,
 * so the rules are tested directly (tests/site-pages/currencies.test.ts).
 *
 *  - Pegged currencies always use their fixed rate against the dollar, never
 *    the feed's figure (34).
 *  - A rate is never zero or missing once known: a feed that drops a code
 *    keeps the last good value (35).
 *  - A floating rate that moves more than MAX_RATE_JUMP since the last good
 *    value is held: the old value stays in force for charges, the currency is
 *    hidden from visitors (they see USD), and an administrator accepts the new
 *    rate from the dashboard (35).
 *  - A table older than STALE_AFTER_MS hides every floating currency from
 *    visitors until the feed recovers (35). Pegged currencies stay, their rate
 *    cannot go stale.
 */

/** Units per US dollar, as each central bank fixes them. */
export const PEGGED_USD_RATES: Readonly<Record<string, number>> = {
  SAR: 3.75,
  AED: 3.6725,
  QAR: 3.64,
  OMR: 0.3845,
  JOD: 0.709,
};

/**
 * Offered currencies whose rate floats. GBP, KWD, EGP and MAD are display
 * currencies (36): the donor sees the amount in them, and is charged in the
 * currency the gateway takes, shown before paying.
 */
export const FLOATING_CURRENCIES = ["TRY", "EUR", "GBP", "KWD", "EGP", "MAD"] as const;

/** Display-only: shown to the donor, never charged (checklist 36). */
export const DISPLAY_ONLY_CURRENCIES: readonly string[] = ["GBP", "KWD", "EGP", "MAD"];

export const MAX_RATE_JUMP = 0.1;
export const STALE_AFTER_MS = 36 * 60 * 60 * 1000;

export type HeldRate = { proposed: number; previous: number; at: string };
export type HeldRates = Record<string, HeldRate>;

function positive(value: unknown): number | null {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Fixed rates over whatever the table says. */
export function withPegs(rates: Record<string, number>): Record<string, number> {
  return { ...rates, ...PEGGED_USD_RATES, USD: 1 };
}

/** Read the stored `held` JSON defensively. */
export function parseHeldRates(raw: unknown): HeldRates {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: HeldRates = {};
  for (const [code, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!value || typeof value !== "object") continue;
    const v = value as Record<string, unknown>;
    const proposed = positive(v.proposed), previous = positive(v.previous);
    if (proposed && previous && typeof v.at === "string") out[code.toUpperCase()] = { proposed, previous, at: v.at };
  }
  return out;
}

/**
 * Merge a fresh feed into the last good table. `previous` is the stored table
 * (already guarded); `previousHeld` the jumps still awaiting review.
 */
export function guardRates(
  next: Record<string, number>,
  previous: Record<string, number> | null,
  previousHeld: HeldRates = {},
  now: Date = new Date(),
): { rates: Record<string, number>; held: HeldRates } {
  const rates: Record<string, number> = {};
  for (const [code, value] of Object.entries(previous ?? {})) {
    const n = positive(value);
    if (n) rates[code.toUpperCase()] = n;
  }
  for (const [code, value] of Object.entries(next)) {
    const n = positive(value);
    if (n) rates[code.toUpperCase()] = n;
  }
  const held: HeldRates = {};
  for (const code of FLOATING_CURRENCIES) {
    const fresh = positive(next[code]);
    const last = positive(previousHeld[code]?.previous) ?? positive(previous?.[code]);
    if (!fresh || !last) continue;
    if (Math.abs(fresh / last - 1) > MAX_RATE_JUMP) {
      rates[code] = last;
      held[code] = { proposed: fresh, previous: last, at: previousHeld[code]?.at ?? now.toISOString() };
    }
  }
  return { rates: withPegs(rates), held };
}

/** An administrator accepted a held rate: it becomes the rate in force. */
export function acceptHeld(
  rates: Record<string, number>,
  held: HeldRates,
  code: string,
): { rates: Record<string, number>; held: HeldRates } | null {
  const c = code.toUpperCase();
  const row = held[c];
  if (!row) return null;
  const rest = { ...held };
  delete rest[c];
  return { rates: withPegs({ ...rates, [c]: row.proposed }), held: rest };
}

/** Floating currencies a visitor must not be priced in right now, and why. */
export function unavailableCurrencies(
  rates: Record<string, number>,
  held: HeldRates,
  fetchedAt: Date,
  now: Date = new Date(),
): Record<string, "held" | "stale" | "missing"> {
  const stale = now.getTime() - fetchedAt.getTime() > STALE_AFTER_MS;
  const out: Record<string, "held" | "stale" | "missing"> = {};
  for (const code of FLOATING_CURRENCIES) {
    if (held[code]) out[code] = "held";
    else if (!positive(rates[code])) out[code] = "missing";
    else if (stale) out[code] = "stale";
  }
  return out;
}

/** The table visitors get: unavailable currencies left out, so the site prices them in USD. */
export function publicRates(
  rates: Record<string, number>,
  held: HeldRates,
  fetchedAt: Date,
  now: Date = new Date(),
): { rates: Record<string, number>; unavailable: string[] } {
  const unavailable = unavailableCurrencies(rates, held, fetchedAt, now);
  const out = withPegs(rates);
  for (const code of Object.keys(unavailable)) delete out[code];
  return { rates: out, unavailable: Object.keys(unavailable) };
}
