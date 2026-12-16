/**
 * Content of `../HurremSultan-design` (commit 12f9afe), copied for `prisma/seed-design.ts`.
 * Source: `lib/data/{projects,news,legacy}.ts` and `i18n/messages/{ar,en,tr}.json → home.slides / home.faqs`.
 * The design repo is read-only and not a dependency of this app, so its data is copied here once.
 *
 * Owner decision (Q17, 2026-12-09): everything is seeded as a draft with nothing raised.
 * Fields the app has no column for yet (where, note, type) are kept here so the
 * rounds that add them (docs/DESIGN_PORT_AUDIT.md section 3) can fill them from the seed.
 */

const IMG = {
  sudan: "/site/ph-sudan.jpg",
  yemen: "/site/ph-yemen.jpg",
  zakat: "/site/ph-zakat.jpg",
  food: "/site/ph-food.jpg",
  tents: "/site/ph-tents.jpg",
  family: "/site/ph-family.jpg",
  water: "/site/ph-water.jpg",
  women: "/site/ph-women.jpg",
  mosque: "/site/ph-mosque.jpg",
  wells: "/site/ph-wells.jpg",
} as const;

export type Localized = { ar: string; en: string; tr: string };

export const DESIGN_CATEGORIES: { key: string; name: Localized; slug: string }[] = [
  { key: "فلسطين", name: { ar: "فلسطين", en: "Palestine", tr: "Filistin" }, slug: "palestine" },
  { key: "#هي_السند", name: { ar: "#هي_السند", en: "#SheIsTheSupport", tr: "#OnunDayanağı" }, slug: "she-is-the-support-projects" },
  { key: "مساجد وآبار", name: { ar: "مساجد وآبار", en: "Mosques & wells", tr: "Cami ve kuyular" }, slug: "mosques-and-wells" },
  { key: "السودان", name: { ar: "السودان", en: "Sudan", tr: "Sudan" }, slug: "sudan" },
  { key: "الإغاثة", name: { ar: "الإغاثة", en: "Relief", tr: "Yardım" }, slug: "relief" },
  { key: "الزكاة", name: { ar: "الزكاة", en: "Zakat", tr: "Zekât" }, slug: "zakat-projects" },
  { key: "الأضاحي", name: { ar: "الأضاحي", en: "Qurbani", tr: "Kurban" }, slug: "qurbani-projects" },
  { key: "التعليم", name: { ar: "التعليم", en: "Education", tr: "Eğitim" }, slug: "education-projects" },
];

export type DesignProject = {
  slug: string;
  title: Localized;
  category: string;
  img: string;
  gallery?: string[];
  where: string;
  /** The design's made-up figure; not seeded (Q17: nothing raised). */
  raised?: number;
  goal?: number;
  amounts: number[];
  note?: string;
  weight: number;
  type?: string;
  summary: string;
  body?: string[];
  unitPrice?: number;
  unitLabel?: string;
  /** Old URLs that must land on this project (`lib/data/legacy.ts`). */
  legacySlugs?: string[];
};

