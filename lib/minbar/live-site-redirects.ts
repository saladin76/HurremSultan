import { miaPath, type MinbarRoute } from "./routes";
import { showsBankAccounts } from "./bank-accounts-locale";

/**
 * The URLs of the current live site (hurremsultanvakfi.org) → their page on this site.
 *
 * Source: the live site's sitemaps (`/sitemap-{ar,en,tr}.xml`, read 2026-12-13, 303 URLs)
 * plus the design's `lib/data/legacy.ts`. Each old URL was matched by its page title to the
 * nearest page here: the same project when the design has it, else the project category it
 * belongs to, else the section page (projects, news, blog …). Old articles that the design
 * did not carry over land on the blog or news list.
 *
 * Keys are the path after the locale, lower-case: the old site used a different slug per
 * language, but a visitor who swaps the language prefix (`/en/kurban`) must still arrive, so
 * a key matches under every locale and the visitor keeps the locale they asked for.
 *
 * Targets name a page, not a path, so they follow the routes when those change:
 *   "about"                 a page (`MinbarRoute`)
 *   "project:yemen-relief"  a project, by slug
 *   "category:relief"       the projects page filtered to a category (by its slug)
 *   "article:fatima-al-fihri" a blog or news post, by slug
 * When a target resolves to the very path that was asked for (a project that keeps its old
 * slug once projects live at `/<slug>`), nothing is redirected and the page is served.
 *
 * Remove an entry when the page it names is published again under its old URL.
 */
