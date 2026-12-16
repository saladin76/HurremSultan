import { localeDirection } from "../locales";
import { automaticEmailHtml, brandEmailButton, brandEmailHtml, brandEmailNote } from "@/lib/templates/font";
import "server-only";
import { createDeliveryRecord, markDeliveryStatus } from "./delivery-log-service";
import { getActiveElasticEmailRuntimeConfig, type ElasticEmailRuntimeValues, type ActiveRuntimeConfig } from "./runtime-config";
import { sendEmailMessage, EMAIL_PROVIDER_ID } from "./providers/email/client";

export type ArchivedEmailInput = {
  to: string;
  subject: string;
  html: string;
  text?: string | null;
  recipientUserId?: string | null;
  recipientName?: string | null;
  locale?: string | null;
  origin?: "SYSTEM" | "MANUAL" | "TEST" | "TRIGGER" | "CAMPAIGN";
  purpose?: "TRANSACTIONAL" | "MARKETING" | "UTILITY";
  templateId?: string | null;
  templateName?: string | null;
  createdBy?: string | null;
};

export type ArchivedEmailResult =
  | { ok: true; deliveryId: string; providerMessageId: string | null }
  | { ok: false; reason: string; deliveryId?: string };

export async function sendArchivedEmail(input: ArchivedEmailInput, runtime?: ActiveRuntimeConfig<ElasticEmailRuntimeValues>): Promise<ArchivedEmailResult> {
  const html = input.origin === "CAMPAIGN" ? input.html : automaticEmailHtml(input.html, input.locale ?? undefined);
  const created = await createDeliveryRecord({
    channel: "EMAIL",
    provider: EMAIL_PROVIDER_ID,
    recipientEmail: input.to,
    recipientUserId: input.recipientUserId ?? null,
    recipientName: input.recipientName ?? null,
    locale: input.locale ?? null,
    origin: input.origin ?? "SYSTEM",
    purpose: input.purpose ?? "TRANSACTIONAL",
    templateId: input.templateId ?? null,
    templateName: input.templateName ?? null,
    renderedSubject: input.subject,
    renderedBody: html,
    createdBy: input.createdBy ?? null,
    status: "RENDERED",
  });
  if (!created.ok) return { ok: false, reason: "ARCHIVE_FAILED" };
  const deliveryId = created.data.id;
  const config = runtime ?? await getActiveElasticEmailRuntimeConfig();
  const result = await sendEmailMessage({ to: input.to, subject: input.subject, html, text: input.text }, config);
  if (!result.ok) {
    const terminal = result.reason.endsWith("_NOT_CONFIGURED") || result.reason === "PROVIDER_DISABLED" || result.reason === "INTEGRATION_DECRYPTION_FAILED" || result.reason === "INTEGRATION_DATABASE_UNAVAILABLE";
    await markDeliveryStatus(deliveryId, terminal ? "SKIPPED" : "FAILED", { errorMessage: result.reason });
    return { ok: false, reason: result.reason, deliveryId };
  }
  await markDeliveryStatus(deliveryId, "SENT", { providerMessageId: result.providerMessageId, internalAccepted: result.internalAccepted });
  return { ok: true, deliveryId, providerMessageId: result.providerMessageId };
}

const SUBJECTS: Record<string, string> = {
  ar: "تأكيد بريدك الإلكتروني",
  tr: "E-posta adresinizi doğrulayın",
  fr: "Confirmez votre adresse e-mail",
  es: "Confirma tu correo electrónico",
  pt: "Confirme o seu e-mail",
  id: "Konfirmasi alamat email Anda",
  en: "Confirm your email address",
  ur: "اپنے ای میل پتے کی تصدیق کریں",
};

export async function sendVerificationEmailViaRuntime(to: string, verificationUrl: string, locale = "en"): Promise<ArchivedEmailResult> {
  const lang = SUBJECTS[locale] ? locale : "en";
  const subject = SUBJECTS[lang];
  const direction = localeDirection(lang);
  // Design: the "welcome" email (primary band, one pill button).
  const html = automaticEmailHtml(brandEmailHtml({
    locale: lang,
    dir: direction,
    title: subject,
    intro: lang === "ar" ? "اضغط على الزر التالي لتأكيد حسابك." : lang === "ur" ? "اپنے اکاؤنٹ کی تصدیق کے لیے نیچے دیا گیا بٹن دبائیں۔" : "Use the button below to confirm your account.",
    body: [
      brandEmailButton(verificationUrl, subject),
      brandEmailNote(`<span style="word-break:break-all">${verificationUrl}</span>`),
    ].join("\n"),
  }), lang);
  return sendArchivedEmail({ to, subject, html, locale: lang, origin: "SYSTEM", purpose: "TRANSACTIONAL", templateName: "EMAIL_VERIFICATION" });
}
