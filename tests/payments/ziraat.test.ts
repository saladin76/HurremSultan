import assert from "node:assert/strict";
import crypto from "node:crypto";
import test from "node:test";
import {
  isZiraatCurrencyRefusal,
  naturalCaseCompare,
  redactZiraatResponse,
  verifyZiraatResponse,
  ziraatChargeCurrency,
  ziraatConfig,
  ziraatFormFields,
  ziraatHash,
  ziraatResult,
} from "../../lib/ziraat";
import { ziraatCardFields } from "../../lib/ziraat-card";
import { resolveGateway } from "../../lib/payment-gateway";

const STORE_KEY = "TEST|KEY\\1";
const sha512 = (plain: string) => crypto.createHash("sha512").update(plain, "utf8").digest("base64");

test("ver3 hash: names sorted case-insensitively, values and store key escaped, hash/encoding left out", () => {
  const params = { oid: "A|1", Amount: "10.00", clientid: "190", encoding: "utf-8", hash: "x", rnd: "r\\n" };
  // amount, clientid, oid, rnd  (case-insensitive); | → \|, \ → \\
  const expected = sha512(["10.00", "190", "A\\|1", "r\\\\n", "TEST\\|KEY\\\\1"].join("|"));
  assert.equal(ziraatHash(params, STORE_KEY), expected);
});

test("natural, case-insensitive order like PHP natcasesort", () => {
  const keys = ["Field10", "field2", "Amount", "_x", "b"];
  assert.deepEqual([...keys].sort(naturalCaseCompare), ["_x", "Amount", "b", "field2", "Field10"]);
});

test("form fields are signed and the signature checks out", () => {
  const fields = ziraatFormFields({
    config: { clientId: "190100000", storeKey: STORE_KEY },
    orderId: "65f0c0ffee0000000000abcd",
    amount: "250.00",
    currency: "TRY",
    okUrl: "https://example.org/cb",
    failUrl: "https://example.org/cb",
    locale: "ar",
    rnd: "abc",
  });
  assert.equal(fields.storetype, "3d_pay");
  assert.equal(fields.hashAlgorithm, "ver3");
  assert.equal(fields.currency, "949");
  assert.equal(fields.lang, "en");
  const { hash, ...rest } = fields;
  assert.equal(hash, ziraatHash(rest, STORE_KEY));
});

function bankResponse(extra: Record<string, string> = {}) {
  const body: Record<string, string> = {
    oid: "65f0c0ffee0000000000abcd",
    amount: "250.00",
    mdStatus: "1",
    Response: "Approved",
    ProcReturnCode: "00",
    AuthCode: "123456",
    HostRefNum: "000111",
    TransId: "T1",
    clientid: "190100000",
    ...extra,
  };
  body.HASH = ziraatHash(body, STORE_KEY);
  return body;
}

test("a genuine approval verifies and reads as approved", () => {
  const body = bankResponse();
  assert.equal(verifyZiraatResponse(body, STORE_KEY), true);
  const result = ziraatResult(body);
  assert.equal(result.approved, true);
  assert.equal(result.orderId, "65f0c0ffee0000000000abcd");
  assert.equal(result.amount, "250.00");
});

test("a tampered field, a wrong key or a missing hash never verifies", () => {
  const body = bankResponse();
  assert.equal(verifyZiraatResponse({ ...body, amount: "1.00" }, STORE_KEY), false);
  assert.equal(verifyZiraatResponse(body, "other"), false);
  assert.equal(verifyZiraatResponse({ ...body, HASH: "" }, STORE_KEY), false);
  assert.equal(verifyZiraatResponse(body, undefined), false);
});

test("a countdown field left out of the bank's hash is accepted, but still needs the key", () => {
  const signed = bankResponse();
  const withCountdown = { ...signed, countdown: "5" };
  assert.equal(verifyZiraatResponse(withCountdown, STORE_KEY), true);
  assert.equal(verifyZiraatResponse({ ...withCountdown, amount: "1.00" }, STORE_KEY), false);
});

test("3-D Secure failure or a decline is never an approval", () => {
  assert.equal(ziraatResult(bankResponse({ mdStatus: "0" })).approved, false);
  assert.equal(ziraatResult(bankResponse({ mdStatus: "7" })).approved, false);
  assert.equal(ziraatResult(bankResponse({ ProcReturnCode: "05", Response: "Declined" })).approved, false);
});

test("charge currency: lira stays lira, euro stays euro, the rest in dollars, each only if the account takes it (checklist 38)", () => {
  assert.equal(ziraatChargeCurrency("usd", ["TRY", "USD"]), "USD");
  assert.equal(ziraatChargeCurrency("SAR", ["TRY", "USD"]), "USD");
  assert.equal(ziraatChargeCurrency("EUR", ["TRY", "USD", "EUR"]), "EUR");
  assert.equal(ziraatChargeCurrency("EUR", ["TRY"]), "TRY");
  assert.equal(ziraatChargeCurrency("SAR", ["TRY"]), "TRY");
  assert.equal(ziraatChargeCurrency("USD", ["TRY", "USD"], true), "TRY", "a Turkish card is charged in lira");
});

test("config is null until every value needed to charge is set", () => {
  assert.equal(ziraatConfig({}), null);
  assert.equal(ziraatConfig({ ZIRAAT_CLIENT_ID: "1", ZIRAAT_STORE_KEY: "k" }), null);
  assert.equal(ziraatConfig({ ZIRAAT_CLIENT_ID: "1", ZIRAAT_STORE_KEY: "k", ZIRAAT_3D_URL: "http://insecure" }), null);
  const config = ziraatConfig({ ZIRAAT_CLIENT_ID: "1", ZIRAAT_STORE_KEY: "k", ZIRAAT_3D_URL: "https://bank.example/fim/est3Dgate", ZIRAAT_CURRENCIES: "try, usd, XYZ" });
  assert.deepEqual(config?.currencies, ["TRY", "USD"]);
});

test("a ZIRAAT main gateway without its keys runs on Albaraka", () => {
  const base = { mainGateway: "ZIRAAT" as const, payforEnabled: false, currency: "USD" };
  assert.equal(resolveGateway({ ...base, ziraatReady: true }), "ZIRAAT");
  assert.equal(resolveGateway({ ...base, ziraatReady: false }), "ALBARAKA");
  // PayFor keeps its one-time TRY case whatever the main gateway.
  assert.equal(resolveGateway({ ...base, payforEnabled: true, currency: "TRY", ziraatReady: true }), "PAYFOR");
});

test("card fields and logs", () => {
  assert.deepEqual(ziraatCardFields({ number: "4111 1111 1111 1111", month: "3", year: "2029", cvv: "123" }), {
    pan: "4111111111111111",
    Ecom_Payment_Card_ExpDate_Month: "03",
    Ecom_Payment_Card_ExpDate_Year: "29",
    cv2: "123",
  });
  const safe = redactZiraatResponse({ MaskedPan: "411111***1111", HASH: "abc", cavv: "x", oid: "1" });
  assert.equal(safe.MaskedPan, "***1111");
  assert.equal(safe.HASH, "***");
  assert.equal(safe.cavv, "***");
  assert.equal(safe.oid, "1");
});

test("currency refusal is read from the decline text", () => {
  assert.equal(isZiraatCurrencyRefusal({ procReturnCode: "99", errorMessage: "Invalid currency code" }), true);
  assert.equal(isZiraatCurrencyRefusal({ procReturnCode: "05", errorMessage: "Do not honour" }), false);
});
