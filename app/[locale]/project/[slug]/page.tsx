import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArabicOnly } from "@/components/site/arabic-only";
import { DonateBox } from "@/components/pages/donate-box";
import { ShareButtons } from "@/components/pages/share-buttons";
import { Progress } from "@/components/ui/progress";
import { IMG } from "@/lib/data/images";
import { PROJECTS, getProject, pctOf } from "@/lib/data/projects";
import { formatMoney } from "@/lib/utils";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary, openGraph: { images: [p.img] } } : {};
}

export default async function ProjectPage({ params, searchParams }: { params: Promise<{ locale: string; slug: string }>; searchParams: Promise<{ amount?: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const p = getProject(slug);
  if (!p) notFound();
  const amount = Number((await searchParams).amount) || undefined;
  const gallery = p.gallery ?? [p.img, IMG.water, IMG.mosque, IMG.food];
  const related = PROJECTS.filter((x) => x.slug !== p.slug && (x.category === p.category || x.weight > 6)).slice(0, 4);
  const her = p.category === "#هي_السند";

  return (
    <ArabicOnly>
      <div className="container pt-5 text-sm text-ink-mute">
        <Link href="/">الرئيسية</Link> / <Link href="/projects">مشاريعنا</Link> / <Link href={`/projects?cat=${encodeURIComponent(p.category)}`}>{p.category}</Link> / <span className="text-ink">{p.title}</span>
      </div>
      <section className="container mt-4 flex flex-col items-start gap-8 pb-20 lg:flex-row lg:pb-0">
        <div className="flex min-w-0 flex-1 flex-col gap-7">
          <div className="grid grid-cols-3 gap-3">
            <Image src={gallery[0]} alt="" width={1200} height={700} priority className="col-span-3 h-[260px] w-full rounded-[28px] object-cover md:h-[440px]" />
            <Image src={gallery[1]} alt="" width={400} height={240} className="h-[90px] w-full rounded-[18px] object-cover md:h-[120px]" />
            <Image src={gallery[2]} alt="" width={400} height={240} className="h-[90px] w-full rounded-[18px] object-cover md:h-[120px]" />
            <div className="relative overflow-hidden rounded-[18px]">
              <Image src={gallery[3]} alt="" width={400} height={240} className="block h-[90px] w-full object-cover md:h-[120px]" />
              <span className="absolute inset-0 grid place-items-center bg-navy/60 text-sm font-bold text-white">+ فيديو وصور</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2 text-sm">
              <span className={her ? "rounded-full bg-pink-blush px-3 py-1 font-bold text-pink-deep" : "rounded-full bg-green-mint px-3 py-1 font-bold text-green"}>{p.category}</span>
              <span className="rounded-full bg-white px-3 py-1">{p.where}</span>
              {p.type && <span className="rounded-full bg-gold-cream px-3 py-1 text-gold-ink">{p.type}</span>}
            </div>
            <h1 className="text-[clamp(34px,4.4vw,52px)] font-bold leading-[1.1] text-green">{p.title}</h1>
            <p className="text-lg leading-[1.8] text-ink-body">{p.summary}</p>
            <ShareButtons title={p.title} />
          </div>

          <div className="flex flex-col gap-3.5 rounded-3xl bg-white p-6 text-[17px] leading-[1.9] md:p-8">
            <h2 className="text-[32px] font-bold">عن المشروع</h2>
            <p>{p.summary}</p>
            {p.body?.map((b) => <p key={b}>{b}</p>)}
            <div className="flex flex-wrap items-center gap-4 rounded-[18px] bg-ivory p-3">
              <Image src={IMG.mosque} alt="" width={96} height={72} className="h-[72px] w-24 rounded-xl object-cover" />
              <div className="flex flex-1 flex-col"><span className="text-[13px] text-ink-mute">مشروع مرتبط</span><b>تقارير المشاريع المكتملة</b></div>
              <Link href="/news?tab=reports" className="rounded-full bg-green px-5 py-2 text-sm font-bold text-white">اطّلع</Link>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-3xl bg-green-mint p-6 md:p-8">
            <h2 className="text-[32px] font-bold text-green">كيف يُصرف تبرعك؟</h2>
            <p className="leading-[1.8] text-ink-body">يُصرف تبرعك على المشروع الذي اخترته، ويصلك تقرير الإنجاز بالصور عند اكتماله.</p>
            <div className="mt-1.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {["تبرعك يصل ويصلك إيصال فوري", "التنفيذ في الميدان", "تقرير بالصور عند الاكتمال"].map((s, i) => (
                <div key={s} className="rounded-2xl bg-white p-4"><b className="font-display text-[28px] text-pink">0{i + 1}</b><div>{s}</div></div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 rounded-3xl bg-pink-blush px-6 py-7 md:px-8">
            <div className="min-w-[240px] flex-1"><h3 className="text-[26px] font-bold">اجمع التبرعات لهذا المشروع باسمك</h3><p className="mt-1 text-ink-body">أنشئ صفحتك، وشاركها مع أهلك وأصدقائك، وتابع ما جمعته.</p></div>
            <Link href="/account?tab=fundraise" className="rounded-full bg-pink px-7 py-3.5 font-bold text-white">أنشئ صفحتك</Link>
          </div>
        </div>
        <DonateBox p={p} initialAmount={amount} />
      </section>

      <section className="section container">
        <h2 className="text-[clamp(28px,3.4vw,40px)] font-bold">مشاريع أخرى قد تهمك</h2>
        <div className="mb-6 mt-2.5 h-1 w-14 rounded bg-pink" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => {
            const rp = pctOf(r);
            return (
              <Link key={r.slug} href={`/project/${r.slug}`} className="overflow-hidden rounded-[20px] bg-white">
                <Image src={r.img} alt="" width={400} height={260} className="block h-[150px] w-full object-cover" />
                <div className="flex flex-col gap-2 p-4">
                  <b className="font-display text-xl leading-tight">{r.title}</b>
                  {r.goal ? (<><Progress value={rp} tone={r.category === "#هي_السند" ? "pink" : "green"} className="h-1.5" /><span className="text-[13px] text-ink-mute">{formatMoney(r.raised ?? 0, "ar")} · {rp}%</span></>) : <span className="text-[13px] text-ink-mute">{r.note}</span>}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </ArabicOnly>
  );
}
