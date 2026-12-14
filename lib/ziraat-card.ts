/**
 * The card fields the browser adds to the Ziraat Bankası (Nestpay) 3D Pay form.
 * Client-safe: no Node imports. They go straight to the bank, never to our server,
 * and are not part of the signed hash.
 */
export function ziraatCardFields(card: { number: string; month: string; year: string; cvv: string }): Record<string, string> {
  return {
    pan: card.number.replace(/\D/g, ""),
    Ecom_Payment_Card_ExpDate_Month: card.month.padStart(2, "0").slice(-2),
    Ecom_Payment_Card_ExpDate_Year: card.year.slice(-2),
    cv2: card.cvv,
  };
}
