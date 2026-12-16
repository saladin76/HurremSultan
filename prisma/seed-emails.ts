/**
 * Automatic donor emails from the approved design board («قوالب البريد التلقائي»):
 * the thank-you + receipt email, the payment-failed email and the welcome email,
 * each in all 8 site languages, wired to their events.
 *
 *   npm run db:seed:emails
 *
 * - Templates are built from email-builder blocks, so they stay editable in
 *   Dashboard → Communication → Email templates.
 * - Donor-typed values ({{user.name}}) only go in Heading/Text blocks, which the
 *   renderer escapes. Raw HTML blocks hold fixed design markup and system values.
 * - Nothing promises a report per project (checklist 121–123).
 * - Idempotent: a template with the same name is left as it is (an admin may have
 *   edited it), and an event that already has an enabled email trigger gets none.
 * - Guard: refuses a DATABASE_URL that mentions Minber.
 */
import { PrismaClient, type MessageTriggerEvent } from "@prisma/client";
import { SITE_CONFIG, siteName } from "../lib/site-config";

const LOCALES = ["ar", "en", "fr", "tr", "id", "pt", "es", "de", "ur"] as const;
type Loc = (typeof LOCALES)[number];
const RTL = new Set<Loc>(["ar", "ur"]);
const C = SITE_CONFIG.colors;

type Copy = {
  subject: string; pre: string; label: string; title: string; intro: string;
  rows?: [string, string][]; totalLabel?: string; total?: string;
  cta: [string, string]; cta2?: [string, string]; note?: string;
};
type Def = { key: string; name: string; event: MessageTriggerEvent; color: string; copy: Record<Loc, Copy> };

const acct = (l: Loc, tab?: string) => `/${l}/profile${tab ? `?tab=${tab}` : ""}`;
const retry = (l: Loc) => `/${l}/donation-failed?donationId={{donation.id}}`;