export const LIVE_SITE_REDIRECTS: Readonly<Record<string, string>> = {
  /* ── Pages ─────────────────────────────────────────────────────────────── */
  "mn-nhn": "about",
  aboutus: "about",
  corparete: "about",
  kurumsal: "about",
  hakkimizda: "about",
  "biz-kimiz": "about",
  "almhma-alrwya-walahdaf": "about",
  "mission-vision-and-goals": "about",
  "misyon-vizyon-hedefler": "about",
  mstndat: "about",
  documents: "about",
  dokumanlar: "about",
  atsal: "contact",
  contact: "contact",
  iletisim: "contact",
  "hsabatna-albnkya": "bankAccounts",
  "our-bank-accounts": "bankAccounts",
  "banka-hesaplarimiz": "bankAccounts",
  privacypolicy: "privacy",
  kvkk: "privacy",
  "donor-rights": "donationPolicy",
  "bagisci-haklari": "donationPolicy",
  malwmat: "donationPolicy",
  information: "donationPolicy",
  bilgilendirme: "donationPolicy",
  "asyla-mtkrra": "home",
  "sik-sorulanlar": "home",
  "hya-alsanad": "sheIsTheSupport",
  "ihsan-vaqf": "waqf",
  "ihsan-vaqf/wqf-alahsan": "waqf",
  "i-hsan-vakfi": "waqf",
  "learn-more-about-the-endowment": "waqf",
  zakat: "zakatCalculator",
  "zakat-donate": "zakatCalculator",
  "zekat-bagisi": "zakatCalculator",
  "qurbani-donation": "qurbani",
  kurban: "qurbani",
  "volunteer-with-us": "getInvolved",
  "gonullu-olun": "getInvolved",
  "ma-ymknk-falh": "getInvolved",
  "what-you-can-do": "getInvolved",
  "neler-yapabilirsiniz": "getInvolved",
  "abq-ala-alm": "getInvolved",
  "stay-informed": "getInvolved",
  "haberdar-olun": "getInvolved",
  alshrkat: "getInvolved",
  haberler: "news",
  anshttna: "news",
  "our-activities": "news",
  faaliyetlerimiz: "news",
  "tqaryr-alanshta": "news",
  "activity-reports": "news",
  "faaliyet-raporlarimiz": "news",
  "ramadan-2026": "news",
  "ramadan-2026-impact-report": "news",
  "ramazan-2026-etki-raporu": "news",
  "completed-mosques-and-wells-reports": "news",
  "completed-mosques-and-water-wells-reports": "news",
  "tamamlanan-cami-ve-su-kuyusu-raporlari": "news",

  /* ── The projects list ────────────────────────────────────────────────── */
  bagis: "projects",
  "bagis-yapin": "projects",
  "qm-baltbra": "projects",
  "make-a-donation": "projects",
  msharyana: "projects",
  "our-projects": "projects",
  projelerimiz: "projects",
  sadaka: "projects",
  charity: "projects",
  "sadaka-online-bagis": "projects",
  "hzma-alata-alrmdanya": "projects",
  ihsanbundle9: "projects",
  "one-body-bundle10": "projects",
  "ramadan-ihsan-bundle": "projects",
  "ramazan-hayir-paketi": "projects",
  ramazanihsanp: "projects",
  tekvucutramazanp10: "projects",
  "tawseat-markaz-qatar-lilataa-benin": "projects",
  "benin-al-ataa-center-expansion": "projects",
  "benin-al-ataa-merkezi-genisletme-projesi": "projects",

  /* ── Categories ───────────────────────────────────────────────────────── */
  "donate-relief": "category:relief",
  "bagis-yardim": "category:relief",
  "altrwd-alghdhayya-alrmdanya": "category:relief",
  "food-parcel-donation": "category:relief",
  "gida-kolisi": "category:relief",
  "wjbat-alaftar-alrmdanya": "category:relief",
  "ramadan-iftar-meals": "category:relief",
  "ramazan-iftar-yemegi": "category:relief",
  "mshrwa-alaghatha-walghdha": "category:relief",
  "mshrwa-alaghatha-walghdha/mshrwa-alaghatha-walghdha": "category:relief",
  "mshrwa-alaghatha-walghdha-fy-swrya": "category:relief",
  "mshrwa-alaghatha-walghdha-fy-swrya/mshrwa-alaghatha-walghdha-fy-swrya": "category:relief",
  "relief-and-food-project": "category:relief",
  "relief-and-food-project/relief-and-food-project": "category:relief",
  "insani-yardim-ve-gida-projesi": "category:relief",
  "insani-yardim-ve-gida-projesi/i-nsani-yardim-ve-gida-projesi": "category:relief",
  "syria-food-relief-project": "category:relief",
  "syria-food-relief-project/syria-food-relief-project": "category:relief",
  "suriye-gida-ve-acil-yardim-projesi": "category:relief",
  "suriye-gida-ve-acil-yardim-projesi/suriye-gida-ve-acil-yardim-projesi": "category:relief",
  "syria-home-restoration": "category:relief",
  "home-restoration-project": "category:relief",
  "home-restoration-project/home-restoration-project": "category:relief",
  "ev-restorasyon-projesi": "category:relief",
  "saad-atfala-mhtaja": "category:relief",
  "saad-atfala-mhtaja/saad-atfala-mhtaja": "category:relief",
  "help-children-in-need": "category:relief",
  "help-children-in-need/help-children-in-need": "category:relief",
  "cocuklara-destek": "category:relief",
  "cocuklara-destek/cocuklara-destek": "category:relief",
  "gaza-palestine-donate": "category:palestine",
  "bagis-filistin": "category:palestine",
  "gaza-comprehensive-package": "category:palestine",
  "gaza-comprehensive-relief-kit": "category:palestine",
  "gazze-kapsamli-yardim-paketi": "category:palestine",
  "gaza-ramadan": "category:palestine",
  "gaza-ramadan2": "category:palestine",
  "gazze-ramazan-paketi": "category:palestine",
  "gaza-the-wounds-are-deep-but-hope-endures/relief-and-food-projects": "category:palestine",
  "bagis-sudan": "category:sudan",
  "mosques-and-wells-projects": "category:mosques-and-wells",
  "mosques-wells-donate": "category:mosques-and-wells",
  "mosques-wellsprojects": "category:mosques-and-wells",
  "bagis-cami-su-kuyusu": "category:mosques-and-wells",
  "cami-ve-su-kuyusu-projeleri": "category:mosques-and-wells",
  "surface-water-well-africa": "category:mosques-and-wells",
  "afrika-su-kuyusu-acma": "category:mosques-and-wells",
  "water-well-yemen17": "category:mosques-and-wells",
  "water-well-in-yemen17": "category:mosques-and-wells",
  yemenkuyu18: "category:mosques-and-wells",
  "donate-education": "category:education-projects",
  "bagis-egitim": "category:education-projects",
  "furnishing-classrooms-aliman": "category:education-projects",
  "furnishing-quran-students-dormitory-bosnia": "category:education-projects",
  "bosna-kuran-ogrencileri-yurt-tefrisati": "category:education-projects",
  "quran-circles": "category:education-projects",
  "quran-circle-sponsorship": "category:education-projects",
  "quran-circle-sponsorship-uyg": "category:education-projects",
  "kuran-halkalari-destek": "category:education-projects",
  "kuran-egitimi-destegi-ugr": "category:education-projects",
  "school-restoration-project": "category:education-projects",
  "school-restoration-project/school-restoration-project": "category:education-projects",
  "okul-restorasyon-projesi": "category:education-projects",
  "okul-restorasyon-projesi/okul-restorasyonu-projesi": "category:education-projects",
  "mshrwa-tahyl-qdrat-altlab/mshrwa-tahyl-qdrat-altlab": "category:education-projects",
  "ttwyr-qdrat-almalmyn/ttwyr-qdrat-almalmyn": "category:education-projects",
  "mshrwa-maml-alhasb/mshrwa-maml-alhasb": "category:education-projects",
  "mshrwa-tjhyzat-almdrsa/mshrwa-tjhyzat-almdrsa": "category:education-projects",
  "student-capacity-building/student-capacity-building": "category:education-projects",
  "teacher-capacity-building/teacher-capacity-building": "category:education-projects",
  "computer-laboratory-project/computer-laboratory-project": "category:education-projects",
  "school-equipment-project/school-equipment-project": "category:education-projects",
  "ogrencilerin-yeteneklerini-gelistirme/ogrencilerin-yeteneklerini-gelistirme": "category:education-projects",
  "ogretmen-yeteneklerini-gelistirme/ogretmen-yeteneklerini-gelistirme": "category:education-projects",
  "bilgisayar-labaratuvari-projesi/bilgisayar-labaratuvari-projesi": "category:education-projects",
  "okul-gerecleri-projesi/okul-gerecleri-projesi": "category:education-projects",

  /* ── Projects ─────────────────────────────────────────────────────────── */
  "yemen-donate": "project:yemen-relief",
  "yemen-relief-fund": "project:yemen-relief",
  "yemen-insani-yardim-fonu": "project:yemen-relief",
  "wedding-essentials-support-project": "project:bridal-support",
  "ceyiz-destegi-projesi": "project:bridal-support",
  waterwells: "project:solar-well-6",
  "water-wells": "project:solar-well-6",
  sukuyusufonu: "project:solar-well-6",
  "solar-artesian-well": "project:solar-well-6",
  "artezyen-su-kuyusu": "project:solar-well-6",
  "fth-byr-ma": "project:solar-well-6",
  "open-a-water-well": "project:solar-well-6",
  "su-kuyusu-acin": "project:solar-well-6",
  "yatim-donate": "project:gaza-orphans",
  "yetim-bagis": "project:gaza-orphans",
  "quran-distribution": "project:quran-distribution",
  "kuran-i-kerim-dagitimi": "project:quran-distribution",
  "trkyb-khyam-aywa-ghza": "project:install-shelter-tents-gaza",
  "install-shelter-tents-gaza": "project:install-shelter-tents-gaza",
  "gaza-tents": "project:install-shelter-tents-gaza",
  "gazze-de-cadir-kur": "project:install-shelter-tents-gaza",
  "str-waywa-asr-ghza": "project:install-shelter-tents-gaza",
  "str-waywa-asr-ghza/str-waywa-asr-ghza": "project:install-shelter-tents-gaza",
  "relief-for-gaza-families": "project:install-shelter-tents-gaza",
  "relief-for-gaza-families/relief-for-gaza-families": "project:install-shelter-tents-gaza",
  "gazze-aileleri-i-cin-barinma-ve-destek": "project:install-shelter-tents-gaza",
  "gazze-aileleri-i-cin-barinma-ve-destek/gazze-aileleri-i-cin-barinma-ve-destek": "project:install-shelter-tents-gaza",
  "gaza-food-donate": "project:gaza-food",
  "gaza-food-relief-projects": "project:gaza-food",
  "gazze-gida-yardimi-projeleri": "project:gaza-food",
  "arafah-iftar-meals": "project:gaza-food",
  "arafah-iftar": "project:gaza-food",
  "arafah-iftar/msharya-alaghatha-walghdha": "project:gaza-food",
  "arefe-gunu-iftar": "project:gaza-food",
  "gazze-arefe-gunu-iftar/i-nsani-yardim-ve-gida-projeleri": "project:gaza-food",
  waterfargaza: "project:gaza-water",
  "gazze-icin-temiz-su-projesi": "project:gaza-water",
  "sudan-emergency-donate": "project:sudan-emergency",
  "sudan-emergency-relief-package": "project:sudan-emergency",
  "urgent-sudan-aid-package": "project:sudan-emergency",
  "urgent-sudan-aid-package/urgent-sudan-aid-package": "project:sudan-emergency",
  "acil-sudan-yardim-paketi": "project:sudan-emergency",
  "ataam-altaam-fy-alswdan": "project:sudan-emergency",
  "feed-sudans-hungry": "project:sudan-emergency",
  "feed-sudans-hungry/feed-sudans-hungry": "project:sudan-emergency",
  "sudan-icin-gida-yardimi": "project:sudan-emergency",
  "aywa-nazhy-alswdan": "project:sudan-emergency",
  "shelter-for-sudans-displaced": "project:sudan-emergency",
  "shelter-for-sudans-displaced/shelter-for-sudans-displaced": "project:sudan-emergency",
  "sudan-icin-barinma-destegi": "project:sudan-emergency",
  "a-woman-a-future": "project:a-woman-a-future",
  "bir-kadin-bir-gelecek": "project:a-woman-a-future",
  "family-sponsorship-ugr": "project:uyghur-widows",
  "kuran-halkasi-aile-destegi": "project:uyghur-widows",
  "yatim-eid": "project:eid-clothing",
  "clothing-for-orphans": "project:eid-clothing",
  "bayramlik-yetim-bagisi": "project:eid-clothing",
  "nafilah-qurbani": "project:qurbani-sacrifices",
  "nafile-kurban": "project:qurbani-sacrifices",
  sadakacariye55: "project:togo-complex",
  "sadaka-icariye55": "project:togo-complex",
  "education-support": "project:education",
  "egitime-destek": "project:education",

  /* ── Articles ─────────────────────────────────────────────────────────── */
  "blog/yemen-humanitarian-crisis-2026": "article:yemen-millions-need-support",
  "blog/yemen-insani-krizi-2026": "article:yemen-millions-need-support",
  "blog/rahmah-el-yunusiyah-diniyyah-puteri": "article:rahmah-el-yunusiyah",
  "blog/rahmah-el-yunusiyah-ilham-veren-kadinlar": "article:rahmah-el-yunusiyah",
  "blog/fatima-al-fihri-al-qarawiyyin": "article:fatima-al-fihri",
  "blog/fatima-el-fihri-ilham-veren-kadinlar": "article:fatima-al-fihri",
  "news/bosnia-zenica-quran-project-visit": "article:bosnia-zenica-quran-students",
  "news/bosnia-zenica-quran-students-project-visit": "article:bosnia-zenica-quran-students",
  "haberler/bosna-hersek-zenica-kuran-talepleri-ziyareti": "article:bosnia-zenica-quran-students",
  "news/qurbani-campaign-report-2026": "article:qurbani-2026-report",
  "news/qurbani-campaign-success-report-2026": "article:qurbani-2026-report",
  "haberler/kurban-kampanyasi-raporu-2026": "article:qurbani-2026-report",
  "news/ankara-institutional-visits": "article:ankara-official-visits",
  "haberler/ankara-kurumsal-ziyaretler": "article:ankara-official-visits",
  "news/hsvingaza": "article:hope-for-gaza",
  "news/hurrem-sultan-foundation-a-beacon-of-hope-for-gaza": "article:hope-for-gaza",
  "haberler/hurrem-sultan-vakfi-gazze-ye-uzanan-umut-isigi": "article:hope-for-gaza",
  "news/zyara-lhyya-tnzym-alaamal-alkhyrya": "article:qatar-visit",
  "news/hurrem-sultan-foundation-visits-raca-qatar-to-strengthen-humanitarian-impact": "article:qatar-visit",
  "haberler/hurrem-sultan-vakfi-ndan-katar-a-anlamli-ziyaret-i-yilik-kopruleri-gucleniyor": "article:qatar-visit",
  "news/zyara-wqf-hrm-sltan-walwfd-alqtry-mdyna-awrfa-altrkya": "article:qatari-delegation",
  "news/visit-of-the-hurrem-sultan-foundation-and-the-qatari-delegation-to-turkey-s-city": "article:qatari-delegation",
  "haberler/hurrem-sultan-vakfi-ve-katar-heyetinin-sanliurfa-ya-ziyaretleri": "article:qatari-delegation",
  /* Not carried over by the design: the list they belong to. */
  "blog/gaza-water-crisis": "blog",
  "blog/gazze-de-su-krizi": "blog",
  "blog/haseki-hurrem-sultan-endowment": "blog",
  "blog/hasekihurremsultanendowment": "blog",
  "blog/the-haseki-hurrem-sultan-endowment": "blog",
  "blog/hasekihurremsultan-vakfiyesi": "blog",
  "blog/why-womens-waqf": "blog",
  "blog/why-a-women-s-waqf-a-lasting-legacy-of-giving": "blog",
  "blog/neden-kadin-vakfi-tarihi-miras-ve-kesintisiz-i-yilik": "blog",
  "blog/hurrem-sultan-biography-legacy": "blog",
  "blog/hurrem-sultan-biography-and-legacy": "blog",
  "blog/hurrem-sultan-biyografi-ve-mirasi": "blog",
  "blog/why-do-we-sacrifice": "blog",
  "blog/why-do-we-sacrifice-on-eid-al-adha": "blog",
  "blog/kurban-bayraminda-neden-kurban-kesiyoruz": "blog",
  "blog/qurbani-prices-2026": "qurbani",
  "blog/hurrem-sultan-vakfi-nin-2026-yili-vacip-kurban-fiyatlari-aciklandi": "qurbani",
  "blog/how-to-donate-qurbani-online": "qurbani",
  "blog/online-kurban-bagisi-nasil-yapilir": "qurbani",
  "news/alzyarat-wqf-hrm-sltan-llmmlka-alarbya-alsawdya": "news",
  "news/hurrem-sultan-endowment-visits-the-kingdom-of-saudi-arabia": "news",
  "haberler/hurrem-sultan-vakfi-arabistan-ziyaretleri": "news",
  "news/brnamj-alghbqa-alrmdanya-lltaryf-bwqf-hrm-sltan-fy-qtr": "news",
  "news/the-launch-of-hurrem-sultan-endowment-in-qatar": "news",
  "haberler/hurrem-sultan-vakfi-nin-katar-daki-tanitim-programi": "news",
  "news/zyarat-wqf-hrm-sltan-ldwla-alkwyt": "news",
  "news/hurrem-sultan-endowment-kuwait-visits": "news",
  "haberler/hurrem-sultan-vakfi-kuveyt-ziyaretleri": "news",
  "haberler/ankara-temaslarimiz-kapsaminda-tbmm-ziyaretleri-gerceklestirildi": "news",
};

