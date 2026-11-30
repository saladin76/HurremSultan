import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArabicOnly } from "@/components/site/arabic-only";
import { ArticleReader } from "@/components/pages/article-body";
import { MARK } from "@/lib/data/images";
import { ALL_POSTS, BLOG, getPost } from "@/lib/data/news";

export function generateStaticParams() {
  return ALL_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? { title: p.title, description: p.excerpt, openGraph: { type: "article", images: [p.img] } } : {};
}

const TONE = { blue: "#215292", pink: "#C764A6", gold: "#C9A227", green: "#00745A" };

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getPost(slug);
  if (!post) notFound();
  const isBlog = post.kind === "blog";
  const paragraphs = post.body ?? [post.excerpt];
  const women = post.tag === "نساء ملهمات";
  const more = isBlog ? BLOG.filter((b) => b.slug !== post.slug && (!women || b.tag === post.tag)) : [];
  return (
    <ArabicOnly>
      <ArticleReader
        title={post.title}
        paragraphs={paragraphs}
        quote={post.quote}
        header={
          <>
            <Link href={isBlog ? "/news?tab=blog" : "/news"} className="text-sm text-ink-mute">→ {isBlog ? "المدونة" : "الأخبار"}</Link>
            <div className="mt-[18px] flex flex-wrap items-center gap-2.5 text-sm">
              <span className={women ? "rounded-full bg-pink-blush px-3 py-1 font-bold text-pink-deep" : "rounded-full bg-green-mint px-3 py-1 font-bold text-green"}>{post.tag}</span>
              <span className="text-ink-mute">{post.date}{post.minutes ? ` · ${post.minutes} دقائق قراءة` : ""}</span>
            </div>
            <h1 className="mt-3.5 text-[clamp(34px,4.8vw,58px)] font-extrabold leading-[1.12]">{post.title}</h1>
          </>
        }
        byline={<div className="flex items-center gap-2.5"><Image src={MARK} alt="" width={40} height={40} className="h-10 w-auto" /><span className="text-sm"><b>وقف حُرّم سلطان</b><br /><span className="text-ink-mute">فريق المحتوى</span></span></div>}
        media={
          <div className="mx-auto mt-7 max-w-[1100px] px-3.5 md:px-6">
            <div className="relative overflow-hidden rounded-[28px]">
              <Image src={post.img} alt="" width={1100} height={460} priority className="block h-[clamp(240px,40vw,460px)] w-full object-cover" />
              <span className="absolute bottom-4 right-4 rounded-xl bg-navy/80 px-3 py-1.5 text-xs text-white">صورة توضيحية من مشاريع الوقف</span>
            </div>
          </div>
        }
        related={
          post.related && (
            <Link href={post.related.href} className="flex flex-wrap items-center gap-4 rounded-[22px] border-2 border-[#F0D9E7] bg-white p-3.5">
              <Image src={post.related.img} alt="" width={120} height={90} className="h-[90px] w-[120px] rounded-[14px] object-cover" />
              <span className="flex flex-[1_1_200px] flex-col gap-1"><span className="text-xs font-bold text-pink">{post.related.tag}</span><b className="font-display text-[21px]">{post.related.title}</b><span className="text-[13px] text-ink-mute">{post.related.text}</span></span>
              <span className="rounded-full bg-pink px-5 py-2.5 font-bold text-white">{post.related.cta}</span>
            </Link>
          )
        }
      />
      {isBlog && (
        <section className="section container">
          <h2 className="mb-[18px] text-[clamp(28px,3.4vw,40px)] font-bold">{women ? "نساء ملهمات أخريات" : "من المدونة"}</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {more.map((b) => (
              <Link key={b.slug} href={`/blog/${b.slug}`} className="flex items-center gap-4 rounded-[22px] bg-white p-6"><b className="font-display text-5xl leading-none" style={{ color: TONE[b.tone ?? "green"] }}>{b.big}</b><span><b className="font-display text-xl">{b.title.split(":")[0]}</b><div className="text-[13px] text-ink-mute">{b.date}</div></span></Link>
            ))}
            <Link href="/waqf" className="flex items-center gap-4 rounded-[22px] bg-white p-6"><b className="font-display text-5xl leading-none text-gold">1552</b><span><b className="font-display text-xl">حُرّم سلطان وتكية القدس</b><div className="text-[13px] text-ink-mute">قصة اسمنا</div></span></Link>
          </div>
        </section>
      )}
    </ArabicOnly>
  );
}
