import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import { slugFor } from "@/lib/minbar/routes";
import { listCategories, type MinbarCategory } from "@/lib/minbar/categories";
import { localizedText } from "@/lib/site-pages/ambassadors";
import type { Sector } from "@/lib/site-pages/sectors";
import { getPublicSectors } from "@/lib/site-pages/service";

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Sectors" });
  return buildPageMetadata(locale, { title: t("title"), description: t("lead"), path: `/${slugFor("sectors", locale)}` });
}

/**
 * "قطاعات عملنا" (checklist 119): the foundation's sectors, each with its causes as cards,
 * edited at `/dashboard/site-pages/sectors`. The page exists once one sector is published;
 * until then it is a 404 and nothing links to it.
 */
export default async function SectorsPage({ params }: Props) {
  const { locale } = await params;
  const [t, sectors, categories] = await Promise.all([
    getTranslations({ locale, namespace: "Sectors" }),
    getPublicSectors().catch((): Sector[] => []),
    listCategories(locale).catch((): MinbarCategory[] => []),
  ]);
  const byId = new Map(categories.map((c) => [c.id, c]));
  const shown = sectors
    .map((s) => ({ sector: s, list: s.categoryIds.map((id) => byId.get(id)).filter((c): c is MinbarCategory => Boolean(c)) }))
    .filter((s) => s.list.length > 0);
  if (shown.length === 0) notFound();
  return (
    <div className="site-container py-10 md:py-16">
      <h1 className="font-display text-[clamp(30px,3.6vw,44px)] font-bold">{t("title")}</h1>
      <p className="mt-2 max-w-[60ch] text-[17px] leading-8 text-ink-body">{t("lead")}</p>
      {shown.map(({ sector, list }) => {
        const title = localizedText(sector.title, locale), text = localizedText(sector.text, locale);
        return (
          <section key={sector.id} aria-labelledby={`sector-${sector.id}`} className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div className="flex flex-col gap-3">
              {sector.image ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-ivory-rule">
                  <Image src={sector.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
                </div>
              ) : null}
              <h2 id={`sector-${sector.id}`} className="font-display text-[28px] font-bold">{title}</h2>
              {text ? <p className="text-[16px] leading-8 text-ink-body">{text}</p> : null}
            </div>
            <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
              {list.map((c) => (
                <li key={c.id}>
                  <Link href={c.href} className="flex h-full items-center gap-4 rounded-3xl bg-white p-4 transition hover:shadow-md">
                    {c.image ? (
                      <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-ivory-rule">
                        <Image src={c.image} alt="" fill sizes="80px" className="object-cover" />
                      </span>
                    ) : null}
                    <span className="flex min-w-0 flex-col gap-1">
                      <b className="text-[17px]">{c.name}</b>
                      <span className="text-sm text-ink-body">{t("projects", { count: c.projectCount })}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
