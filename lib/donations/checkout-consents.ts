/**
 * The newsletter and WhatsApp consents a donor ticks at checkout (checklist 96).
 *
 * Both boxes start unticked and are independent. The choice travels with the
 * order (`Donation.attribution.checkout_consents`) and is applied only once the
 * bank confirms the payment (`dispatchDonationPaid`), so an order that never
 * completes, or a guessed order id, signs no one up:
 *  - newsletter: the double opt-in of lib/newsletter/service.ts (a confirmation
 *    email; nothing is sent to the address until it is confirmed),
 *  - WhatsApp: `DonorCommunicationProfile.whatsappOptIn`, the flag every
 *    WhatsApp campaign already checks.
 */
import "server-only";

export type CheckoutConsents = { newsletter: boolean; whatsapp: boolean; at: string };

/** Only an explicit `true` counts; anything else is no consent. Null when nothing was ticked. */
export function parseCheckoutConsents(raw: unknown, now: Date = new Date()): CheckoutConsents | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const value = raw as Record<string, unknown>;
  const newsletter = value.newsletter === true, whatsapp = value.whatsapp === true;
  return newsletter || whatsapp ? { newsletter, whatsapp, at: now.toISOString() } : null;
}

/** Read back from a stored order. */
export function storedCheckoutConsents(attribution: unknown): CheckoutConsents | null {
  if (!attribution || typeof attribution !== "object" || Array.isArray(attribution)) return null;
  const raw = (attribution as Record<string, unknown>).checkout_consents;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const value = raw as Record<string, unknown>;
  const newsletter = value.newsletter === true, whatsapp = value.whatsapp === true;
  return newsletter || whatsapp ? { newsletter, whatsapp, at: typeof value.at === "string" ? value.at : "" } : null;
}

/** Called by `dispatchDonationPaid`. Safe to call again for the same order. */
export async function applyCheckoutConsents(donationId: string): Promise<{ newsletter: boolean; whatsapp: boolean }> {
  const { prisma } = await import("@/lib/prisma");
  const donation = await prisma.donation.findUnique({
    where: { id: donationId },
    select: { status: true, paidAt: true, locale: true, attribution: true, donorId: true, donor: { select: { email: true, phone: true } } },
  });
  const consents = donation && donation.status === "PAID" && donation.paidAt ? storedCheckoutConsents(donation.attribution) : null;
  if (!donation || !consents) return { newsletter: false, whatsapp: false };
  let newsletter = false, whatsapp = false;
  if (consents.newsletter && donation.donor?.email) {
    const { subscribe } = await import("@/lib/newsletter/service");
    newsletter = (await subscribe({ email: donation.donor.email, locale: donation.locale, source: "checkout" })).ok;
  }
  if (consents.whatsapp && donation.donorId && donation.donor?.phone) {
    const profiles = await import("@/lib/communication/donor-communication-profile-service");
    const current = await profiles.getProfile(donation.donorId);
    if (!current) await profiles.upsertProfileForUser(donation.donorId, { donationLocale: donation.locale });
    if (!current?.whatsappOptIn) {
      const result = await profiles.setProfileConsent(donation.donorId, { whatsappOptIn: true, consentSource: "checkout" }, { actorId: donation.donorId, actorName: null, actorRole: "DONOR" });
      whatsapp = result.ok;
    } else whatsapp = true;
  }
  return { newsletter, whatsapp };
}
