/** Display-only diagnostics. No persistence, settlement, capture or retry dependencies. */
const record = (value: unknown): Record<string, unknown> => value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};

type GatewayAmountInput = {
  provider: string | null;
  paidAt: Date | string | null;
  paidAmount: number | null;
  paidCurrency: string | null;
  providerRaw: unknown;
};

/** A request snapshot proves the amount attempted; only the ledger records confirmed money. */
export function gatewayDisplayAmounts(donation: GatewayAmountInput) {
  const raw = record(donation.providerRaw);
  let requestedGatewayAmount: number | null = null;
  let requestedGatewayCurrency: string | null = null;
  if (donation.provider === "ALBARAKA") {
    const initial = record(raw.albarakaRequest);
    const request = Object.keys(initial).length ? initial : record(raw.albarakaRecurring);
    const minor = Number(request.amount);
    const code = String(request.currencyCode ?? "");
    if (Number.isFinite(minor) && minor > 0 && ["TL", "US", "EU"].includes(code)) {
      requestedGatewayAmount = minor / 100;
      requestedGatewayCurrency = ({ TL: "TRY", US: "USD", EU: "EUR" } as Record<string, string>)[code];
    }
  }
  return {
    paidAmount: donation.paidAt ? donation.paidAmount : null,
    paidCurrency: donation.paidAt ? donation.paidCurrency : null,
    requestedGatewayAmount,
    requestedGatewayCurrency,
  };
}
