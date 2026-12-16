/**
 * USD-base exchange rates: persisted in MongoDB, refreshed from ExchangeRate-API on a schedule.
 * All server conversions read from DB (with short in-memory TTL)  not the external API per request.
 */

import { prisma } from "@/lib/prisma";
import { acceptHeld, guardRates, parseHeldRates, withPegs, type HeldRates } from "./rate-guard";

export const EXCHANGE_SNAPSHOT_KEY = "usd_latest";

const BASE = "USD";
const MEM_TTL_MS = 45_000;

let memoryRates: { rates: Record<string, number>; fetchedAt: number } | null = null;

function apiKey(): string {
  const k = process.env.EXCHANGE_RATE_API_KEY?.trim();
  if (!k) throw new Error("EXCHANGE_RATE_API_KEY is not set");
  return k;
}

function coerceRates(raw: unknown): Record<string, number> {
  if (!raw || typeof raw !== "object") return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) out[k.toUpperCase()] = n;
  }
  if (!out.USD) out.USD = 1;
  return out;
}

/** Fetch from ExchangeRate-API (server only; used by cron and bootstrap). */
export async function fetchRatesFromExternalApi(): Promise<{
  rates: Record<string, number>;
  timeLastUpdateUtc: string;
}> {
  const url = `https://v6.exchangerate-api.com/v6/${apiKey()}/latest/${BASE}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Exchange rate API HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    result?: string;
    conversion_rates?: Record<string, number>;
    time_last_update_utc?: string;
  };
  if (data.result !== "success" || !data.conversion_rates) {
    throw new Error("Exchange rate API returned invalid payload");
  }
  return {
    rates: coerceRates(data.conversion_rates),
    timeLastUpdateUtc: data.time_last_update_utc ?? new Date().toISOString(),
  };
}

/**
 * Save a fresh feed through the safety rules (lib/exchange/rate-guard.ts):
 * pegged rates fixed, no code ever dropped, a jump of more than 10% held for
 * review. Returns the table now in force.
 */
export async function persistExchangeRates(
  rates: Record<string, number>,
  fetchedAt: Date
): Promise<Record<string, number>> {
  const before = await prisma.exchangeRateSnapshot.findUnique({ where: { key: EXCHANGE_SNAPSHOT_KEY } });
  const guarded = guardRates(coerceRates(rates), before ? coerceRates(before.rates) : null, parseHeldRates(before?.held));
  const held = Object.keys(guarded.held).length ? (guarded.held as object) : null;
  if (held) console.warn("[exchange-rates] held for review:", Object.keys(guarded.held).join(", "));
  await prisma.exchangeRateSnapshot.upsert({
    where: { key: EXCHANGE_SNAPSHOT_KEY },
    create: {
      key: EXCHANGE_SNAPSHOT_KEY,
      baseCode: BASE,
      rates: guarded.rates as object,
      held: held ?? undefined,
      fetchedAt,
    },
    update: {
      rates: guarded.rates as object,
      held,
      fetchedAt,
    },
  });
  memoryRates = null;
  return guarded.rates;
}

/** An administrator accepted a held jump (dashboard → cart settings → exchange rates). */
export async function acceptHeldExchangeRate(code: string): Promise<{ rates: Record<string, number>; held: HeldRates } | null> {
  const row = await prisma.exchangeRateSnapshot.findUnique({ where: { key: EXCHANGE_SNAPSHOT_KEY } });
  if (!row) return null;
  const next = acceptHeld(coerceRates(row.rates), parseHeldRates(row.held), code);
  if (!next) return null;
  await prisma.exchangeRateSnapshot.update({
    where: { key: EXCHANGE_SNAPSHOT_KEY },
    data: { rates: next.rates as object, held: Object.keys(next.held).length ? (next.held as object) : null },
  });
  memoryRates = null;
  return next;
}

/** Call external API and save. Returns the new rates map. */
export async function refreshExchangeRatesFromApi(): Promise<Record<string, number>> {
  const { rates, timeLastUpdateUtc } = await fetchRatesFromExternalApi();
  const fetchedAt = new Date(timeLastUpdateUtc);
  const out = await persistExchangeRates(rates, Number.isNaN(fetchedAt.getTime()) ? new Date() : fetchedAt);
  memoryRates = { rates: out, fetchedAt: Date.now() };
  return out;
}

export async function loadRatesFromDatabase(): Promise<{
  rates: Record<string, number>;
  held: HeldRates;
  fetchedAt: Date;
} | null> {
  const row = await prisma.exchangeRateSnapshot.findUnique({
    where: { key: EXCHANGE_SNAPSHOT_KEY },
  });
  if (!row) return null;
  const rates = coerceRates(row.rates as unknown);
  if (Object.keys(rates).length === 0) return null;
  // Pegs also apply to a table saved before the guard existed.
  return { rates: withPegs(rates), held: parseHeldRates(row.held), fetchedAt: row.fetchedAt };
}

/**
 * Rates for server-side conversion (donations, Stripe, etc.).
 * Reads DB; 45s memory cache. If no row, refreshes from API once (bootstrap).
 */
export async function getUsdBaseRatesForServer(): Promise<Record<string, number>> {
  const now = Date.now();
  if (memoryRates && now - memoryRates.fetchedAt < MEM_TTL_MS) {
    return memoryRates.rates;
  }

  const fromDb = await loadRatesFromDatabase();
  if (fromDb) {
    memoryRates = { rates: fromDb.rates, fetchedAt: now };
    return fromDb.rates;
  }

  return await refreshExchangeRatesFromApi();
}

/* Re-exported so every existing `from "@/lib/exchange/rates-service"` import keeps
   working. The implementations live in ./convert, which has no Prisma dependency. */
export { convertAmountInCurrencyToTry, convertAmountInCurrencyToUsd } from "./convert";
