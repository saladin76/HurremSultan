import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import { miaPath } from "@/lib/minbar/routes";
import { getProject } from "@/lib/minbar/projects";
import { getPublicFundraiser } from "@/lib/fundraisers";
import FundraiserLive from "@/components/site/fundraisers/FundraiserLive";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import SitePage from "@/components/site/SitePage";

export async function loadFundraiser(code: string, locale: string) {
  const page = await getPublicFundraiser(code);
  if (!page) return null;
  const campaign = await prisma.campaign.findFirst({ where: { id: page.campaignId, isActive: true }, select: { slug: true } });
  if (!campaign?.slug) return null;
  const project = await getProject(campaign.slug, locale);
  if (!project) return null;
  return { page, project };
}

/**
 * A donor's personal fundraising page for one project (checklist 70): their name and
 * words, what their link has raised, and a donate button that credits them. Donations
 * are counted through the page's referral code, like any referral link.
 */
export default async function FundraiserPage({ locale, code }: { locale: string; code: string }) {
  const [t, data] = await Promise.all([getTranslations({ locale, namespace: "Fundraiser" }), loadFundraiser(code, locale).catch(() => null)]);
  if (!data) notFound();
  const { page, project } = data;
  const projectHref = miaPath("projectDetail", locale, project.slug);
  const heading = page.title || t("pageTitle", { name: page.displayName, project: project.title });
  return (
    <SitePage>
      <div className="site-container py-10 md:py-16">
        <nav aria-label={t("breadcrumb")} className="mb-4 text-sm text-ink-body">
          <Link href={projectHref} className="underline-offset-4 hover:underline">{project.title}</Link>
        </nav>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="flex min-w-0 flex-col gap-5">
            <p className="m-0 text-[15px] font-bold text-green">{t("eyebrow", { name: page.displayName })}</p>
            <h1 className="m-0 font-display text-[clamp(28px,3.4vw,42px)] font-bold leading-tight">{heading}</h1>
            {project.image ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-ivory-rule">
                <Image src={project.image} alt={project.imageAlt || project.title} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
              </div>
            ) : null}
            {page.message ? (
              <blockquote className="m-0 whitespace-pre-line rounded-3xl border-s-4 border-green bg-white p-5 text-[17px] leading-8">
                {page.message}
                <footer className="mt-3 text-sm font-bold text-ink-body">— {page.displayName}</footer>
              </blockquote>
            ) : null}
            <section aria-labelledby="fr-about" className="flex flex-col gap-2">
              <h2 id="fr-about" className="m-0 font-display text-[22px] font-bold">{t("aboutProject")}</h2>
              <p className="m-0 line-clamp-6 text-[16px] leading-8 text-ink-body">{project.text}</p>
              <Link href={projectHref} className="w-fit font-bold text-green underline-offset-4 hover:underline">{t("readMore")}</Link>
            </section>
          </div>
          <MinbarMessages locale={locale} namespaces={["Fundraiser"]}>
          <FundraiserLive
            code={page.code}
            projectHref={projectHref}
            projectTitle={project.title}
            displayName={page.displayName}
            raisedUSD={page.raisedUSD}
            goalUSD={page.goalUSD}
            donors={page.donors}
          />
          </MinbarMessages>
        </div>
      </div>
    </SitePage>
  );
}
