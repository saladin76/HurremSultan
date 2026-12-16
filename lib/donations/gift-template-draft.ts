import { RECEIPT_BRANDS, receiptLocale } from "../templates/receipt-localization";
import type { SupportedLocale } from "../locales";
import { whatsappUnsubscribeCopy } from "../communication/whatsapp-template-unsubscribe";

export const GIFT_WHATSAPP_TEMPLATE = "mia_gift_donation_v1";
// Meta accepted only part of v1 as UTILITY and classifies other translations
// as MARKETING. Keep those submissions intact and use a consistently classified
// successor. The send path retains an approved exact-language v1 during review.
export const GIFT_WHATSAPP_SUCCESSOR = "mia_gift_donation_v2";

export function giftTemplateVariant(raw: unknown, locale: SupportedLocale) {
  const unsubscribe = whatsappUnsubscribeCopy(locale);
  return {
    body: giftTemplateBody(raw, locale),
    header: { type: "NONE" as const },
    headerText: "",
    footerText: unsubscribe.footer,
    buttons: [{ type: "QUICK_REPLY" as const, text: unsubscribe.button }],
  };
}

const GIFT_COPY: Record<SupportedLocale, [string, string, string, string]> = {
  ar: ["إشعار بإهداء تبرع خيري\n\nيسعدنا إبلاغك بوصول إهداء باسمك. تجد أدناه تفاصيل التبرع ورسالة المُهدي ورابط شهادة الإهداء الخاصة بك.", "رسالة المُهدي:", "لفتح شهادة الإهداء وتنزيلها، استخدم الرابط التالي:", "يمكنك الاحتفاظ بالشهادة ومشاركتها مع من تحب. إذا احتجت إلى مساعدة بشأن هذا الإهداء، تواصل معنا عبر الموقع الرسمي للمؤسسة."],
  tr: ["Adınıza yapılan bağış hediyesi hakkında\n\nAdınıza bir bağış hediyesi yapıldığını bildirmekten mutluluk duyarız. Bağış bilgileri, bağışçının mesajı ve hediye belgenizin bağlantısı aşağıdadır.", "Bağışçının mesajı:", "Hediye belgenizi görüntülemek ve indirmek için bu bağlantıyı kullanın:", "Belgenizi saklayabilir ve sevdiklerinizle paylaşabilirsiniz. Bu hediye hakkında yardıma ihtiyacınız olursa kurumumuzun resmî web sitesinden bize ulaşabilirsiniz."],
  en: ["A charitable donation gift in your name\n\nWe are pleased to let you know that a donation gift has been made in your name. The donation details, the donor’s message and your gift certificate link are below.", "The donor’s personal message:", "Use this link to view and download your gift certificate:", "You may keep the certificate and share it with your loved ones. If you need help with this gift, please contact our team through the foundation’s official website."],
  fr: ["Un don vous a été offert\n\nNous avons le plaisir de vous informer qu’un don a été effectué en votre nom. Retrouvez ci-dessous les détails du don, le message de la personne qui vous l’offre et votre certificat.", "Message de la personne qui vous offre ce don :", "Consultez et téléchargez votre certificat grâce à ce lien :", "Vous pouvez conserver ce certificat et le partager avec vos proches. Pour toute question concernant ce cadeau, contactez notre équipe sur le site officiel de la fondation."],
  de: ["Eine Spende als Geschenk in Ihrem Namen\n\nWir freuen uns, Ihnen mitzuteilen, dass eine Spende in Ihrem Namen getätigt wurde. Nachfolgend finden Sie die Spendenangaben, eine persönliche Nachricht und Ihre Geschenkurkunde.", "Persönliche Nachricht der spendenden Person:", "Über diesen Link können Sie Ihre Geschenkurkunde ansehen und herunterladen:", "Sie können die Urkunde aufbewahren und mit Ihren Angehörigen teilen. Bei Fragen zu diesem Geschenk erreichen Sie unser Team über die offizielle Website der Stiftung."],
  es: ["Un donativo como regalo a tu nombre\n\nNos alegra informarte de que se ha realizado un donativo a tu nombre. A continuación encontrarás los detalles, el mensaje de quien te lo regala y el enlace a tu certificado.", "Mensaje personal de quien te ofrece el regalo:", "Usa este enlace para consultar y descargar tu certificado:", "Puedes conservar el certificado y compartirlo con tus seres queridos. Si necesitas ayuda con este regalo, contacta con nuestro equipo a través del sitio web oficial de la fundación."],
  id: ["Hadiah donasi atas nama Anda\n\nDengan senang hati kami memberi tahu bahwa donasi telah diberikan atas nama Anda. Rincian donasi, pesan pemberi hadiah, dan tautan sertifikat Anda tersedia di bawah ini.", "Pesan pribadi dari pemberi hadiah:", "Gunakan tautan berikut untuk melihat dan mengunduh sertifikat hadiah Anda:", "Anda dapat menyimpan sertifikat dan membagikannya kepada orang terkasih. Jika memerlukan bantuan mengenai hadiah ini, hubungi tim kami melalui situs resmi yayasan."],
  pt: ["Um donativo oferecido em seu nome\n\nTemos o prazer de informar que foi feito um donativo em seu nome. Abaixo encontra os detalhes, a mensagem de quem lhe oferece este presente e o certificado.", "Mensagem pessoal de quem oferece o presente:", "Utilize esta ligação para consultar e descarregar o seu certificado:", "Pode guardar o certificado e partilhá-lo com os seus familiares e amigos. Se precisar de ajuda sobre este presente, contacte a nossa equipa através do site oficial da fundação."],
  ur: ["آپ کے نام پر ایک عطیے کا تحفہ\n\nہمیں یہ بتاتے ہوئے خوشی ہے کہ آپ کے نام پر ایک عطیہ بطور تحفہ دیا گیا ہے۔ عطیے کی تفصیلات، تحفہ دینے والے کا پیغام اور آپ کے تحفہ سرٹیفکیٹ کا لنک نیچے موجود ہے۔", "تحفہ دینے والے کا پیغام:", "اپنا تحفہ سرٹیفکیٹ دیکھنے اور ڈاؤن لوڈ کرنے کے لیے یہ لنک استعمال کریں:", "آپ سرٹیفکیٹ محفوظ رکھ سکتے ہیں اور اپنے پیاروں کے ساتھ شیئر کر سکتے ہیں۔ اس تحفے کے بارے میں مدد درکار ہو تو ادارے کی سرکاری ویب سائٹ کے ذریعے ہم سے رابطہ کریں۔"],
};

