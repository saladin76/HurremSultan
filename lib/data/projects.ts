import { IMG } from "./images";

export type Category = "فلسطين" | "#هي_السند" | "مساجد وآبار" | "السودان" | "الإغاثة" | "الزكاة" | "الأضاحي" | "التعليم";

export type Project = {
  slug: string;
  title: string;
  category: Category;
  img: string;
  gallery?: string[];
  where: string;
  raised?: number;
  goal?: number;
  amounts: number[];
  note?: string;
  /** relative popularity, used by "most supported" sort */
  weight: number;
  type?: string;
  summary: string;
  body?: string[];
  /** e.g. "بـ {v}$ توفّر {n} مصاحف" */
  unitPrice?: number;
  unitLabel?: string;
  donors?: number;
};

export const CATEGORIES: ("الكل" | Category)[] = ["الكل", "فلسطين", "#هي_السند", "مساجد وآبار", "السودان", "الإغاثة", "الزكاة", "الأضاحي", "التعليم"];

export const PROJECTS: Project[] = [
  { slug: "yemen-relief", title: "صندوق إغاثة اليمن", category: "الإغاثة", img: IMG.yemen, where: "اليمن", amounts: [100, 275, 820], note: "تبرع مفتوح", weight: 3, type: "إغاثة",
    summary: "في ظل النزوح المستمر، ساهم في تقديم العون للأسر النازحة في اليمن: غذاء ومأوى ورعاية صحية." },
  { slug: "bridal-support", title: "مشروع دعم تجهيز العرائس", category: "#هي_السند", img: IMG.family, where: "هطاي · تركيا", raised: 6451, goal: 18739, amounts: [100, 200, 400], weight: 9, type: "#هي_السند",
    summary: "تجهيز 20 عروسًا في هطاي من الأسر المتضررة من الزلزال، لتبدأ كل واحدة بيتها بكرامة." },
  { slug: "solar-well-6", title: "بئر ارتوازية بالطاقة الشمسية.. البئر السادسة", category: "مساجد وآبار", img: IMG.water, gallery: [IMG.wells, IMG.water, IMG.mosque, IMG.food], where: "أفريقيا", raised: 3975, goal: 10000, amounts: [50, 100, 250, 500], weight: 8, type: "صدقة جارية",
    summary: "بئر تعمل بالطاقة الشمسية تضاف إلى آبار الوقف في أفريقيا، تسقي القرية ومن حولها، ويجري أجرها ما دام الماء يجري.",
    body: ["الماء النظيف يعني صحة للأطفال، ووقتًا للمدرسة بدل طريق طويل لجلب الماء، وأمانًا للنساء اللاتي يحملن هذا العبء كل يوم."] },
  { slug: "zakat-palestine", title: "أدِّ زكاتك وانصر فلسطين", category: "الزكاة", img: IMG.zakat, where: "فلسطين", amounts: [100, 250, 500], note: "زكاة المال", weight: 7, type: "زكاة",
    summary: "زكاتك طهرة لمالك وحياة لغيرك، تصل إلى مستحقيها في فلسطين." },
  { slug: "gaza-orphans", title: "اكفل أيتام غزة", category: "فلسطين", img: IMG.family, where: "غزة", amounts: [50, 100, 200], note: "كفالة يتيم", weight: 6, type: "كفالة",
    summary: "كفالة لأيتام غزة تشمل الغذاء والتعليم والرعاية." },
  { slug: "quran-distribution", title: "توزيع المصاحف.. أنِر القلوب", category: "مساجد وآبار", img: IMG.mosque, where: "عدة دول", raised: 16492, goal: 20000, amounts: [5, 50, 100], note: "كل مصحف بـ 5$", weight: 5, type: "صدقة جارية", unitPrice: 5, unitLabel: "مصاحف",
    summary: "هدفنا ألفا مصحف، كل مصحف بـ 5$. ساهم في إيصال كتاب الله إلى من ينتظره." },
  { slug: "install-shelter-tents-gaza", title: "تركيب خيام إيواء.. غزة", category: "فلسطين", img: IMG.tents, where: "غزة", amounts: [100, 275, 1000], note: "تبرع مفتوح", weight: 4, type: "إيواء",
    summary: "خيام إيواء للأسر النازحة في غزة تقيهم البرد والحر." },
  { slug: "gaza-food", title: "مشاريع إطعام في غزة", category: "فلسطين", img: IMG.food, where: "غزة", amounts: [50, 100, 200], note: "تبرع مفتوح", weight: 4, type: "إطعام",
    summary: "وجبات وسلال غذائية للأسر في غزة." },
  { slug: "gaza-water", title: "مشروع توفير المياه في غزة", category: "فلسطين", img: IMG.water, where: "غزة", amounts: [100, 200, 400], note: "تبرع مفتوح", weight: 3, type: "سقيا",
    summary: "توفير مياه الشرب النظيفة للأسر في غزة." },
  { slug: "sudan-emergency", title: "الإغاثة العاجلة في السودان", category: "السودان", img: IMG.sudan, where: "السودان", amounts: [100, 275, 500], note: "تبرع مفتوح", weight: 5, type: "إغاثة",
    summary: "ملايين في السودان بلا غذاء ولا ماء نظيف ولا مأوى. سهمك يصل إلى بيتٍ تعيله امرأة." },
  { slug: "a-woman-a-future", title: "امرأة.. مستقبل: المأوى وسند الأسرة", category: "#هي_السند", img: IMG.women, where: "غزة · اليمن · السودان · سوريا", amounts: [100, 275, 1000], note: "50 أسرة نازحة · 500 امرأة معيلة", weight: 10, type: "#هي_السند",
    summary: "مأوى لـ 50 أسرة نازحة تعيلها نساء، ودعم 500 امرأة معيلة لأسرتها." },
  { slug: "uyghur-widows", title: "كفالة أسر أرامل الإيغور وأيتامهن", category: "#هي_السند", img: IMG.family, where: "المرحلة الأولى: 10 أسر", raised: 2835, goal: 27470, amounts: [690, 1370, 2750], weight: 9, type: "#هي_السند",
    summary: "كفالة أسر أرامل الإيغور وأيتامهن، تبدأ بعشر أسر في المرحلة الأولى." },
  { slug: "eid-clothing", title: "كسوة العيد للأيتام", category: "الإغاثة", img: IMG.family, where: "عدة دول", amounts: [50, 100, 200], note: "موسمي", weight: 2, type: "موسمي",
    summary: "كسوة العيد تُدخل الفرحة على قلوب الأيتام." },
  { slug: "qurbani", title: "الأضاحي والنوافل", category: "الأضاحي", img: IMG.food, where: "عدة دول", amounts: [150, 250, 600], note: "موسمي", weight: 2, type: "أضاحي",
    summary: "أضحيتك تصل إلى الأسر الأشد حاجة." },
  { slug: "togo-complex", title: "مجمّع مسجد ومدرسة وبئر.. توغو", category: "مساجد وآبار", img: IMG.wells, where: "توغو", amounts: [100, 500, 1000], note: "تبرع مفتوح", weight: 1, type: "صدقة جارية",
    summary: "مجمّع متكامل في توغو: مسجد ومدرسة وبئر ماء." },
  { slug: "education", title: "دعم التعليم", category: "التعليم", img: IMG.mosque, where: "عدة دول", amounts: [50, 100, 200], note: "تبرع مفتوح", weight: 1, type: "تعليم",
    summary: "دعم تعليم الأطفال والطالبات في المناطق المتضررة." },
];

