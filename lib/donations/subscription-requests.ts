import { SITE_CONFIG } from "../site-config";
import "server-only";
import { prisma } from "../prisma";
import { writeAuditLog } from "../audit-log";
import { sendArchivedEmail } from "../communication/system-email";
import { paymentPublicOrigin } from "../payment-public-origin";
import { receiptMoney, RECEIPT_BRANDS, receiptLocale } from "../templates/receipt-localization";
import { INSTITUTION_EMAIL_LOGO_PATH } from "../templates/email-assets";
import { BRAND_EMAIL_STYLE, brandEmailButton, brandEmailHtml, brandEmailNote, brandEmailSection } from "../templates/font";
import { subscriptionRequestCopy, subscriptionRequestKindIndex, subscriptionRequestStatusLabel, subscriptionRequestFollowUp } from "./subscription-request-copy";
import { tgNotify } from "../telegram/client";
import { profileSubscriptionsHref, subscriptionManagementHref } from "./subscription-navigation";

const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export async function notifySubscriptionRequest(id: string, completed = false) {
  const row = await prisma.subscriptionServiceRequest.findUnique({ where: { id } });
  if (!row) return;
  const donor = await prisma.user.findUnique({ where: { id: row.donorId }, select: { email: true, name: true } });
  const copy = subscriptionRequestCopy(row.locale), locale = receiptLocale(row.locale);
  const title = completed ? subscriptionRequestStatusLabel(row.status, row.locale) : copy[7], kind = copy[subscriptionRequestKindIndex(row.kind)];
  const origin = paymentPublicOrigin(SITE_CONFIG.url);
  await writeAuditLog({ actorRole: "SYSTEM", action: completed ? "SUBSCRIPTION_REQUEST_RESOLVED" : "SUBSCRIPTION_REQUEST_RECEIVED", entityType: "SubscriptionServiceRequest", entityId: id, stream: completed ? "TEAM" : "SITE", messageAr: completed ? "إغلاق متابعة طلب إدارة تبرع دوري" : "طلب جديد لإدارة تبرع دوري", metadata: { subscriptionId: row.subscriptionId, kind: row.kind, status: row.status } });
  if (!completed) await tgNotify(`طلب إدارة تبرع دوري\n${subscriptionRequestCopy("ar")[subscriptionRequestKindIndex(row.kind)]}\n${origin}${subscriptionManagementHref(row.donorId, row.subscriptionId, row.id)}`, { html: false }).catch(() => false);
  if (!donor?.email) return;
  const details = [kind, row.requestedAmount !== null ? receiptMoney(row.requestedAmount, row.currency, locale) : "", row.note, completed && row.resolutionNote ? `${subscriptionRequestFollowUp(locale)[1]}: ${row.resolutionNote}` : "", `${subscriptionRequestFollowUp(locale)[9]}: ${row.id}`].filter(Boolean).map(escape).join("<br>");
  // Design: the recurring-giving ("reminder") emails, teal band.
  const html = brandEmailHtml({
    locale, dir: ["ar", "ur"].includes(locale) ? "rtl" : "ltr", origin, logoSrc: origin + INSTITUTION_EMAIL_LOGO_PATH,
    title: escape(title), color: SITE_CONFIG.colors.teal,
    body: [
      brandEmailSection(`<p style="${BRAND_EMAIL_STYLE.text};${BRAND_EMAIL_STYLE.strong}">${escape(donor.name || "")}</p><p style="${BRAND_EMAIL_STYLE.text}">${details}</p>${completed ? "" : `<p style="${BRAND_EMAIL_STYLE.text}">${escape(copy[11])}</p>`}`, "0 28px 4px"),
      brandEmailButton(origin + profileSubscriptionsHref(locale, row.subscriptionId), escape(copy[0]), { color: SITE_CONFIG.colors.teal }),
      brandEmailNote(escape(RECEIPT_BRANDS[locale])),
    ].join("\n"),
  });
  await sendArchivedEmail({ to: donor.email, subject: title, html, locale, recipientUserId: row.donorId, recipientName: donor.name, origin: "SYSTEM", purpose: "TRANSACTIONAL", templateName: completed ? "subscription_request_resolved" : "subscription_request_received" });
}