function giftTemplateFields(raw: unknown): [string, string] {
  const messages = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
  if (typeof messages.whatsappBody !== "string" || !messages.whatsappBody || typeof messages.whatsappAmount !== "string" || !messages.whatsappAmount) throw new Error("GIFT_TRANSLATION_MISSING");
  const replace = (text: string) => text.replace(/\{(recipientName|donorName|project|amount)\}/g, (_, name: string) => `{{gift.${name}}}`);
  return [replace(messages.whatsappBody), replace(messages.whatsappAmount)];
}

/** Exact previous managed draft, used only to recognize a failed, unsubmitted seed. */
export function legacyGiftTemplateBody(raw: unknown, locale = "ar"): string {
  return [...giftTemplateFields(raw), "{{gift.message}}", "{{gift.certificateUrl}}", RECEIPT_BRANDS[receiptLocale(locale)]].join("\n\n");
}

/** Same six gift fields, with fixed introductory text and labelled details in every locale. */
export function giftTemplateBody(raw: unknown, locale = "ar"): string {
  const resolved = receiptLocale(locale), copy = GIFT_COPY[resolved];
  const [body, amount] = giftTemplateFields(raw);
  return [copy[0], body, amount, `${copy[1]}\n{{gift.message}}`, `${copy[2]}\n{{gift.certificateUrl}}`, copy[3], RECEIPT_BRANDS[resolved]].join("\n\n");
}