export const DESIGN_PROJECTS: DesignProject[] = [
  { slug: "yemen-relief", title: { ar: "صندوق إغاثة اليمن", en: "Yemen Relief Fund", tr: "Yemen Yardım Fonu" }, category: "الإغاثة", img: IMG.yemen, where: "اليمن", amounts: [100, 275, 820], note: "تبرع مفتوح", weight: 3, type: "إغاثة",
    summary: "في ظل النزوح المستمر، ساهم في تقديم العون للأسر النازحة في اليمن: غذاء ومأوى ورعاية صحية." },
  { slug: "bridal-support", title: { ar: "مشروع دعم تجهيز العرائس", en: "Wedding Essentials Support", tr: "Çeyiz Desteği Projesi" }, category: "#هي_السند", img: IMG.family, where: "هطاي · تركيا", raised: 6451, goal: 18739, amounts: [100, 200, 400], weight: 9, type: "#هي_السند",
    summary: "تجهيز 20 عروسًا في هطاي من الأسر المتضررة من الزلزال، لتبدأ كل واحدة بيتها بكرامة." },
  { slug: "solar-well-6", title: { ar: "بئر ارتوازية بالطاقة الشمسية.. البئر السادسة", en: "Solar-powered artesian well, the 6th", tr: "Güneş enerjili artezyen kuyusu, 6. kuyu" }, category: "مساجد وآبار", img: IMG.water, gallery: [IMG.wells, IMG.water, IMG.mosque, IMG.food], where: "أفريقيا", raised: 3975, goal: 10000, amounts: [50, 100, 250, 500], weight: 8, type: "صدقة جارية",
    summary: "بئر تعمل بالطاقة الشمسية تضاف إلى آبار الوقف في أفريقيا، تسقي القرية ومن حولها، ويجري أجرها ما دام الماء يجري.",
    body: ["الماء النظيف يعني صحة للأطفال، ووقتًا للمدرسة بدل طريق طويل لجلب الماء، وأمانًا للنساء اللاتي يحملن هذا العبء كل يوم."],
    legacySlugs: ["waterwells", "water-wells", "sukuyusufonu"] },
  { slug: "zakat-palestine", title: { ar: "أدِّ زكاتك وانصر فلسطين", en: "Pay your zakat, support Palestine", tr: "Zekâtını ver, Filistin’e destek ol" }, category: "الزكاة", img: IMG.zakat, where: "فلسطين", amounts: [100, 250, 500], note: "زكاة المال", weight: 7, type: "زكاة",
    summary: "زكاتك طهرة لمالك وحياة لغيرك، تصل إلى مستحقيها في فلسطين." },
  { slug: "gaza-orphans", title: { ar: "اكفل أيتام غزة", en: "Sponsor Gaza’s orphans", tr: "Gazze’nin yetimlerine kefil ol" }, category: "فلسطين", img: IMG.family, where: "غزة", amounts: [50, 100, 200], note: "كفالة يتيم", weight: 6, type: "كفالة",
    summary: "كفالة لأيتام غزة تشمل الغذاء والتعليم والرعاية." },
  { slug: "quran-distribution", title: { ar: "توزيع المصاحف.. أنِر القلوب", en: "Quran Distribution: Light Up Hearts", tr: "Kur’an Dağıtımı: Gönülleri Aydınlat" }, category: "مساجد وآبار", img: IMG.mosque, where: "عدة دول", raised: 16492, goal: 20000, amounts: [5, 50, 100], note: "كل مصحف بـ 5$", weight: 5, type: "صدقة جارية", unitPrice: 5, unitLabel: "مصاحف",
    summary: "هدفنا ألفا مصحف، كل مصحف بـ 5$. ساهم في إيصال كتاب الله إلى من ينتظره." },
  { slug: "install-shelter-tents-gaza", title: { ar: "تركيب خيام إيواء.. غزة", en: "Shelter tents for Gaza", tr: "Gazze için barınma çadırları" }, category: "فلسطين", img: IMG.tents, where: "غزة", amounts: [100, 275, 1000], note: "تبرع مفتوح", weight: 4, type: "إيواء",
    summary: "خيام إيواء للأسر النازحة في غزة تقيهم البرد والحر.", legacySlugs: ["gaza-tents"] },
  { slug: "gaza-food", title: { ar: "مشاريع إطعام في غزة", en: "Food projects in Gaza", tr: "Gazze’de gıda projeleri" }, category: "فلسطين", img: IMG.food, where: "غزة", amounts: [50, 100, 200], note: "تبرع مفتوح", weight: 4, type: "إطعام",
    summary: "وجبات وسلال غذائية للأسر في غزة." },
  { slug: "gaza-water", title: { ar: "مشروع توفير المياه في غزة", en: "Water for Gaza", tr: "Gazze’ye su" }, category: "فلسطين", img: IMG.water, where: "غزة", amounts: [100, 200, 400], note: "تبرع مفتوح", weight: 3, type: "سقيا",
    summary: "توفير مياه الشرب النظيفة للأسر في غزة." },
  { slug: "sudan-emergency", title: { ar: "الإغاثة العاجلة في السودان", en: "Emergency relief in Sudan", tr: "Sudan’da acil yardım" }, category: "السودان", img: IMG.sudan, where: "السودان", amounts: [100, 275, 500], note: "تبرع مفتوح", weight: 5, type: "إغاثة",
    summary: "ملايين في السودان بلا غذاء ولا ماء نظيف ولا مأوى. سهمك يصل إلى بيتٍ تعيله امرأة." },
  { slug: "a-woman-a-future", title: { ar: "امرأة.. مستقبل: المأوى وسند الأسرة", en: "A Woman, A Future: shelter and family support", tr: "Bir Kadın, Bir Gelecek: barınma ve aile desteği" }, category: "#هي_السند", img: IMG.women, where: "غزة · اليمن · السودان · سوريا", amounts: [100, 275, 1000], note: "50 أسرة نازحة · 500 امرأة معيلة", weight: 10, type: "#هي_السند",
    summary: "مأوى لـ 50 أسرة نازحة تعيلها نساء، ودعم 500 امرأة معيلة لأسرتها." },
  { slug: "uyghur-widows", title: { ar: "كفالة أسر أرامل الإيغور وأيتامهن", en: "Sponsor Uyghur widows and their orphans", tr: "Uygur dul ve yetimlerine kefalet" }, category: "#هي_السند", img: IMG.family, where: "المرحلة الأولى: 10 أسر", raised: 2835, goal: 27470, amounts: [690, 1370, 2750], weight: 9, type: "#هي_السند",
    summary: "كفالة أسر أرامل الإيغور وأيتامهن، تبدأ بعشر أسر في المرحلة الأولى." },
  { slug: "eid-clothing", title: { ar: "كسوة العيد للأيتام", en: "Eid clothing for orphans", tr: "Yetimlere bayramlık" }, category: "الإغاثة", img: IMG.family, where: "عدة دول", amounts: [50, 100, 200], note: "موسمي", weight: 2, type: "موسمي",
    summary: "كسوة العيد تُدخل الفرحة على قلوب الأيتام." },
  /* The design's slug is `qurbani`, which its own /qurbani page shadows. Projects answer at the
     site root here, so page words are reserved (lib/minbar/reserved-slugs.ts). */
  { slug: "qurbani-sacrifices", title: { ar: "الأضاحي والنوافل", en: "Qurbani and voluntary sacrifices", tr: "Kurban ve nafile kurbanlar" }, category: "الأضاحي", img: IMG.food, where: "عدة دول", amounts: [150, 250, 600], note: "موسمي", weight: 2, type: "أضاحي",
    summary: "أضحيتك تصل إلى الأسر الأشد حاجة." },
  { slug: "togo-complex", title: { ar: "مجمّع مسجد ومدرسة وبئر.. توغو", en: "Mosque, school and well complex — Togo", tr: "Cami, okul ve kuyu külliyesi — Togo" }, category: "مساجد وآبار", img: IMG.wells, where: "توغو", amounts: [100, 500, 1000], note: "تبرع مفتوح", weight: 1, type: "صدقة جارية",
    summary: "مجمّع متكامل في توغو: مسجد ومدرسة وبئر ماء." },
  { slug: "education", title: { ar: "دعم التعليم", en: "Support education", tr: "Eğitime destek" }, category: "التعليم", img: IMG.mosque, where: "عدة دول", amounts: [50, 100, 200], note: "تبرع مفتوح", weight: 1, type: "تعليم",
    summary: "دعم تعليم الأطفال والطالبات في المناطق المتضررة." },
];

