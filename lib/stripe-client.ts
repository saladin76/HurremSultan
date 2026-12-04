import { loadStripe } from "@stripe/stripe-js";
import type { Stripe } from "@stripe/stripe-js";

let stripePromise: Promise<Stripe | null> | null = null;

export function getStripePromise(): Promise<Stripe | null> {
  if (!stripePromise) {
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    /* A site without Stripe (Albaraka/PayFor only, or not configured yet) must not
       throw on every checkout render: Stripe.js rejects an empty key. `<Elements>`
       accepts null and simply renders without a Stripe instance. */
    stripePromise = key ? loadStripe(key) : Promise.resolve(null);
  }
  return stripePromise;
}