const DEFS: Def[] = [
  {
    key: "receipt", name: "تأكيد التبرع والإيصال", event: "DONATION_PAID", color: C.primary,
    copy: {
      ar: { subject: "وصل عطاؤك يا {{user.name}} · إيصال تبرعك", pre: "شكرًا لك، هذا إيصالك وتفاصيل ما تبرعت به.", label: "تقبّل الله منك", title: "شكرًا {{user.name}}، وصل عطاؤك.", intro: "هذا إيصالك. كل بندٍ فيه يذهب إلى المشروع الذي اخترته.", rows: [["المشاريع", "{{donation.campaignTitle}}"], ["التاريخ", "{{donation.displayDate}}"], ["رقم المرجع", "{{donation.id}}"]], totalLabel: "المجموع", total: "{{donation.receiptSummary}}", cta: ["إيصالاتي وتبرعاتي", acct("ar", "donations")], cta2: ["تابع مشاريعك", acct("ar", "impact")], note: "تجد إيصالك بصيغة PDF في حسابك متى احتجته." },
      en: { subject: "Your gift arrived, {{user.name}} · your receipt", pre: "Thank you. Here is your receipt and what you gave.", label: "May it be accepted", title: "Thank you {{user.name}}, your gift arrived.", intro: "This is your receipt. Every line goes to the project you chose.", rows: [["Projects", "{{donation.campaignTitle}}"], ["Date", "{{donation.displayDate}}"], ["Reference", "{{donation.id}}"]], totalLabel: "Total", total: "{{donation.receiptSummary}}", cta: ["My receipts and donations", acct("en", "donations")], cta2: ["Follow your projects", acct("en", "impact")], note: "Your PDF receipt is always available in your account." },
      fr: { subject: "Votre don est arrivé, {{user.name}} · votre reçu", pre: "Merci. Voici votre reçu et le détail de votre don.", label: "Qu’il soit accepté", title: "Merci {{user.name}}, votre don est arrivé.", intro: "Voici votre reçu. Chaque ligne va au projet que vous avez choisi.", rows: [["Projets", "{{donation.campaignTitle}}"], ["Date", "{{donation.displayDate}}"], ["Référence", "{{donation.id}}"]], totalLabel: "Total", total: "{{donation.receiptSummary}}", cta: ["Mes reçus et dons", acct("fr", "donations")], cta2: ["Suivre vos projets", acct("fr", "impact")], note: "Votre reçu PDF reste disponible dans votre compte." },
      tr: { subject: "Bağışınız ulaştı, {{user.name}} · makbuzunuz", pre: "Teşekkür ederiz. Makbuzunuz ve bağışınızın ayrıntıları burada.", label: "Allah kabul etsin", title: "Teşekkürler {{user.name}}, bağışınız ulaştı.", intro: "Makbuzunuz burada. Her kalem seçtiğiniz projeye gider.", rows: [["Projeler", "{{donation.campaignTitle}}"], ["Tarih", "{{donation.displayDate}}"], ["Referans", "{{donation.id}}"]], totalLabel: "Toplam", total: "{{donation.receiptSummary}}", cta: ["Makbuzlarım ve bağışlarım", acct("tr", "donations")], cta2: ["Projelerinizi takip edin", acct("tr", "impact")], note: "PDF makbuzunuz her zaman hesabınızda." },
      id: { subject: "Donasi Anda telah sampai, {{user.name}} · tanda terima", pre: "Terima kasih. Ini tanda terima dan rincian donasi Anda.", label: "Semoga diterima", title: "Terima kasih {{user.name}}, donasi Anda telah sampai.", intro: "Ini tanda terima Anda. Setiap baris disalurkan ke proyek pilihan Anda.", rows: [["Proyek", "{{donation.campaignTitle}}"], ["Tanggal", "{{donation.displayDate}}"], ["Referensi", "{{donation.id}}"]], totalLabel: "Total", total: "{{donation.receiptSummary}}", cta: ["Tanda terima dan donasi saya", acct("id", "donations")], cta2: ["Ikuti proyek Anda", acct("id", "impact")], note: "Tanda terima PDF selalu tersedia di akun Anda." },
      pt: { subject: "A sua doação chegou, {{user.name}} · o seu recibo", pre: "Obrigado. Aqui está o seu recibo e o detalhe da doação.", label: "Que seja aceite", title: "Obrigado {{user.name}}, a sua doação chegou.", intro: "Este é o seu recibo. Cada linha vai para o projeto que escolheu.", rows: [["Projetos", "{{donation.campaignTitle}}"], ["Data", "{{donation.displayDate}}"], ["Referência", "{{donation.id}}"]], totalLabel: "Total", total: "{{donation.receiptSummary}}", cta: ["Os meus recibos e doações", acct("pt", "donations")], cta2: ["Acompanhe os seus projetos", acct("pt", "impact")], note: "O recibo em PDF fica sempre disponível na sua conta." },
      es: { subject: "Tu donación llegó, {{user.name}} · tu recibo", pre: "Gracias. Aquí tienes tu recibo y el detalle de tu donación.", label: "Que sea aceptada", title: "Gracias {{user.name}}, tu donación llegó.", intro: "Este es tu recibo. Cada línea va al proyecto que elegiste.", rows: [["Proyectos", "{{donation.campaignTitle}}"], ["Fecha", "{{donation.displayDate}}"], ["Referencia", "{{donation.id}}"]], totalLabel: "Total", total: "{{donation.receiptSummary}}", cta: ["Mis recibos y donaciones", acct("es", "donations")], cta2: ["Sigue tus proyectos", acct("es", "impact")], note: "Tu recibo en PDF siempre está disponible en tu cuenta." },
      de: { subject: "Ihre Spende ist angekommen, {{user.name}} · Ihre Quittung", pre: "Danke. Hier sind Ihre Quittung und die Details Ihrer Spende.", label: "Möge sie angenommen werden", title: "Danke {{user.name}}, Ihre Spende ist angekommen.", intro: "Das ist Ihre Quittung. Jede Position geht an das Projekt, das Sie gewählt haben.", rows: [["Projekte", "{{donation.campaignTitle}}"], ["Datum", "{{donation.displayDate}}"], ["Referenz", "{{donation.id}}"]], totalLabel: "Summe", total: "{{donation.receiptSummary}}", cta: ["Meine Quittungen und Spenden", acct("de", "donations")], cta2: ["Ihre Projekte verfolgen", acct("de", "impact")], note: "Ihre PDF-Quittung finden Sie jederzeit in Ihrem Konto." },
      ur: { subject: "{{user.name}}، آپ کا عطیہ موصول ہو گیا · آپ کی رسید", pre: "شکریہ۔ یہ آپ کی رسید اور عطیے کی تفصیل ہے۔", label: "اللہ قبول فرمائے", title: "شکریہ {{user.name}}، آپ کا عطیہ موصول ہو گیا۔", intro: "یہ آپ کی رسید ہے۔ اس کی ہر سطر آپ کے منتخب کردہ منصوبے کو جاتی ہے۔", rows: [["منصوبے", "{{donation.campaignTitle}}"], ["تاریخ", "{{donation.displayDate}}"], ["حوالہ نمبر", "{{donation.id}}"]], totalLabel: "کل", total: "{{donation.receiptSummary}}", cta: ["میری رسیدیں اور عطیات", acct("ur", "donations")], cta2: ["اپنے منصوبے دیکھیں", acct("ur", "impact")], note: "آپ کی PDF رسید آپ کے اکاؤنٹ میں ہر وقت دستیاب ہے۔" },
    },
  },
  {
    key: "failed", name: "تعذّر الدفع", event: "DONATION_FAILED", color: C.secondary,
    copy: {
      ar: { subject: "لم يكتمل تبرعك، ولم يُخصم شيء", pre: "يمكنك المحاولة مرة أخرى أو ببطاقة أخرى.", label: "لم يكتمل الدفع", title: "لم يُخصم منك شيء", intro: "لم تكتمل عملية الدفع، وعطاؤك ما زال محفوظًا. يمكنك إتمامه في دقيقة.", rows: [["السبب", "{{donation.failureReason}}"], ["ما يمكنك فعله", "{{donation.failureFix}}"], ["المبلغ", "{{donation.receiptSummary}}"], ["رقم المرجع", "{{donation.id}}"]], cta: ["حاول مرة أخرى", retry("ar")], cta2: ["تواصل معنا", "/ar/contact-us"], note: "إن تكرر الرفض، فبعض البطاقات تحتاج تفعيل الدفع الدولي من تطبيق البنك. اذكر رقم المرجع عند التواصل معنا." },
      en: { subject: "Your donation did not go through, and nothing was charged", pre: "You can try again or use another card.", label: "Payment not completed", title: "Nothing was charged", intro: "The payment did not go through, and your gift is still saved. You can finish it in a minute.", rows: [["Reason", "{{donation.failureReason}}"], ["What you can do", "{{donation.failureFix}}"], ["Amount", "{{donation.receiptSummary}}"], ["Reference", "{{donation.id}}"]], cta: ["Try again", retry("en")], cta2: ["Contact us", "/en/contact-us"], note: "If it is refused again, some cards need international payments turned on in the bank app. Quote the reference when you contact us." },
      fr: { subject: "Votre don n’a pas abouti, et rien n’a été débité", pre: "Vous pouvez réessayer ou utiliser une autre carte.", label: "Paiement non abouti", title: "Rien n’a été débité", intro: "Le paiement n’a pas abouti et votre don reste enregistré. Vous pouvez le finaliser en une minute.", rows: [["Motif", "{{donation.failureReason}}"], ["Que faire", "{{donation.failureFix}}"], ["Montant", "{{donation.receiptSummary}}"], ["Référence", "{{donation.id}}"]], cta: ["Réessayer", retry("fr")], cta2: ["Nous contacter", "/fr/contact-us"], note: "En cas de nouveau refus, certaines cartes exigent d’activer les paiements internationaux dans l’application bancaire. Indiquez la référence si vous nous contactez." },
      tr: { subject: "Bağışınız tamamlanmadı, hiçbir ücret alınmadı", pre: "Yeniden deneyebilir veya başka bir kart kullanabilirsiniz.", label: "Ödeme tamamlanmadı", title: "Hiçbir ücret alınmadı", intro: "Ödeme tamamlanmadı, bağışınız kayıtlı duruyor. Bir dakikada tamamlayabilirsiniz.", rows: [["Neden", "{{donation.failureReason}}"], ["Ne yapabilirsiniz", "{{donation.failureFix}}"], ["Tutar", "{{donation.receiptSummary}}"], ["Referans", "{{donation.id}}"]], cta: ["Yeniden dene", retry("tr")], cta2: ["Bize ulaşın", "/tr/contact-us"], note: "Yine reddedilirse bazı kartlarda banka uygulamasından yurt dışı ödemeleri açmak gerekir. Bize ulaşırken referans numarasını belirtin." },
      id: { subject: "Donasi Anda belum berhasil, dan tidak ada yang ditagih", pre: "Anda bisa mencoba lagi atau memakai kartu lain.", label: "Pembayaran belum selesai", title: "Tidak ada yang ditagih", intro: "Pembayaran belum berhasil dan donasi Anda tetap tersimpan. Anda bisa menyelesaikannya dalam satu menit.", rows: [["Alasan", "{{donation.failureReason}}"], ["Yang bisa Anda lakukan", "{{donation.failureFix}}"], ["Jumlah", "{{donation.receiptSummary}}"], ["Referensi", "{{donation.id}}"]], cta: ["Coba lagi", retry("id")], cta2: ["Hubungi kami", "/id/contact-us"], note: "Jika ditolak lagi, beberapa kartu perlu mengaktifkan pembayaran internasional di aplikasi bank. Sebutkan nomor referensi saat menghubungi kami." },
      pt: { subject: "A sua doação não foi concluída e nada foi cobrado", pre: "Pode tentar de novo ou usar outro cartão.", label: "Pagamento não concluído", title: "Nada foi cobrado", intro: "O pagamento não foi concluído e a sua doação continua guardada. Pode terminá-la num minuto.", rows: [["Motivo", "{{donation.failureReason}}"], ["O que pode fazer", "{{donation.failureFix}}"], ["Valor", "{{donation.receiptSummary}}"], ["Referência", "{{donation.id}}"]], cta: ["Tentar de novo", retry("pt")], cta2: ["Contacte-nos", "/pt/contact-us"], note: "Se for recusado de novo, alguns cartões precisam de pagamentos internacionais ativados na app do banco. Indique a referência ao contactar-nos." },
      es: { subject: "Tu donación no se completó y no se cobró nada", pre: "Puedes intentarlo de nuevo o usar otra tarjeta.", label: "Pago no completado", title: "No se cobró nada", intro: "El pago no se completó y tu donación sigue guardada. Puedes terminarla en un minuto.", rows: [["Motivo", "{{donation.failureReason}}"], ["Qué puedes hacer", "{{donation.failureFix}}"], ["Importe", "{{donation.receiptSummary}}"], ["Referencia", "{{donation.id}}"]], cta: ["Intentar de nuevo", retry("es")], cta2: ["Contáctanos", "/es/contact-us"], note: "Si se rechaza otra vez, algunas tarjetas necesitan activar los pagos internacionales en la app del banco. Indica la referencia al contactarnos." },
      de: { subject: "Ihre Spende wurde nicht abgeschlossen, es wurde nichts abgebucht", pre: "Sie können es erneut oder mit einer anderen Karte versuchen.", label: "Zahlung nicht abgeschlossen", title: "Es wurde nichts abgebucht", intro: "Die Zahlung wurde nicht abgeschlossen, Ihre Spende bleibt gespeichert. Sie können sie in einer Minute abschließen.", rows: [["Grund", "{{donation.failureReason}}"], ["Was Sie tun können", "{{donation.failureFix}}"], ["Betrag", "{{donation.receiptSummary}}"], ["Referenz", "{{donation.id}}"]], cta: ["Erneut versuchen", retry("de")], cta2: ["Kontakt", "/de/contact-us"], note: "Wird sie erneut abgelehnt, müssen bei manchen Karten Auslandszahlungen in der Banking-App freigeschaltet werden. Nennen Sie uns die Referenz, wenn Sie uns kontaktieren." },
      ur: { subject: "آپ کا عطیہ مکمل نہیں ہوا، اور کوئی رقم وصول نہیں کی گئی", pre: "آپ دوبارہ کوشش کر سکتے ہیں یا دوسرا کارڈ استعمال کر سکتے ہیں۔", label: "ادائیگی مکمل نہیں ہوئی", title: "کوئی رقم وصول نہیں کی گئی", intro: "ادائیگی مکمل نہیں ہو سکی، اور آپ کا عطیہ اب بھی محفوظ ہے۔ آپ اسے ایک منٹ میں مکمل کر سکتے ہیں۔", rows: [["وجہ", "{{donation.failureReason}}"], ["آپ کیا کر سکتے ہیں", "{{donation.failureFix}}"], ["رقم", "{{donation.receiptSummary}}"], ["حوالہ نمبر", "{{donation.id}}"]], cta: ["دوبارہ کوشش کریں", retry("ur")], cta2: ["ہم سے رابطہ کریں", "/ur/contact-us"], note: "اگر پھر انکار ہو تو بعض کارڈز کے لیے بینک کی ایپ میں بین الاقوامی ادائیگی فعال کرنا ضروری ہوتا ہے۔ رابطہ کرتے وقت حوالہ نمبر بتائیں۔" },
    },
  },
  {
    key: "welcome", name: "مرحبًا بك", event: "USER_REGISTERED", color: C.primary,
    copy: {
      ar: { subject: "مرحبًا بك في {{site}}", pre: "إيصالاتك وأوقافك وزكاتك في مكان واحد.", label: "أهلًا بك", title: "مرحبًا {{user.name}}", intro: "من حسابك تجد إيصالاتك كلها، وشهادات أوقافك، وحاسبة زكاتك، وتذكيرك الشهري.", rows: [["إيصالاتي", "كلها في مكان واحد"], ["زكاتي", "حاسبة وتذكير"], ["أوقافي", "شهاداتك وأسهمك"]], cta: ["ادخل حسابي", acct("ar")] },
      en: { subject: "Welcome to {{site}}", pre: "Your receipts, waqfs and zakat in one place.", label: "Welcome", title: "Welcome {{user.name}}", intro: "Your account holds all your receipts, your waqf certificates, your zakat calculator and your monthly reminder.", rows: [["My receipts", "All in one place"], ["My zakat", "Calculator and reminder"], ["My waqfs", "Your certificates and shares"]], cta: ["Open my account", acct("en")] },
      fr: { subject: "Bienvenue à {{site}}", pre: "Vos reçus, waqfs et zakat au même endroit.", label: "Bienvenue", title: "Bienvenue {{user.name}}", intro: "Votre compte réunit tous vos reçus, vos certificats de waqf, votre calculateur de zakat et votre rappel mensuel.", rows: [["Mes reçus", "Tous au même endroit"], ["Ma zakat", "Calculateur et rappel"], ["Mes waqfs", "Vos certificats et parts"]], cta: ["Ouvrir mon compte", acct("fr")] },
      tr: { subject: "{{site}}’na hoş geldiniz", pre: "Makbuzlarınız, vakıflarınız ve zekâtınız tek yerde.", label: "Hoş geldiniz", title: "Hoş geldiniz {{user.name}}", intro: "Hesabınızda tüm makbuzlarınız, vakıf belgeleriniz, zekât hesaplayıcınız ve aylık hatırlatmanız var.", rows: [["Makbuzlarım", "Hepsi tek yerde"], ["Zekâtım", "Hesaplayıcı ve hatırlatma"], ["Vakıflarım", "Belgeleriniz ve hisseleriniz"]], cta: ["Hesabımı aç", acct("tr")] },
      id: { subject: "Selamat datang di {{site}}", pre: "Tanda terima, wakaf, dan zakat Anda di satu tempat.", label: "Selamat datang", title: "Selamat datang {{user.name}}", intro: "Akun Anda memuat semua tanda terima, sertifikat wakaf, kalkulator zakat, dan pengingat bulanan Anda.", rows: [["Tanda terima saya", "Semua di satu tempat"], ["Zakat saya", "Kalkulator dan pengingat"], ["Wakaf saya", "Sertifikat dan saham Anda"]], cta: ["Buka akun saya", acct("id")] },
      pt: { subject: "Bem-vindo a {{site}}", pre: "Os seus recibos, waqfs e zakat num só lugar.", label: "Bem-vindo", title: "Bem-vindo {{user.name}}", intro: "Na sua conta encontra todos os recibos, os certificados de waqf, a calculadora de zakat e o lembrete mensal.", rows: [["Os meus recibos", "Todos num só lugar"], ["O meu zakat", "Calculadora e lembrete"], ["Os meus waqfs", "Certificados e quotas"]], cta: ["Abrir a minha conta", acct("pt")] },
      es: { subject: "Bienvenido a {{site}}", pre: "Tus recibos, waqfs y zakat en un solo lugar.", label: "Bienvenido", title: "Bienvenido {{user.name}}", intro: "En tu cuenta tienes todos tus recibos, tus certificados de waqf, tu calculadora de zakat y tu recordatorio mensual.", rows: [["Mis recibos", "Todos en un lugar"], ["Mi zakat", "Calculadora y recordatorio"], ["Mis waqfs", "Certificados y participaciones"]], cta: ["Abrir mi cuenta", acct("es")] },
      de: { subject: "Willkommen bei {{site}}", pre: "Ihre Quittungen, Waqfs und Zakat an einem Ort.", label: "Willkommen", title: "Willkommen {{user.name}}", intro: "In Ihrem Konto finden Sie alle Quittungen, Ihre Waqf-Urkunden, Ihren Zakat-Rechner und Ihre monatliche Erinnerung.", rows: [["Meine Quittungen", "Alle an einem Ort"], ["Meine Zakat", "Rechner und Erinnerung"], ["Meine Waqfs", "Urkunden und Anteile"]], cta: ["Mein Konto öffnen", acct("de")] },
      ur: { subject: "{{site}} میں خوش آمدید", pre: "آپ کی رسیدیں، وقف اور زکوٰۃ ایک ہی جگہ۔", label: "خوش آمدید", title: "خوش آمدید {{user.name}}", intro: "آپ کے اکاؤنٹ میں آپ کی تمام رسیدیں، وقف کے سرٹیفکیٹ، زکوٰۃ کیلکولیٹر اور ماہانہ یاد دہانی موجود ہے۔", rows: [["میری رسیدیں", "سب ایک جگہ"], ["میری زکوٰۃ", "کیلکولیٹر اور یاد دہانی"], ["میرے وقف", "آپ کے سرٹیفکیٹ اور حصے"]], cta: ["میرا اکاؤنٹ کھولیں", acct("ur")] },
    },
  },
];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const tint = (color: string) => (color === C.secondary ? C.secondarySoft : C.primarySoft);

