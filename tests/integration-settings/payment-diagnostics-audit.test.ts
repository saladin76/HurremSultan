import test from "node:test";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { readFileSync, mkdtempSync, copyFileSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";

type Row = ReturnType<typeof donationRow>;
type Report = {
  readOnly: boolean; databaseWrites: number; paymentChargeCalls: number;
  window: { truncated: boolean; rowsRead: number };
  albaraka: { configuration: { sameTerminalAsCheckout: boolean; sameKeyAsCheckout: boolean; recurringEnabled: boolean }; byMode: Array<{ mode: string; confirmed: number; failed: number }>; codesRecoveredFromSale: number; missingRequestSnapshots: number; donorAccountRecovery: { laterConfirmedAccounts: number; later3DConfirmedAccounts: number; sameCardProven: boolean }; failureCodes: Array<{ code: string; firstAt: string; lastAt: string; attempts: number; uniqueDonors: number; repeatedAttemptsByKnownDonors: number; modes: Record<string, number>; currencyPairs: Record<string, number> }> };
};
type Options = { db: ReturnType<typeof readOnlyDb>; env?: Record<string, string>; days?: number; rowLimit?: number; now?: Date };
type AuditModule = { auditPaymentDiagnostics(options: Options): Promise<Report>; parseAuditOptions(args: string[]): Record<string, unknown> };
// Keep the native ESM import when tsc compiles this test to CommonJS.
const nativeImport = new Function("url", "return import(url)") as (url: string) => Promise<AuditModule>;
const modulePromise = nativeImport(pathToFileURL(resolve("scripts/audit-payment-diagnostics.mjs")).href);
const now = new Date("2026-10-26T05:00:00Z");

function donationRow(id = "local-private-01", orderId: string | null = "ORDERPRIVATE001", extra: Record<string, unknown> = {}) {
  return {
    id, donorId: "donor-private-01", provider: "STRIPE", paymentMethod: "CARD", status: "PAID", paidAt: null,
    createdAt: new Date("2026-10-26T01:00:00Z"), providerOrderId: orderId,
    providerProcReturnCode: null, providerErrorMessage: null, currency: "USD", billingReason: null,
    providerRaw: {}, ...extra,
  };
}

function readOnlyDb(rows: Row[], inspect?: (query: { select: Record<string, boolean>; where: unknown; take: number }) => void) {
  return new Proxy({ donation: new Proxy({ findMany: async (query: { select: Record<string, boolean>; where: unknown; take: number }) => { inspect?.(query); return rows.slice(0, query.take); } }, {
    get(target, key: string) { if (key !== "findMany") throw new Error(`Database mutation or unrelated read: ${key}`); return target.findMany; },
  }) }, { get(target, key: string) { if (key !== "donation") throw new Error(`Forbidden database access: ${key}`); return target.donation; } });
}

test("payment audit only reads bounded fields and counts repeated bank attempts separately from donors", async () => {
  const { auditPaymentDiagnostics } = await modulePromise;
  const failedBank = (donorId: string, code: string) => donationRow("bank-private", null, {
    donorId, provider: "ALBARAKA", paymentMethod: "CARD", status: "FAILED", providerProcReturnCode: code,
    providerErrorMessage: "Fraud Şüphesi private-sensitive-message", providerRaw: { albarakaRequest: { mode: "2D", currencyCode: "TL", cardNo: "4111111111111111" } },
  });
  const rows = [failedBank("donor-one-private", "0059"), failedBank("donor-one-private", "59"), failedBank("donor-two-private", "59"), failedBank("donor-three-private", "1A"), donationRow()];
  const report = await auditPaymentDiagnostics({ db: readOnlyDb(rows, query => {
    assert.equal(query.take, 5001);
    assert.equal(query.select.accessToken, undefined);
    assert.equal(query.select.donor, undefined);
    assert.equal(query.select.cardDetails, undefined);
  }), now });
  const fraud = report.albaraka.failureCodes.find(row => row.code === "59")!;
  assert.equal(fraud.attempts, 3); assert.equal(fraud.uniqueDonors, 2); assert.equal(fraud.repeatedAttemptsByKnownDonors, 1);
  assert.equal(fraud.modes["2D"], 3); assert.equal(fraud.currencyPairs["USD->TL"], 3);
  assert.equal(report.databaseWrites, 0); assert.equal(report.paymentChargeCalls, 0);
  assert.doesNotMatch(JSON.stringify(report), /private|4111111111111111|ORDERPRIVATE001|Fraud Şüphesi/);
});

test("bank audit recovers nested decline codes and separates renewals from first 2D/3D attempts", async () => {
  const { auditPaymentDiagnostics } = await modulePromise;
  const rows = [
    donationRow("bank-a", null, { provider: "ALBARAKA", paymentMethod: "CARD", status: "FAILED", createdAt: new Date("2026-10-25T20:00:00Z"), providerRaw: { albarakaRequest: { mode: "2D", currencyCode: "TL" }, albarakaSale: { ServiceResponseData: { ResponseCode: "0059" } } } }),
    donationRow("bank-b", null, { provider: "ALBARAKA", paymentMethod: "CARD", paidAt: now, providerRaw: { albarakaRequest: { mode: "3D", currencyCode: "TL" } } }),
    donationRow("bank-c", null, { provider: "ALBARAKA", paymentMethod: "CARD", status: "FAILED", providerTxnType: "RecurringSale", providerRaw: { albarakaSale: { ServiceResponseData: { ResponseCode: "05", ResponseDescription: "private decline" } } } }),
  ];
  const report = await auditPaymentDiagnostics({ db: readOnlyDb(rows), now });
  assert.equal(report.albaraka.byMode.find(row => row.mode === "RECURRING_2D")?.failed, 1);
  assert.equal(report.albaraka.byMode.find(row => row.mode === "3D")?.confirmed, 1);
  assert.equal(report.albaraka.failureCodes.find(row => row.code === "05")?.attempts, 1);
  assert.equal(report.albaraka.failureCodes.find(row => row.code === "59")?.attempts, 1);
  assert.equal(report.albaraka.codesRecoveredFromSale, 2);
  assert.equal(report.albaraka.missingRequestSnapshots, 1);
  assert.equal(report.albaraka.donorAccountRecovery.laterConfirmedAccounts, 1);
  assert.equal(report.albaraka.donorAccountRecovery.later3DConfirmedAccounts, 1);
  assert.equal(report.albaraka.donorAccountRecovery.sameCardProven, false);
  assert.doesNotMatch(JSON.stringify(report), /donor-private|private decline|bank-a|bank-b|bank-c/);
});

test("bank audit exposes decline timing and configuration comparisons without terminal values or keys", async () => {
  const { auditPaymentDiagnostics } = await modulePromise;
  const rows = ["2026-10-26T01:00:00Z", "2026-10-20T01:00:00Z"].map(createdAt => donationRow("private-bank", null, { provider: "ALBARAKA", status: "FAILED", providerProcReturnCode: "0148", createdAt: new Date(createdAt) }));
  const report = await auditPaymentDiagnostics({ db: readOnlyDb(rows), now, env: {
    ALBARAKA_MERCHANT_NO: "private-merchant", ALBARAKA_TERMINAL_NO: "private-base", ALBARAKA_POSNET_ID: "private-posnet", ALBARAKA_ENC_KEY: "private-base-key",
    ALBARAKA_2D_TERMINAL_NO: "private-checkout", ALBARAKA_2D_POSNET_ID: "private-checkout-posnet", ALBARAKA_2D_ENC_KEY: "private-checkout-key",
    ALBARAKA_RECURRING_TERMINAL_NO: "private-renewal", ALBARAKA_RECURRING_POSNET_ID: "private-renewal-posnet", ALBARAKA_RECURRING_ENC_KEY: "private-renewal-key", ALBARAKA_RECURRING_ENABLED: "1",
  } });
  const failure = report.albaraka.failureCodes.find(row => row.code === "0148")!;
  assert.equal(failure.firstAt, "2026-10-20T01:00:00.000Z");
  assert.equal(failure.lastAt, "2026-10-26T01:00:00.000Z");
  assert.equal(report.albaraka.configuration.sameTerminalAsCheckout, false);
  assert.equal(report.albaraka.configuration.sameKeyAsCheckout, false);
  assert.equal(report.albaraka.configuration.recurringEnabled, true);
  assert.doesNotMatch(JSON.stringify(report), /private-/);
});

test("invalid options are rejected and the row window is bounded", async () => {
  const { auditPaymentDiagnostics, parseAuditOptions } = await modulePromise;
  assert.throws(() => parseAuditOptions(["--capture"])); assert.throws(() => parseAuditOptions(["--days", "x"])); assert.throws(() => parseAuditOptions(["--check-paypal"]));
  await assert.rejects(auditPaymentDiagnostics({ db: readOnlyDb([]), days: 1000 }), /Invalid audit option/);
  const rows = ["a", "b", "c"].map(id => donationRow(id, null, { provider: "ALBARAKA" }));
  const truncated = await auditPaymentDiagnostics({ db: readOnlyDb(rows), rowLimit: 2, now });
  assert.equal(truncated.window.truncated, true); assert.equal(truncated.window.rowsRead, 2);
});

test("temporary-file CLI resolves application dependencies and fails without printing private exceptions", () => {
  const dir = mkdtempSync(resolve(tmpdir(), "payment-audit-test-"));
  const script = resolve(dir, "audit.mjs");
  try {
    copyFileSync("scripts/audit-payment-diagnostics.mjs", script);
    const source = readFileSync(script, "utf8");
    assert.doesNotMatch(source, /fetch\(|albarakaService|dispatchEvent|\.donation\.(update|create|delete)/);
    const app = resolve(dir, "application");
    mkdirSync(resolve(app, "node_modules/@next/env"), { recursive: true });
    mkdirSync(resolve(app, "node_modules/@prisma/client"), { recursive: true });
    writeFileSync(resolve(app, "package.json"), "{}");
    writeFileSync(resolve(app, "node_modules/@next/env/index.js"), 'exports.loadEnvConfig = (cwd, dev) => { if(cwd !== process.cwd() || dev !== false) throw new Error("wrong environment"); };');
    writeFileSync(resolve(app, "node_modules/@prisma/client/index.js"), 'exports.PrismaClient = class { donation = { findMany: async () => [] }; async $disconnect() {} };');
    const report = JSON.parse(execFileSync(process.execPath, [script], { cwd: app, encoding: "utf8", stdio: "pipe" })) as Report;
    assert.equal(report.readOnly, true); assert.equal(report.window.rowsRead, 0);
    assert.throws(() => execFileSync(process.execPath, [script, "--unknown"], { cwd: dir, encoding: "utf8", stdio: "pipe" }), (error: unknown) => {
      assert.match(String((error as { stderr: string }).stderr), /Private details suppressed/); return true;
    });
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
