import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { requireAdminOrDashboardPermission } from "@/lib/dashboard/api-auth";
import { auditActorFromDashboardSession, writeAuditLog } from "@/lib/audit-log";
import { acceptHeldExchangeRate, loadRatesFromDatabase } from "@/lib/exchange/rates-service";
import { DISPLAY_ONLY_CURRENCIES, PEGGED_USD_RATES, STALE_AFTER_MS, unavailableCurrencies } from "@/lib/exchange/rate-guard";
import { SUPPORTED_CURRENCY_CODES } from "@/lib/supported-currencies";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };

/**
 * GET  the rates in force for the twelve offered currencies, their age, and
 *      any jump held for review (lib/exchange/rate-guard.ts).
 * POST { code }  accept a held rate: it replaces the previous one at once.
 */
export async function GET() {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "generalSettings");
  if (denied) return denied;
  try {
    const row = await loadRatesFromDatabase();
    if (!row) return NextResponse.json({ fetchedAt: null, staleAfterHours: STALE_AFTER_MS / 3_600_000, currencies: [] }, { headers });
    const unavailable = unavailableCurrencies(row.rates, row.held, row.fetchedAt);
    return NextResponse.json({
      fetchedAt: row.fetchedAt.toISOString(),
      staleAfterHours: STALE_AFTER_MS / 3_600_000,
      currencies: SUPPORTED_CURRENCY_CODES.map((code) => ({
        code,
        rate: row.rates[code] ?? null,
        kind: code === "USD" ? "base" : PEGGED_USD_RATES[code] ? "pegged" : DISPLAY_ONLY_CURRENCIES.includes(code) ? "display" : "floating",
        unavailable: unavailable[code] ?? null,
        held: row.held[code] ?? null,
      })),
    }, { headers });
  } catch {
    return NextResponse.json({ error: "تعذر تحميل أسعار الصرف" }, { status: 503, headers });
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions), denied = requireAdminOrDashboardPermission(session, "generalSettings");
  if (denied) return denied;
  const body = await request.json().catch(() => null) as { code?: unknown } | null;
  const code = typeof body?.code === "string" ? body.code.toUpperCase() : "";
  if (!SUPPORTED_CURRENCY_CODES.includes(code)) return NextResponse.json({ error: "عملة غير معروفة" }, { status: 400, headers });
  try {
    const before = await loadRatesFromDatabase();
    const held = before?.held[code];
    const next = await acceptHeldExchangeRate(code);
    if (!next || !held) return NextResponse.json({ error: "لا يوجد سعر بانتظار المراجعة لهذه العملة" }, { status: 409, headers });
    await writeAuditLog({ ...auditActorFromDashboardSession(session!), stream: "TEAM", action: "exchange.rate.accept", entityType: "ExchangeRateSnapshot", entityId: code,
      messageAr: `اعتماد سعر صرف جديد لـ ${code}`, messageEn: `Accepted a new exchange rate for ${code}`,
      metadata: { code, previous: held.previous, accepted: held.proposed, heldSince: held.at } });
    return NextResponse.json({ ok: true, rate: next.rates[code] }, { headers });
  } catch {
    return NextResponse.json({ error: "تعذر اعتماد السعر" }, { status: 503, headers });
  }
}
