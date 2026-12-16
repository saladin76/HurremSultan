import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import { getProject } from "@/lib/minbar/projects";
import FundraiserForm from "@/components/site/fundraisers/FundraiserForm";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import SitePage from "@/components/site/SitePage";

/** "اجمع التبرعات لهذا المشروع": a signed-in donor names and words their page, then shares it. */
export default async function StartFundraiserPage({ locale, projectSlug }: { locale: string; projectSlug: string | undefined }) {
  const slug = projectSlug?.trim();
  if (!slug || slug.length > 200) notFound();
  const [t, project] = await Promise.all([getTranslations({ locale, namespace: "Fundraiser" }), getProject(slug, locale).catch(() => null)]);
  if (!project) notFound();
  const live = await prisma.campaign.count({ where: { id: project.id, isActive: true } });
  if (!live) notFound();
  return (
    <SitePage>
      <div className="site-container max-w-3xl py-10 md:py-16">
        <h1 className="m-0 font-display text-[clamp(28px,3.4vw,40px)] font-bold">{t("startTitle")}</h1>
        <p className="mt-2 text-[17px] leading-8 text-ink-body">{t("startLead")}</p>
        <div className="mt-6 flex items-center gap-4 rounded-3xl bg-white p-4">
          {project.image ? (
            <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl bg-ivory-rule">
              <Image src={project.image} alt="" fill sizes="96px" className="object-cover" />
            </span>
          ) : null}
          <span className="flex min-w-0 flex-col gap-1">
            <span className="text-sm text-ink-body">{t("forProject")}</span>
            <b className="text-[18px]">{project.title}</b>
          </span>
        </div>
        <MinbarMessages locale={locale} namespaces={["Fundraiser"]}>
          <FundraiserForm campaignId={project.id} projectTitle={project.title} projectSlug={project.slug} />
        </MinbarMessages>
      </div>
    </SitePage>
  );
}
