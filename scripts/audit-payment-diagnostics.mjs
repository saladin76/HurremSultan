#!/usr/bin/env node
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

/**
 * Run from the application directory. Works when extracted to /tmp with git show.
 * node /tmp/audit-payment-diagnostics.mjs --days 7
 *
 * Never imports settlement, reconciliation, card charging, messaging or cron code.
 * It makes no outbound requests.
 * Output contains aggregate counts and anonymous samples, never donor/order/card IDs.
 */
const HOUR = 3_600_000;
const object = value => value && typeof value === "object" && !Array.isArray(value) ? value : {};
const allowed = (value, values) => values.includes(value) ? value : "UNKNOWN";
const currency = value => allowed(value, ["USD", "EUR", "TRY", "TL", "US", "EU", "GBP", "SAR", "KWD", "QAR", "AED", "CAD", "AUD", "JPY", "BHD", "JOD", "OMR"]);
const increment = (counts, key) => { counts[key] = (counts[key] ?? 0) + 1; };

function integerOption(value, fallback, maximum) {
  if (value === undefined) return fallback;
  if (!Number.isInteger(value) || value < 1 || value > maximum) throw new Error("Invalid audit option");
  return value;
}

function bankCode(row) {
  const raw = object(row.providerRaw);
  const nested = object(object(raw.albarakaSale).ServiceResponseData).ResponseCode;
  const code = String(row.providerProcReturnCode || nested || "").toUpperCase().trim();
  if (/^00\d{2}$/.test(code)) return code.slice(2);
  return /^(\d{2}|\d[A-Z]|\d{4})$/.test(code) ? code : "UNKNOWN";
}

function bankContext(row) {
  const raw = object(row.providerRaw);
  const recurring = row.providerTxnType === "RecurringSale" || row.billingReason === "subscription_cycle" || Object.keys(object(raw.albarakaRecurring)).length > 0;
  const request = recurring ? object(raw.albarakaRecurring) : object(raw.albarakaRequest);
  const selected = String(request.mode ?? "").toUpperCase();
  const mode = recurring ? "RECURRING_2D" : ["3D", "3DS"].includes(selected) ? "3D" : selected === "2D" ? "2D" : "UNKNOWN";
  const md = String(raw.albarakaMdStatus ?? object(raw.albarakaVerification).MdStatus ?? "");
  const code = bankCode(row);
  const phase = row.paidAt ? "confirmed" : code !== "UNKNOWN" ? "bank_response" : md && md !== "1" ? "3d_authentication_not_completed" : "unclassified_or_unconfirmed";
  return { mode, request, phase };
}

/** Aggregate evidence only: account recovery does not establish same-card recovery. */
function bankComparisons(rows) {
  const byMode = new Map();
  const byDay = new Map();
  const phases = {};
  let missingRequestSnapshots = 0;
  let codesRecoveredFromSale = 0;
  const fraudByDonor = new Map();
  for (const row of rows) {
    const context = bankContext(row);
    const group = byMode.get(context.mode) ?? { mode: context.mode, rows: [] };
    group.rows.push(row); byMode.set(context.mode, group);
    const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(row.createdAt));
    const daily = byDay.get(day) ?? []; daily.push(row); byDay.set(day, daily);
    increment(phases, context.phase);
    if (!Object.keys(context.request).length) missingRequestSnapshots++;
    if (!row.providerProcReturnCode && bankCode(row) !== "UNKNOWN") codesRecoveredFromSale++;
    if (!row.paidAt && row.status === "FAILED" && ["59", "34"].includes(bankCode(row)) && row.donorId) {
      const date = new Date(row.createdAt).getTime();
      fraudByDonor.set(row.donorId, Math.min(fraudByDonor.get(row.donorId) ?? date, date));
    }
  }
  const recovered = new Set(); const recovered3D = new Set();
  for (const row of rows) {
    const failure = fraudByDonor.get(row.donorId);
    if (row.paidAt && failure !== undefined && new Date(row.createdAt).getTime() > failure) {
      recovered.add(row.donorId);
      if (bankContext(row).mode === "3D") recovered3D.add(row.donorId);
    }
  }
  return {
    byMode: [...byMode.values()].map(({ mode, rows: group }) => ({ mode, ...stateCounts(group), failureCodes: group.filter(row => !row.paidAt && row.status === "FAILED").reduce((counts, row) => { increment(counts, bankCode(row)); return counts; }, {}) })),
    byIstanbulDay: [...byDay].sort(([a], [b]) => a.localeCompare(b)).map(([day, group]) => ({ day, ...stateCounts(group) })),
    outcomePhases: phases, missingRequestSnapshots, codesRecoveredFromSale,
    donorAccountRecovery: { fraudDeclinedAccounts: fraudByDonor.size, laterConfirmedAccounts: recovered.size, later3DConfirmedAccounts: recovered3D.size, sameCardProven: false },
  };
}