export const pctOf = (p: Project) => (p.goal ? Math.round(((p.raised ?? 0) / p.goal) * 100) : 0);
export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

/** Titles for the EN/TR home page and cards. Arabic stays the source of truth. */
export const PROJECT_TITLES: Record<string, { en: string; tr: string }> = {
  "yemen-relief": { en: "Yemen Relief Fund", tr: "Yemen Yardım Fonu" },
  "bridal-support": { en: "Wedding Essentials Support", tr: "Çeyiz Desteği Projesi" },
  "solar-well-6": { en: "Solar-powered artesian well, the 6th", tr: "Güneş enerjili artezyen kuyusu, 6. kuyu" },
  "zakat-palestine": { en: "Pay your zakat, support Palestine", tr: "Zekâtını ver, Filistin’e destek ol" },
  "gaza-orphans": { en: "Sponsor Gaza’s orphans", tr: "Gazze’nin yetimlerine kefil ol" },
  "quran-distribution": { en: "Quran Distribution: Light Up Hearts", tr: "Kur’an Dağıtımı: Gönülleri Aydınlat" },
  "install-shelter-tents-gaza": { en: "Shelter tents for Gaza", tr: "Gazze için barınma çadırları" },
  "gaza-food": { en: "Food projects in Gaza", tr: "Gazze’de gıda projeleri" },
  "gaza-water": { en: "Water for Gaza", tr: "Gazze’ye su" },
  "sudan-emergency": { en: "Emergency relief in Sudan", tr: "Sudan’da acil yardım" },
  "a-woman-a-future": { en: "A Woman, A Future: shelter and family support", tr: "Bir Kadın, Bir Gelecek: barınma ve aile desteği" },
  "uyghur-widows": { en: "Sponsor Uyghur widows and their orphans", tr: "Uygur dul ve yetimlerine kefalet" },
  "eid-clothing": { en: "Eid clothing for orphans", tr: "Yetimlere bayramlık" },
  qurbani: { en: "Qurbani and voluntary sacrifices", tr: "Kurban ve nafile kurbanlar" },
  "togo-complex": { en: "Mosque, school and well complex — Togo", tr: "Cami, okul ve kuyu külliyesi — Togo" },
  education: { en: "Support education", tr: "Eğitime destek" },
};

export const CATEGORY_LABELS: Record<string, { en: string; tr: string }> = {
  "فلسطين": { en: "Palestine", tr: "Filistin" }, "#هي_السند": { en: "#SheIsTheSupport", tr: "#OnunDayanağı" }, "مساجد وآبار": { en: "Mosques & wells", tr: "Cami ve kuyular" },
  "السودان": { en: "Sudan", tr: "Sudan" }, "الإغاثة": { en: "Relief", tr: "Yardım" }, "الزكاة": { en: "Zakat", tr: "Zekât" }, "الأضاحي": { en: "Qurbani", tr: "Kurban" }, "التعليم": { en: "Education", tr: "Eğitim" },
};

export function projectTitle(p: Project, locale: string) {
  return locale === "ar" ? p.title : PROJECT_TITLES[p.slug]?.[locale as "en" | "tr"] ?? p.title;
}
export function categoryLabel(c: string, locale: string) {
  return locale === "ar" ? c : CATEGORY_LABELS[c]?.[locale as "en" | "tr"] ?? c;
}
