import type { SupportedLocale } from "../locales";
import { RECEIPT_BRANDS } from "../templates/receipt-localization";

// Greeting, document handoff, closing, manual receipt label and cash method.
export const MANUAL_DOCUMENT_TEXT: Record<SupportedLocale, readonly [string, string, string, string, string]> = {
  ar: ["السلام عليكم ورحمة الله وبركاته،", "مستندكم الصادر عن المؤسسة جاهز. يمكنكم الاحتفاظ به أو تحميله عبر الرابط أدناه.", "بارك الله في عطائكم وتقبّل منكم.", "إيصال يدوي", "نقدًا"],
  tr: ["Selamünaleyküm,", "Derneğimiz tarafından düzenlenen belgeniz hazır. Aşağıdaki bağlantıdan indirebilir ve saklayabilirsiniz.", "Allah hayrınızı kabul etsin, bereketli kılsın.", "Manuel makbuz", "Nakit"],
  en: ["Peace be upon you,", "Your document issued by our association is ready. You may keep it or download it using the link below.", "May Allah accept your generosity and bless you.", "Manual receipt", "Cash"],
  fr: ["Que la paix soit sur vous,", "Votre document émis par notre association est prêt. Vous pouvez le conserver ou le télécharger via le lien ci-dessous.", "Qu’Allah accepte votre générosité et vous bénisse.", "Reçu manuel", "Espèces"],
  de: ["Friede sei mit Ihnen,", "Ihr von unserem Verein ausgestelltes Dokument ist fertig. Sie können es aufbewahren oder über den folgenden Link herunterladen.", "Möge Allah Ihre Großzügigkeit annehmen und Sie segnen.", "Manuell ausgestellte Quittung", "Bargeld"],
  es: ["La paz sea contigo,", "Tu documento emitido por nuestra asociación está listo. Puedes guardarlo o descargarlo desde el enlace siguiente.", "Que Alá acepte tu generosidad y te bendiga.", "Recibo manual", "Efectivo"],
  id: ["Assalamu’alaikum,", "Dokumen yang diterbitkan oleh lembaga kami sudah siap. Anda dapat menyimpannya atau mengunduhnya melalui tautan di bawah.", "Semoga Allah menerima kebaikan Anda dan memberkahi Anda.", "Kuitansi manual", "Tunai"],
  pt: ["Que a paz esteja consigo,", "O documento emitido pela nossa associação está pronto. Pode guardá-lo ou descarregá-lo através da ligação abaixo.", "Que Alá aceite a sua generosidade e lhe conceda bênçãos.", "Recibo manual", "Numerário"],
  ur: ["السلام علیکم ورحمۃ اللہ وبرکاتہ،", "ہمارے ادارے کی جاری کردہ آپ کی دستاویز تیار ہے۔ آپ اسے محفوظ رکھ سکتے ہیں یا نیچے دیے گئے لنک سے ڈاؤن لوڈ کر سکتے ہیں۔", "اللہ آپ کی سخاوت قبول فرمائے اور آپ کو برکت دے۔", "دستی رسید", "نقد"],
};
export const MANUAL_DOCUMENT_TEMPLATE = "mia_document_delivery_v1";
export function manualDocumentTemplate(locale: SupportedLocale): string {
  const [greeting, intro, closing] = MANUAL_DOCUMENT_TEXT[locale];
  return `📄 *{{document.title}}*\n\n${greeting} {{document.recipientName}}\n\n${intro}\n\n{{document.serial}} · {{document.date}}\n{{document.url}}\n\n${closing}\n${RECEIPT_BRANDS[locale]}`;
}
