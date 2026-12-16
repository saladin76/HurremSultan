# Ziraat card payments: setup

The site has **two** Ziraat rails. They are different banks with different systems:

| Rail | Bank | System | Code | Status |
|---|---|---|---|---|
| `PAYFOR` | Ziraat **Katılım** | PayFor 3D Pay | `lib/payfor.ts`, `app/api/payfor/3dpay/*` | Already in use (Minber's setup) |
| `ZIRAAT` | Ziraat **Bankası** | Nestpay (EST / Asseco) 3D Pay | `lib/ziraat.ts`, `app/api/ziraat/3dpay/*` | Ready. Off until its env values are set |

Ask the foundation which bank its merchant account is with. If it is Ziraat Katılım, fill the `PAYFOR_*` values and leave `ZIRAAT_*` empty.

## Ziraat Bankası (Nestpay): turning it on

1. From the bank's merchant panel, get the **client ID** and the **3D store key** (*3D Güvenlik Anahtarı*). Ask the bank for the 3D Pay gateway URL.
2. Set these on the deploy (Vercel → Settings → Environment Variables) and redeploy:

   | Variable | Required | Value |
   |---|---|---|
   | `ZIRAAT_CLIENT_ID` | yes | Merchant (client) ID |
   | `ZIRAAT_STORE_KEY` | yes | 3D store key |
   | `ZIRAAT_3D_URL` | yes | `https://…/fim/est3Dgate` (test: `https://entegrasyon.asseco-see.com.tr/fim/est3Dgate`) |
   | `ZIRAAT_CURRENCIES` | no | Currencies the account takes, e.g. `TRY,USD,EUR`. Default `TRY`. Lira is charged in lira, euro in euro, every other currency in dollars, each only when listed here; otherwise in lira. A card that looks Turkish (visitor in Turkey, or a +90 phone) is always charged in lira (checklist 37, 38) |
   | `ZIRAAT_CURRENCY_REFUSAL_CODES` | no | The bank's code(s) for "currency not accepted" (checklist 43). With them, the failure page offers "continue in TRY" |
   | `ZIRAAT_API_USER`, `ZIRAAT_API_PASSWORD`, `ZIRAAT_API_URL` | no | For status and refund calls later. Charging does not need them |

3. In the bank panel, allow the site's domain as the return address. The callback is `https://<domain>/api/ziraat/3dpay/callback` for both success and failure.
4. In the dashboard, go to **General → Payment gateways** and choose **Ziraat Bankası** as the main gateway. The card can't be selected until step 2 is done.

While Ziraat Bankası is the main gateway, one-time card donations go through it. Two things don't change:
- With PayFor switched on, PayFor still takes one-time TRY donations.
- Pinned donors and country rules still apply.

If the env values are later removed, the site falls back to Albaraka by itself.

## Testing

Use the test URL and the test card the bank gives with the test merchant account. Run the following on a preview deploy, never against the live merchant:
1. Donate in TRY and complete 3-D Secure. The donation must show as paid, with provider `ZIRAAT`, and the receipt shows the TRY amount.
2. Fail 3-D Secure (wrong SMS code). The donor lands on the failure page and the donation is `FAILED`.
3. Donate in a currency that is charged in another one (for example SAR, charged in USD or TRY). Before payment, the checkout shows "Your card will be charged …" with the converted amount.

**If step 1 ends on the failure page,** look for `callback not authenticated` in the logs. It means the bank's `HASH` did not verify: its version signs a different set of fields. Send the bank's callback field list (from the log line `[Ziraat CALLBACK] Bank response`) and adjust `verifyZiraatResponse` in `lib/ziraat.ts`. Field names live only in `ziraatFormFields`, `lib/ziraat-card.ts` and `ziraatResult`.

## What still needs the bank (checklist 42, 43, 160)

- **BIN lookup service:** recognises a Turkish card from its first digits. The routing has no BIN step yet, and a Turkish card in another currency follows the currency rules above.
- **Accepted currencies:** for Turkish and foreign cards.
- **Currency-refusal code:** goes in `ZIRAAT_CURRENCY_REFUSAL_CODES`.

Unit tests: `npm run test:payments`.