export type DesignPost = {
  slug: string;
  kind: "news" | "blog";
  title: string;
  tag: string;
  /** dd.mm.yyyy, as in the design. */
  date: string;
  img: string;
  big?: string;
  tone?: "blue" | "pink" | "gold" | "green";
  excerpt: string;
  minutes?: number;
  body?: string[];
  quote?: string;
  /** Related project slug (the design's `related` card). */
  relatedProject?: string;
};

export const DESIGN_POSTS: DesignPost[] = [
  { slug: "bosnia-zenica-quran-students", kind: "news", title: "في قلب البوسنة: رحلتنا لدعم طلاب القرآن في زينيتسا", tag: "البوسنة", date: "25.07.2026", img: IMG.mosque,
    excerpt: "زار فريق الوقف مدينة زينيتسا والتقى طلاب حلقات القرآن وأسرهم، وتابع احتياجات الحلقات للعام الدراسي الجديد.",
    body: ["زار فريق الوقف مدينة زينيتسا في وسط البوسنة، والتقى طلاب حلقات تحفيظ القرآن الكريم ومعلميهم وأسرهم.", "اطّلع الفريق على احتياجات الحلقات للعام الدراسي الجديد من مصاحف ووسائل تعليمية ومكافآت للطلاب المتميزين، وسيُعلن عن تفاصيل الدعم في تقرير لاحق."] },
  { slug: "qurbani-2026-report", kind: "news", title: "تقرير نجاح الأضاحي 2026", tag: "الأضاحي", date: "09.06.2026", img: IMG.food, excerpt: "حصيلة موسم الأضاحي 2026 وأين وصلت لحومها." },
  { slug: "ankara-official-visits", kind: "news", title: "زيارات مؤسسية رسمية في أنقرة", tag: "زيارات", date: "20.04.2026", img: IMG.mosque, excerpt: "لقاءات مع مؤسسات رسمية لتعزيز العمل الإنساني." },
  { slug: "hope-for-gaza", kind: "news", title: "وقف حُرّم سلطان: بارقة أمل لغزة", tag: "غزة", date: "23.10.2025", img: IMG.tents, excerpt: "ما قدّمه الوقف لأهل غزة خلال عام." },
  { slug: "qatar-visit", kind: "news", title: "زيارة إلى قطر لتعزيز الأثر الإنساني", tag: "شراكات", date: "15.10.2025", img: IMG.zakat, excerpt: "شراكات جديدة لتوسيع أثر المشاريع." },
  { slug: "qatari-delegation", kind: "news", title: "زيارة الوقف والوفد القطري إلى مدينة تركية", tag: "شراكات", date: "02.10.2025", img: IMG.wells, excerpt: "جولة ميدانية مع الوفد القطري." },
  { slug: "yemen-millions-need-support", kind: "blog", title: "اليمن: ملايين يحتاجون إلى الدعم", tag: "أزمات", date: "02.10.2026", big: "اليمن", tone: "blue", img: IMG.yemen, excerpt: "قراءة في الأزمة الإنسانية وما يمكن فعله.", minutes: 5,
    body: ["يعيش ملايين اليمنيين أزمة إنسانية ممتدة، بين نزوح ونقص في الغذاء والدواء والماء النظيف.", "يعمل الوقف عبر صندوق إغاثة اليمن على إيصال السلال الغذائية والمياه ودعم الأسر النازحة، وتبقى الحاجة أكبر من كل ما قُدّم."],
    relatedProject: "yemen-relief" },
  { slug: "rahmah-el-yunusiyah", kind: "blog", title: "رحمة اليونسية: المرأة التي غيّرت تعليم الفتيات في إندونيسيا", tag: "نساء ملهمات", date: "23.09.2026", big: "1923", tone: "pink", img: IMG.women, excerpt: "من «دينية بوتري» إلى أثرٍ ممتد في تعليم الفتيات.", minutes: 4,
    body: ["عام 1923 أسّست رحمة اليونسية مدرسة «دينية بوتري» للفتيات في سومطرة الغربية، في زمن كان تعليم الفتيات فيه استثناءً.", "صارت المدرسة نموذجًا ألهم مؤسسات تعليمية في العالم الإسلامي، وبقي أثرها ممتدًا في أجيال من المعلمات والأمهات."],
    relatedProject: "a-woman-a-future" },
  { slug: "fatima-al-fihri", kind: "blog", title: "فاطمة الفهرية: مسجدٌ بُني بالمال، وأثرٌ بُني للأجيال", tag: "نساء ملهمات", date: "04.09.2026", big: "859", tone: "gold", img: IMG.mosque, excerpt: "كيف صار جامع القرويين منارة علم بعد صاحبته بقرون.", minutes: 4,
    body: [
      "في القرن الثالث الهجري، هاجرت أسرةٌ من القيروان إلى مدينة فاس. وحين ورثت فاطمة الفهرية مال أبيها، لم تجعله زينةً تُقتنى، بل جعلته عملًا يبقى.",
      "عام 859 للميلاد بدأت ببناء جامع القرويين، وتابعت بناءه حتى اكتمل. ولم يبقَ الجامع مكانًا للصلاة وحده؛ صار مع الزمن منارةً للعلم، يقصده طلابه من بلاد بعيدة، ويُذكر بين أقدم مؤسسات التعليم التي ما زالت قائمة.",
      "@quote",
      "هذه هي فكرة الوقف كما نفهمها: أن يتحول ما تملكه اليوم إلى نفعٍ لا يتوقف بعدك. وهي الفكرة نفسها التي حملتها حُرّم سلطان حين أوقفت تكيتها في القدس، والتي نحملها اليوم في وقفنا.",
    ],
    quote: "مالٌ واحد، أنفقته امرأةٌ واحدة، فانتفعت به أجيالٌ لا تُحصى.",
    relatedProject: "a-woman-a-future" },
];