function bankConfiguration(env) {
  const pick = names => {
    const source = names.find(name => typeof env[name] === "string" && env[name].length > 0) ?? null;
    return { source, value: source ? env[source] : "" };
  };
  const profile = (terminalKeys, posnetKeys, keyKeys) => {
    const terminal = pick(terminalKeys), posnet = pick(posnetKeys), key = pick(keyKeys);
    return { terminal, posnet, key };
  };
  const twoD = profile(["ALBARAKA_2D_TERMINAL_NO", "ALBARAKA_RECURRING_TERMINAL_NO", "ALBARAKA_TERMINAL_NO"], ["ALBARAKA_2D_POSNET_ID", "ALBARAKA_RECURRING_POSNET_ID", "ALBARAKA_POSNET_ID"], ["ALBARAKA_2D_ENC_KEY", "ALBARAKA_ENC_KEY"]);
  const recurring = profile(["ALBARAKA_RECURRING_TERMINAL_NO", "ALBARAKA_2D_TERMINAL_NO", "ALBARAKA_TERMINAL_NO"], ["ALBARAKA_RECURRING_POSNET_ID", "ALBARAKA_2D_POSNET_ID", "ALBARAKA_POSNET_ID"], ["ALBARAKA_RECURRING_ENC_KEY", "ALBARAKA_2D_ENC_KEY", "ALBARAKA_ENC_KEY"]);
  const publicProfile = cfg => ({ terminalSource: cfg.terminal.source, posnetSource: cfg.posnet.source, keySource: cfg.key.source, present: Boolean(env.ALBARAKA_MERCHANT_NO && cfg.terminal.value && cfg.posnet.value && cfg.key.value.length >= 8), surroundingWhitespace: [cfg.terminal.value, cfg.posnet.value, cfg.key.value].some(value => value !== value.trim()) });
  return { source: "CLI and current production env files; not a bank permission check or live PM2 memory inspection", twoD: publicProfile(twoD), recurring: publicProfile(recurring), recurringEnabled: env.ALBARAKA_RECURRING_ENABLED === "1", sameTerminalAsCheckout: Boolean(twoD.terminal.value && twoD.terminal.value === recurring.terminal.value), samePosnetAsCheckout: Boolean(twoD.posnet.value && twoD.posnet.value === recurring.posnet.value), sameKeyAsCheckout: Boolean(twoD.key.value && twoD.key.value === recurring.key.value) };
}

function failureKind(row, code) {
  if (["59", "34", "63", "83"].includes(code)) return "fraud_or_security_decline";
  if (code === "1A") return "additional_authentication_required";
  if (code === "0148") return "merchant_terminal_or_ip_rejected";
  if (code === "0127") return "duplicate_order_reference";
  if (code === "UNKNOWN" && /fraud|şüphe|suphe/i.test(row.providerErrorMessage ?? "")) return "fraud_text_without_code";
  return "other_decline_or_error";
}

function stateCounts(rows) {
  return {
    total: rows.length,
    confirmed: rows.filter(row => row.paidAt).length,
    failed: rows.filter(row => !row.paidAt && row.status === "FAILED").length,
    unconfirmed: rows.filter(row => !row.paidAt && row.status !== "FAILED").length,
    failedWithPaidAt: rows.filter(row => row.paidAt && row.status === "FAILED").length,
  };
}