/** The old site's news section; any of its articles not listed above lands on the news list. */
const LIVE_NEWS_HEADS = new Set(["haberler"]);

function decode(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/** Where a target string points, for `locale`: `{ path, hash }`. */
export function resolveLiveSiteTarget(target: string, locale: string): { path: string; hash: string } {
  const [kind, value] = target.includes(":") ? (target.split(":", 2) as [string, string]) : ["page", target];
  if (kind === "project") return { path: miaPath("projectDetail", locale, value), hash: "" };
  if (kind === "article") return { path: miaPath("article", locale, value), hash: "" };
  if (kind === "category") return { path: miaPath("projects", locale), hash: value };
  // The bank-accounts page exists on the Turkish site only; go straight to contact elsewhere.
  if (value === "bankAccounts" && !showsBankAccounts(locale)) return { path: miaPath("contact", locale), hash: "" };
  return { path: miaPath(value as MinbarRoute, locale), hash: "" };
}

/**
 * The page on this site for a URL of the current live site, or `null` when the path is
 * not one of them (or already is the page it names). `pathname` is `/<locale>/<rest>`.
 */
export function redirectLiveSitePath(pathname: string): { path: string; hash: string } | null {
  const [, locale, ...segments] = pathname.replace(/\/+$/, "").split("/");
  if (!locale || segments.length === 0 || !segments[0]) return null;
  const key = segments.map(decode).join("/").toLowerCase();
  const target = LIVE_SITE_REDIRECTS[key] ?? (segments.length === 2 && LIVE_NEWS_HEADS.has(key.split("/")[0]) ? "news" : null);
  if (!target) return null;
  const resolved = resolveLiveSiteTarget(target, locale);
  if (!resolved.hash && resolved.path.toLowerCase() === pathname.replace(/\/+$/, "").toLowerCase()) return null;
  return resolved;
}