export const DESIGN_SLIDES: { tag: Localized; title: Localized; text: Localized; image: string; link: string }[] = [
  { image: IMG.sudan, link: "/sudan-emergency",
    tag: { ar: "#هي_السند · السودان", en: "#SheIsTheSupport · Sudan", tr: "#OnunDayanağı · Sudan" },
    title: { ar: "سلّة غذاء تصل إلى أمٍّ في السودان", en: "A food basket for a mother in Sudan", tr: "Sudan’da bir anneye ulaşan gıda kolisi" },
    text: { ar: "ملايين في السودان بلا غذاء ولا ماء نظيف ولا مأوى. سهمك يصل إلى بيتٍ تعيله امرأة.", en: "Millions in Sudan lack food, clean water and shelter. Your share reaches a home a woman holds together.", tr: "Sudan’da milyonlar gıdadan, temiz sudan ve barınaktan yoksun. Payınız, bir kadının ayakta tuttuğu bir eve ulaşır." } },
  { image: IMG.yemen, link: "/yemen-relief",
    tag: { ar: "اليمن", en: "Yemen", tr: "Yemen" },
    title: { ar: "كن عونًا لنازحي اليمن", en: "Stand with Yemen’s displaced", tr: "Yemenli göçmenlere destek olun" },
    text: { ar: "في ظل النزوح المستمر، ساهم في تقديم العون لهم عبر صندوق إغاثة اليمن.", en: "As displacement continues, support families through the Yemen Relief Fund.", tr: "Süren göç karşısında Yemen Yardım Fonu ile ailelere el uzatın." } },
  { image: IMG.zakat, link: "/zakat",
    tag: { ar: "الزكاة", en: "Zakat", tr: "Zekât" },
    title: { ar: "أدِّ زكاتك الآن", en: "Pay your zakat now", tr: "Zekâtınızı şimdi verin" },
    text: { ar: "زكاتك طهرة لمالك وحياة لغيرك، تصل إلى مستحقيها في فلسطين وغيرها.", en: "Zakat purifies your wealth and gives life to others, in Palestine and beyond.", tr: "Zekât malınızı arındırır, başkasına hayat olur; Filistin ve ötesine ulaşır." } },
  { image: IMG.wells, link: "/solar-well-6",
    tag: { ar: "صدقة جارية", en: "Sadaqah jariyah", tr: "Sadaka-i câriye" },
    title: { ar: "بئرٌ واحد.. يُحيي قرية", en: "One well brings a village to life", tr: "Bir kuyu, bir köyü yaşatır" },
    text: { ar: "مشروع الآبار في أفريقيا: ماءٌ نظيف وأجرٌ لا ينقطع.", en: "Wells in Africa: clean water and a reward that never ends.", tr: "Afrika’da kuyular: temiz su ve kesintisiz sevap." } },
];

