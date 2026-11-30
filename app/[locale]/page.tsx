import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Hero } from "@/components/home/hero";
import { QuickDonate } from "@/components/home/quick-donate";
import { FeaturedDonate } from "@/components/home/featured";
import { ZakatMini } from "@/components/home/zakat-mini";
import { ProjectCard } from "@/components/site/project-card";
import { SectionTitle } from "@/components/site/section-title";
import { Faq } from "@/components/ui/accordion";
import { IMG, NISA } from "@/lib/data/images";
import { getProject } from "@/lib/data/projects";
import { NEWS } from "@/lib/data/news";
import { IMPACT_NUMBERS } from "@/lib/data/site";

const CAMPAIGNS = ["solar-well-6", "bridal-support", "yemen-relief", "gaza-orphans", "install-shelter-tents-gaza", "zakat-palestine"];
const DOORS = [
  { href: "/zakat", cls: "bg-green-mint", title: "text-green" },
  { href: "/waqf", cls: "bg-gold-cream", title: "text-gold-ink" },
  { href: "/she-is-the-support", cls: "bg-pink-blush", title: "text-pink" },
];

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const c = await getTranslations("common");
  const quran = getProject("quran-distribution")!;
  const doors = t.raw("doors") as { title: string; text: string }[];
  const faqs = t.raw("faqs") as { q: string; a: string }[];
  const field = [NEWS[1], NEWS[3], NEWS[4]];

  return (
    <>
      <section className="container mt-5 md:mt-7">
        <Hero />
        <div className="relative mx-auto -mt-6 hidden max-w-[1040px] flex-wrap justify-around gap-3 rounded-full bg-white px-8 py-4 text-[15px] font-medium shadow-[0_8px_30px_rgba(23,62,72,.08)] md:flex">
          {(t.raw("trust") as string[]).map((x) => <span key={x}>✓ {x}</span>)}
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-2 text-[13px] md:hidden">
          {(t.raw("trust") as string[]).slice(0, 3).map((x) => <span key={x} className="rounded-full bg-white px-3 py-1.5">✓ {x}</span>)}
        </div>
        <QuickDonate />
      </section>

      <section className="container mt-14 md:mt-[72px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_2px_20px_rgba(23,62,72,.06)] md:grid-cols-2">
          <FeaturedDonate raised={quran.raised!} goal={quran.goal!} />
          <div className="relative order-first min-h-[240px] md:order-none md:min-h-[460px]">
            <Image src={IMG.mosque} alt="" fill sizes="(max-width:768px) 100vw, 620px" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle title={t("campaigns")} />
          <Link href="/projects" className="font-bold text-green">{c("allProjects")} ←</Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CAMPAIGNS.map((s) => <ProjectCard key={s} p={getProject(s)!} />)}
        </div>
      </section>

      <section className="section container grid grid-cols-1 gap-4 md:grid-cols-3">
        {doors.map((d, i) => (
          <Link key={d.title} href={DOORS[i].href} className={`flex flex-col gap-1.5 rounded-[26px] p-7 ${DOORS[i].cls}`}>
            <b className={`font-display text-[34px] ${DOORS[i].title}`}>{d.title}</b>
            <span className="text-ink-body">{d.text} ←</span>
          </Link>
        ))}
      </section>

      <section className="relative mt-14 overflow-hidden bg-pink-blush md:mt-[104px]">
        <svg aria-hidden viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-40 w-full">
          <path d="M0 150 C 360 40, 720 220, 1440 60" fill="none" stroke="#C764A6" strokeOpacity=".35" strokeWidth="3" />
          <path d="M0 180 C 420 90, 860 230, 1440 110" fill="none" stroke="#009879" strokeOpacity=".3" strokeWidth="3" />
        </svg>
        <div className="container relative grid grid-cols-1 items-center gap-10 py-14 md:grid-cols-2 md:gap-14 md:py-20">
          <div className="flex flex-col gap-4">
            <Image src={NISA} alt="نساء الإحسان" width={110} height={110} className="h-[90px] w-auto self-start md:h-[110px]" />
            <h2 className="text-[clamp(44px,5.4vw,64px)] font-bold leading-none text-pink">{(await getTranslations("nav"))("hisanad")}</h2>
            <p className="text-[19px] leading-[1.8]">{t("hisanadText")}</p>
            <div className="flex flex-wrap gap-2.5">
              {(t.raw("hisanadChips") as string[]).map((x) => <span key={x} className="rounded-full bg-white px-4 py-2 text-[15px]">{x}</span>)}
            </div>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <Link href="/she-is-the-support#give" className="rounded-full bg-pink px-7 py-3.5 font-bold text-white">{t("hisanadCta")}</Link>
              <Link href="/she-is-the-support" className="rounded-full border border-pink px-6 py-3.5 text-pink-deep">{t("hisanadMore")}</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Image src={IMG.women} alt="" width={600} height={600} className="row-span-2 h-[300px] w-full self-center rounded-3xl object-cover" />
            <Image src={IMG.family} alt="" width={600} height={400} className="h-[200px] w-full rounded-3xl object-cover" />
            <Image src={IMG.sudan} alt="" width={600} height={400} className="h-[200px] w-full rounded-3xl object-cover object-[70%_50%]" />
          </div>
        </div>
      </section>

      <section className="container mt-14 md:mt-[104px]">
        <div className="relative overflow-hidden rounded-[28px] bg-green">
          <Image src={IMG.yemen} alt="" fill sizes="1240px" className="object-cover opacity-20" />
          <div className="relative grid grid-cols-2 gap-6 p-7 text-white md:grid-cols-4 md:p-14">
            <div className="col-span-2 mb-3 md:col-span-4">
              <h2 className="text-[clamp(30px,3.6vw,44px)] font-bold">{t("impactTitle")}</h2>
              <p className="mt-2 text-[17px] text-green-mint">{t("impactSub")}</p>
            </div>
            {(t.raw("impact") as string[]).map((label, i) => (
              <div key={label}>
                <div className="font-display text-[clamp(44px,5vw,64px)] font-extrabold" dir="ltr">{IMPACT_NUMBERS[i] ?? "—"}</div>
                <div className="text-green-mint">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container"><ZakatMini /></section>

      <section className="section container">
        <SectionTitle title={t("whereTitle")} className="mb-6" />
        <div className="flex flex-wrap gap-3">
          {(t.raw("countries") as string[]).map((x) => <span key={x} className="rounded-full border border-ivory-line bg-white px-5 py-3 text-[17px]">{x}</span>)}
        </div>
      </section>

      <section className="container mt-14 md:mt-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle title={t("fieldTitle")} />
          <Link href="/news" className="font-bold text-green">{c("allNews")} ←</Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {field.map((n) => (
            <Link key={n.slug} href={`/blog/${n.slug}`} className="overflow-hidden rounded-[22px] bg-white shadow-card">
              <Image src={n.img} alt="" width={600} height={380} className="block h-[190px] w-full object-cover" />
              <div className="p-5" dir="rtl" lang="ar">
                <span className="text-[13px] font-bold text-green-mid">{n.tag}</span>
                <h3 className="mt-1.5 text-[22px] font-bold">{n.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section mx-auto max-w-[880px] px-3.5 md:px-6">
        <h2 className="mb-7 text-center text-[clamp(30px,3.6vw,44px)] font-bold">{t("faqTitle")}</h2>
        <Faq items={faqs} />
      </section>
    </>
  );
}