export async function auditPaymentDiagnostics({ db, env = {}, days, rowLimit, now = new Date() }) {
  days = integerOption(days, 7, 31);
  rowLimit = integerOption(rowLimit, 5000, 10000);
  const since = new Date(now.getTime() - days * 24 * HOUR);
  const fetched = await db.donation.findMany({
    where: { createdAt: { gte: since, lte: now }, provider: "ALBARAKA" },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: rowLimit + 1,
    select: {
      id: true, donorId: true, createdAt: true, paidAt: true, status: true, provider: true, paymentMethod: true,
      providerOrderId: true, providerProcReturnCode: true, providerErrorMessage: true, providerRaw: true,
      currency: true, billingReason: true, providerTxnType: true,
    },
  });
  const rows = fetched.slice(0, rowLimit);
  const bankRows = rows.filter(row => row.provider === "ALBARAKA");
  const failures = bankRows.filter(row => !row.paidAt && row.status === "FAILED");
  const codes = new Map();
  for (const row of failures) {
    const code = bankCode(row);
    const kind = failureKind(row, code);
    const key = `${code}/${kind}`;
    const group = codes.get(key) ?? { code, kind, attempts: 0, donors: new Set(), rowsWithoutDonor: 0, modes: {}, currencyPairs: {}, firstAt: new Date(row.createdAt).toISOString(), lastAt: new Date(row.createdAt).toISOString() };
    const at = new Date(row.createdAt).toISOString();
    if (at < group.firstAt) group.firstAt = at;
    if (at > group.lastAt) group.lastAt = at;
    group.attempts++;
    if (row.donorId) group.donors.add(row.donorId); else group.rowsWithoutDonor++;
    const { request: snapshot, mode } = bankContext(row);
    increment(group.modes, mode);
    increment(group.currencyPairs, `${currency(row.currency)}->${currency(snapshot.currencyCode)}`);
    codes.set(key, group);
  }
  const report = {
    checkedAt: now.toISOString(), readOnly: true,
    databaseWrites: 0, paymentChargeCalls: 0, messagingCalls: 0, cronExecutionRequests: 0, albarakaProviderCalls: 0,
    environmentSource: "CLI environment plus Next production env files; PM2 process environment is not read",
    window: { since: since.toISOString(), until: now.toISOString(), rowsRead: rows.length, rowLimit, truncated: fetched.length > rowLimit, ordering: "newest first" },
    albaraka: {
      ...stateCounts(bankRows),
      ...bankComparisons(bankRows),
      configuration: bankConfiguration(env),
      failureCodes: [...codes.values()].map(({ donors, rowsWithoutDonor, ...group }) => ({ ...group, uniqueDonors: donors.size, rowsWithoutDonor, repeatedAttemptsByKnownDonors: group.attempts - donors.size - rowsWithoutDonor })).sort((a, b) => b.attempts - a.attempts),
      note: "These are attempts and distinct donor accounts, not distinct cards or issuer countries. Request currency is attempted, not proof of a debit. No bank inquiry is made.",
    },
    notes: [
      "No capture, sale, retry, settlement, cancellation, reconciliation or notification is performed.",
      "Unconfirmed local rows are not proof of a decline, completed payment or provider hold.",
      "No donor contacts, card data, credentials, order/capture identifiers or raw gateway messages are printed.",
    ],
  };
  return report;
}

export function parseAuditOptions(args) {
  const options = {};
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    const key = { "--days": "days", "--row-limit": "rowLimit" }[arg];
    if (!key || !/^\d+$/.test(args[i + 1] ?? "")) throw new Error("Unknown or invalid audit option");
    options[key] = Number(args[++i]);
  }
  return options;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  let db;
  try {
    const options = parseAuditOptions(process.argv.slice(2));
    // Resolve dependencies from the application, not from the temporary script's folder.
    const requireApp = createRequire(resolve(process.cwd(), "package.json"));
    requireApp("@next/env").loadEnvConfig(process.cwd(), false, { info() {}, error() {} });
    const { PrismaClient } = requireApp("@prisma/client");
    db = new PrismaClient({ log: [] });
    console.log(JSON.stringify(await auditPaymentDiagnostics({ db, env: process.env, ...options }), null, 2));
  } catch {
    console.error("Read-only payment audit failed. Check the application directory, options and database access. Private details suppressed.");
    process.exitCode = 1;
  } finally {
    if (db) await db.$disconnect().catch(() => {});
  }
}