/** Builds the email-builder document for one language. */
export function emailDocument(def: Def, l: Loc) {
  const c = def.copy[l];
  const dir = RTL.has(l) ? "rtl" : "ltr";
  const align = dir === "rtl" ? "right" : "left";
  const end = dir === "rtl" ? "left" : "right";
  const site = siteName(l);
  const fill = (s: string) => s.replace(/\{\{site\}\}/g, site);
  const pad = { top: 0, bottom: 0, left: 0, right: 0 };
  const blocks: Record<string, unknown> = {};
  const ids: string[] = [];
  const add = (id: string, block: unknown) => { blocks[id] = block; ids.push(id); };

  add("head", { type: "Html", data: { style: { padding: pad }, props: { contents:
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}"><tr><td style="padding:22px 28px"><img src="${SITE_CONFIG.logo.email}" alt="${esc(site)}" height="46" style="height:46px;width:auto;border:0"></td><td align="${end}" style="padding:22px 28px;font-size:12px;color:${C.muted}">${esc(c.label)}</td></tr></table>` } } });
  add("kicker", { type: "Html", data: { style: { padding: pad }, props: { contents:
    `<div dir="${dir}" style="background:${tint(def.color)};border-top:4px solid ${def.color};padding:30px 28px 0;color:${def.color};font-weight:700;font-size:14px;text-align:${align}">${esc(c.label)}</div>` } } });
  add("title", { type: "Heading", data: { props: { text: fill(c.title), level: "h1" }, style: { backgroundColor: tint(def.color), color: C.ink, textAlign: align, padding: { top: 8, bottom: 0, left: 28, right: 28 } } } });
  add("intro", { type: "Text", data: { props: { text: fill(c.intro) }, style: { backgroundColor: tint(def.color), color: C.inkBody, fontSize: 15, textAlign: align, padding: { top: 12, bottom: 30, left: 28, right: 28 } } } });
  if (c.rows?.length) {
    const row = ([k, v]: [string, string]) => `<tr><td style="padding:11px 0;border-bottom:1px solid ${C.sand};font-size:14px;color:${C.inkBody};vertical-align:top">${esc(k)}</td><td align="${end}" style="padding:11px 0;border-bottom:1px solid ${C.sand};font-size:14px;font-weight:700;color:${C.ink}">${v.startsWith("{{") ? v : esc(v)}</td></tr>`;
    const total = c.total ? `<tr><td style="padding-top:14px;font-size:15px">${esc(c.totalLabel ?? "")}</td><td align="${end}" style="padding-top:14px;font-size:22px;font-weight:800;color:${C.primary}">${c.total}</td></tr>` : "";
    add("rows", { type: "Html", data: { style: { padding: { top: 16, bottom: 16, left: 28, right: 28 } }, props: { contents: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}">${c.rows.map(row).join("")}${total}</table>` } } });
  }
  const button = (id: string, [text, url]: [string, string], primary: boolean) => add(id, { type: "Button", data: {
    props: { text, url, fullWidth: true, size: "large", buttonStyle: "pill", buttonTextColor: primary ? "#FFFFFF" : C.ink, buttonBackgroundColor: primary ? def.color : "#FFFFFF" },
    style: { padding: { top: 0, bottom: 10, left: 28, right: 28 }, textAlign: "center" } } });
  button("cta", c.cta, true);
  if (c.cta2) button("cta2", c.cta2, false);
  if (c.note) add("note", { type: "Text", data: { props: { text: c.note }, style: { color: C.muted, fontSize: 12, textAlign: align, padding: { top: 6, bottom: 20, left: 28, right: 28 } } } });
  const contact = SITE_CONFIG.contact;
  add("foot", { type: "Html", data: { style: { padding: pad }, props: { contents:
    `<div dir="${dir}" style="background:${C.navy};color:${C.navySoft};padding:20px 28px;font-size:12px;line-height:1.8;text-align:${align}">${esc(site)}<br>${esc(contact.address)}<br><span dir="ltr">${esc(contact.phone)}</span> · <a href="mailto:${esc(contact.email)}" style="color:${C.navySoft}">${esc(contact.email)}</a> · <a href="/${l}/profile?tab=settings" style="color:${C.navySoft}">${esc(MANAGE[l])}</a></div>` } } });

  return { root: { type: "EmailLayout", data: { backdropColor: C.sand, canvasColor: "#FFFFFF", textColor: C.ink, fontFamily: "MODERN_SANS", childrenIds: ids } }, ...blocks };
}

const MANAGE: Record<Loc, string> = { ar: "إدارة رسائلي", en: "Manage my emails", fr: "Gérer mes e-mails", tr: "E-postalarımı yönet", id: "Kelola email saya", pt: "Gerir os meus e-mails", es: "Gestionar mis correos", de: "Meine E-Mails verwalten", ur: "میری ای میلز کا انتظام" };

export const EMAIL_SEED_DEFS = DEFS;
export const EMAIL_SEED_LOCALES = LOCALES;
export function emailSubject(def: Def, l: Loc) { return def.copy[l].subject.replace(/\{\{site\}\}/g, siteName(l)); }

async function main() {
  const url = process.env.DATABASE_URL ?? "";
  if (!url) throw new Error("DATABASE_URL is not set.");
  if (/minber/i.test(url)) throw new Error("DATABASE_URL points at a Minber database. Use this project's own database.");
  const prisma = new PrismaClient();
  try {
    for (const def of DEFS) {
      let tpl = await prisma.emailTemplate.findFirst({ where: { name: def.name } });
      if (tpl) console.log(`= template "${def.name}" already exists, left as it is`);
      else {
        const translations = Object.fromEntries(LOCALES.filter((l) => l !== "ar").map((l) => [l, { subject: emailSubject(def, l), document: emailDocument(def, l) }]));
        tpl = await prisma.emailTemplate.create({ data: {
          name: def.name, subject: emailSubject(def, "ar"), document: emailDocument(def, "ar") as object, translations: translations as object,
          kind: "SYSTEM", status: "READY", purpose: "TRANSACTIONAL", preheader: def.copy.ar.pre,
        } });
        console.log(`+ template "${def.name}" (${LOCALES.length} languages)`);
      }
      const existing = await prisma.messageTrigger.findFirst({ where: { event: def.event, channel: "EMAIL", enabled: true } });
      if (existing) console.log(`= ${def.event} already has an email trigger`);
      else { await prisma.messageTrigger.create({ data: { event: def.event, channel: "EMAIL", templateId: tpl.id, enabled: true } }); console.log(`+ trigger ${def.event} → "${def.name}"`); }
    }
  } finally { await prisma.$disconnect(); }
}

if (process.argv[1] && /seed-emails\.ts$/.test(process.argv[1].replace(/\\/g, "/"))) {
  main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
}
