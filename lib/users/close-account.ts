import "server-only";
import { prisma } from "@/lib/prisma";

/** Placeholder identity written over a closed account. `.invalid` is a reserved TLD, so nothing is
 * ever delivered to it, and the id keeps `email` unique. */
export const DELETED_DONOR_NAME = "متبرع محذوف";
export function deletedEmailFor(id: string) {
  return `deleted+${id}@deleted.invalid`;
}

export type CloseAccountError = "NOT_FOUND" | "ADMIN_ACCOUNT" | "ACTIVE_SUBSCRIPTIONS" | "ACCOUNT_CHANGED";

/**
 * Closes an account. Financial records are append-only, so the user row and everything hanging off
 * it financially stay: donations, subscriptions, receipts and certificates keep pointing at the same
 * donorId (kept for the legal retention period). What goes is the person: their personal data is
 * overwritten, sign-in is made impossible, and saved cards, sign-in links, sessions, cart, reminders,
 * favourites and newsletter address are removed. Refused for an admin and while a recurring plan is live.
 */
export async function closeAccount(id: string): Promise<{ ok: true; donationsKept: number; previous: { name: string | null; email: string | null; role: string } } | { ok: false; error: CloseAccountError; livePlans?: number }> {
  const user = await prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, role: true } });
  if (!user) return { ok: false, error: "NOT_FOUND" };
  if (user.role === "ADMIN") return { ok: false, error: "ADMIN_ACCOUNT" };
  const livePlans = await prisma.subscription.count({ where: { donorId: id, status: { in: ["ACTIVE", "PAUSED"] } } });
  if (livePlans > 0) return { ok: false, error: "ACTIVE_SUBSCRIPTIONS", livePlans };
  const donationCount = await prisma.donation.count({ where: { donorId: id } });
  try {
    await prisma.$transaction(async (tx) => {
      const current = await tx.user.findUnique({ where: { id }, select: { role: true } });
      if (!current || current.role === "ADMIN") throw new Error("ACCOUNT_CHANGED");
      if (await tx.subscription.count({ where: { donorId: id, status: { in: ["ACTIVE", "PAUSED"] } } })) throw new Error("ACTIVE_SUBSCRIPTIONS");
      await tx.account.deleteMany({ where: { userId: id } });
      await tx.donorLoginIdentity.deleteMany({ where: { userId: id } });
      await tx.donorLoginChallenge.updateMany({ where: { OR: [{ linkUserId: id }, { invitationUserId: id }] }, data: { consumed: true } });
      await tx.session.deleteMany({ where: { userId: id } });
      await tx.cartItem.deleteMany({ where: { userId: id } });
      // Inactive plans retain their history but cannot reference a removed card.
      await tx.subscription.updateMany({ where: { donorId: id, status: { notIn: ["ACTIVE", "PAUSED"] } }, data: { paymentCardId: null } });
      await tx.creditCard.deleteMany({ where: { userId: id } });
      await tx.donorCommunicationProfile.updateMany({ where: { userId: id }, data: { email: null, phone: null, doNotContact: true, emailOptIn: false, smsOptIn: false, whatsappOptIn: false } });
      // Reminders are contact, not money: stop them and drop the address they were sent to.
      await tx.givingReminder.updateMany({ where: { userId: id }, data: { status: "STOPPED", email: null, phone: null, nextAt: null } });
      await tx.favoriteProject.deleteMany({ where: { userId: id } });
      if (user.email) await tx.newsletterSubscriber.deleteMany({ where: { email: user.email.toLowerCase() } });
      await tx.user.update({
        where: { id },
        data: {
          name: DELETED_DONOR_NAME, email: deletedEmailFor(id), emailVerified: null, image: null, password: null, phone: null, birthdate: null, gender: null,
          city: null, region: null, clarityId: null, country: null, countryCode: null, countryName: null, registeredAt: null, verifiedAt: null,
          role: "DONOR", dashboardPermissions: [], emailNotifications: false, smsNotifications: false,
        },
      });
    });
  } catch (error) {
    if (error instanceof Error && (error.message === "ACCOUNT_CHANGED" || error.message === "ACTIVE_SUBSCRIPTIONS")) return { ok: false, error: error.message };
    if ((error as { code?: string })?.code === "P2034") return { ok: false, error: "ACCOUNT_CHANGED" };
    throw error;
  }
  return { ok: true, donationsKept: donationCount, previous: { name: user.name, email: user.email, role: user.role } };
}
