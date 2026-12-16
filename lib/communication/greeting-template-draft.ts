import { createHash } from "node:crypto";
import { SUPPORTED_LOCALES, type SupportedLocale } from "../locales";
import { RECEIPT_BRANDS } from "../templates/receipt-localization";
import { whatsappUnsubscribeCopy } from "./whatsapp-template-unsubscribe";

// An unsolicited greeting is submitted as MARKETING, never disguised as a
// transactional receipt. Every language has its own body, brand and stop control.
const GREETINGS: Record<SupportedLocale, string> = {
  ar: "السلام عليكم {{user.name}}،\n\nأهلًا وسهلًا بك. يسعدنا التواصل معك والإجابة عن استفساراتك حول مشاريعنا الخيرية وخدمة القدس وأهلها.\n\nكيف يمكننا مساعدتك اليوم؟ رد على هذه الرسالة وسيتابع معك فريقنا.",
  tr: "Merhaba {{user.name}},\n\nSizinle iletişim kurmaktan ve hayır projelerimiz ile Kudüs halkına yönelik çalışmalarımız hakkındaki sorularınızı yanıtlamaktan memnuniyet duyarız.\n\nBugün size nasıl yardımcı olabiliriz? Bu mesajı yanıtlayın; ekibimiz sizinle ilgilenecektir.",
  en: "Hello {{user.name}},\n\nWe’re happy to hear from you and answer your questions about our charitable projects and our work serving Jerusalem and its people.\n\nHow can we help you today? Reply to this message and our team will assist you.",
  fr: "Bonjour {{user.name}},\n\nNous sommes heureux d’échanger avec vous et de répondre à vos questions sur nos projets solidaires et nos actions au service de Jérusalem et de ses habitants.\n\nComment pouvons-nous vous aider aujourd’hui ? Répondez à ce message et notre équipe vous accompagnera.",
  de: "Guten Tag {{user.name}},\n\nGerne beantworten wir Ihre Fragen zu unseren Hilfsprojekten und unserem Einsatz für Jerusalem und seine Bevölkerung.\n\nWie können wir Ihnen heute helfen? Antworten Sie auf diese Nachricht, und unser Team kümmert sich um Ihr Anliegen.",
  es: "Hola {{user.name}}:\n\nNos alegra poder atenderte y responder a tus preguntas sobre nuestros proyectos solidarios y nuestro trabajo al servicio de Jerusalén y sus habitantes.\n\n¿Cómo podemos ayudarte hoy? Responde a este mensaje y nuestro equipo te atenderá.",
  id: "Halo {{user.name}},\n\nKami senang dapat menjawab pertanyaan Anda tentang program amal kami serta upaya kami melayani Yerusalem dan masyarakatnya.\n\nApa yang dapat kami bantu hari ini? Balas pesan ini dan tim kami akan membantu Anda.",
  pt: "Olá {{user.name}},\n\nTemos todo o gosto em responder às suas perguntas sobre os nossos projetos solidários e o nosso trabalho ao serviço de Jerusalém e da sua população.\n\nComo podemos ajudar hoje? Responda a esta mensagem e a nossa equipa irá prestar-lhe apoio.",
  ur: "السلام علیکم {{user.name}}،\n\nآپ سے رابطہ کر کے اور ہمارے فلاحی منصوبوں اور القدس اور اس کے لوگوں کی خدمت کے بارے میں آپ کے سوالات کا جواب دے کر ہمیں خوشی ہوگی۔\n\nآج ہم آپ کی کیا مدد کر سکتے ہیں؟ اس پیغام کا جواب دیں، ہماری ٹیم آپ سے رابطہ کرے گی۔",
};

export function greetingTemplateDraft(legacy = false) {
  const translations = Object.fromEntries(SUPPORTED_LOCALES.map(locale => {
    const copy = whatsappUnsubscribeCopy(locale);
    const body = GREETINGS[locale];
    return [locale, { body: `${body}\n\n${RECEIPT_BRANDS[locale]}`, footerText: copy.footer, buttons: [{ type: "QUICK_REPLY", text: copy.button }] }];
  })) as Record<SupportedLocale, { body: string; footerText: string; buttons: { type: string; text: string }[] }>;
  // Keep the existing provider family: its other 17 languages are already approved.
  // Setup may correct these two locales only while neither has entered Meta's lifecycle.
  const hash = legacy ? createHash("sha256").update(JSON.stringify(translations)).digest("hex").slice(0, 12) : "7be4a780e508";
  return { name: `mia_greeting_${hash}`, ...translations.ar, translations };
}

export function greetingTemplateMatches(existing: { body: string; footerText?: string | null; buttons?: unknown; translations: unknown }) {
  const draft = greetingTemplateDraft();
  const translations = existing.translations && typeof existing.translations === "object" ? existing.translations as Record<string, unknown> : {};
  const rootButtons = existing.buttons as Array<{ type?: string; text?: string }> | null;
  return existing.body === draft.body && existing.footerText === draft.footerText && Array.isArray(rootButtons) && rootButtons.length === 1 && rootButtons[0].type === draft.buttons[0].type && rootButtons[0].text === draft.buttons[0].text && SUPPORTED_LOCALES.every(locale => {
    const value = translations[locale] as { body?: string; footerText?: string; buttons?: Array<{ type?: string; text?: string }> } | undefined;
    const expected = draft.translations[locale];
    return value?.body === expected.body && value.footerText === expected.footerText && value.buttons?.length === 1 && value.buttons[0].type === expected.buttons[0].type && value.buttons[0].text === expected.buttons[0].text;
  });
}