/** The slide button label (design `common.donateNow`). */
export const DONATE_NOW: Localized = { ar: "تبرّع الآن", en: "Donate now", tr: "Bağış yap" };

export const DESIGN_HOME_FAQS: { q: Localized; a: Localized }[] = [
  { q: { ar: "هل أحصل على إيصال بتبرعي؟", en: "Will I get a receipt?", tr: "Bağışım için makbuz alır mıyım?" },
    a: { ar: "نعم، يصلك إيصال فوري بالبريد بعد كل تبرع، نقديًا كان أو عينيًا.", en: "Yes, an instant email receipt follows every donation, in cash or in kind.", tr: "Evet, nakdi ya da ayni her bağıştan sonra anında e-posta makbuzu gönderilir." } },
  { q: { ar: "هل يعمل الوقف خارج تركيا؟", en: "Do you work outside Türkiye?", tr: "Türkiye dışında çalışıyor musunuz?" },
    a: { ar: "نعم، في فلسطين واليمن والسودان وسوريا والبوسنة وأفريقيا.", en: "Yes — in Palestine, Yemen, Sudan, Syria, Bosnia and Africa.", tr: "Evet — Filistin, Yemen, Sudan, Suriye, Bosna ve Afrika’da." } },
  { q: { ar: "ما أنواع التبرعات التي تقبلونها؟", en: "What kinds of donations do you accept?", tr: "Hangi bağışları kabul ediyorsunuz?" },
    a: { ar: "الزكاة والصدقة والكفالة والأضاحي والأوقاف والتبرعات العينية.", en: "Zakat, sadaqah, sponsorships, qurbani, waqf and in-kind donations.", tr: "Zekât, sadaka, kefalet, kurban, vakıf ve ayni bağışlar." } },
  { q: { ar: "ما هي مبادرة نساء الإحسان؟", en: "What is Nisa al-Ihsan?", tr: "Nisa el-İhsan nedir?" },
    a: { ar: "مبادرة من وقف حُرّم سلطان تُعنى بالمرأة: الأم والأرملة واليتيمة والعروس، عبر مشاريع التمكين والإيواء والكفالة.", en: "An initiative of the foundation focused on women — mothers, widows, orphaned girls and brides — through empowerment, shelter and sponsorship.", tr: "Vakfın kadına odaklanan girişimi: anne, dul, yetim kız ve gelinler için güçlendirme, barınma ve kefalet." } },
];
