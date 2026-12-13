import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { miaPath } from "@/lib/minbar/routes";
import { identitySocialLinks, identityWhatsappUrl } from "@/lib/site-pages/identity";
import { getSiteIdentity } from "@/lib/site-pages/service";
import SitePage, { forwardArrow } from "../SitePage";
import VolunteerForm from "./VolunteerForm";

/**
 * Get involved, built from the approved design (`app/[locale]/get-involved/page.tsx`).
 *
 * Four doors (donate, volunteer, ambassador, gift), the volunteer application (posted to the
 * dashboard inbox, see `VolunteerForm`) and the "stay informed" band, whose channels are the
 * foundation's WhatsApp plus the social accounts configured in the site identity.
 *
 * The design's sidebar note about attaching a criminal record / proof of residence is left
 * out together with the form's file field: the app has no upload endpoint fit for private
 * documents from the public (see `VolunteerForm`).
 */
export default async function GetInvolvedPage({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "sitePages.getInvolved" });
  const identity = await getSiteIdentity();
  const arrow = forwardArrow(locale);
  const door = "flex min-h-[220px] flex-col gap-2.5 rounded-[26px] p-7";
  const channels = [
    { network: "whatsapp", href: identityWhatsappUrl(identity) },
    ...identitySocialLinks(identity).map((s) => ({ network: s.network as string, href: s.href })),
  ];

  return (
    <SitePage>
      <section className="site-container pt-9 md:pt-16">
        <span className="font-bold text-pink">{t("kicker")}</span>
        <h1 className="mt-3 text-[clamp(44px,6vw,80px)] font-extrabold leading-none">
          {t("titleLine1")}
          <br />
          <span className="text-green">{t("titleLine2")}</span>
        </h1>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link href={miaPath("projects", locale)} className={`${door} bg-green text-white`}>
            <b className="font-display text-[40px] leading-none">{t("doors.donate.title")}</b>
            <span className="leading-[1.7] opacity-90">{t("doors.donate.text")}</span>
            <span className="mt-auto font-bold">{t("doors.donate.cta")} {arrow}</span>
          </Link>
          <a href="#volunteer" className={`${door} bg-white`}>
            <b className="font-display text-[40px] leading-none text-blue">{t("doors.volunteer.title")}</b>
            <span className="leading-[1.7] text-ink-body">{t("doors.volunteer.text")}</span>
            <span className="mt-auto font-bold text-blue">{t("doors.volunteer.cta")} {arrow}</span>
          </a>
          <Link href={`${miaPath("sheIsTheSupport", locale)}#ambassador`} className={`${door} bg-pink-blush`}>
            <b className="font-display text-[40px] leading-none text-pink">{t("doors.ambassador.title")}</b>
            <span className="leading-[1.7] text-pink-ink">{t("doors.ambassador.text")}</span>
            <span className="mt-auto font-bold text-pink-deep">{t("doors.ambassador.cta")} {arrow}</span>
          </Link>
          <Link href={`/${locale}/gift`} className={`${door} bg-gold-cream`}>
            <b className="font-display text-[40px] leading-none text-gold-ink">{t("doors.gift.title")}</b>
            {/* The design colours this line #6b5510; gold-ink is the nearest token. */}
            <span className="leading-[1.7] text-gold-ink">{t("doors.gift.text")}</span>
            <span className="mt-auto font-bold text-gold-ink">{t("doors.gift.cta")} {arrow}</span>
          </Link>
        </div>
      </section>

      <section id="volunteer" className="site-section site-container scroll-mt-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-3.5 lg:sticky lg:top-24">
            <span className="font-bold text-blue">{t("volunteer.kicker")}</span>
            <h2 className="text-[clamp(34px,4.4vw,54px)] font-bold leading-[1.05]">
              {t("volunteer.titleLine1")}
              <br />
              {t("volunteer.titleLine2")}
            </h2>
            <p className="text-[17px] leading-[1.85] text-ink-body">{t("volunteer.lead")}</p>
          </div>
          <VolunteerForm />
        </div>
      </section>

      <section className="site-section site-container">
        <div className="grid grid-cols-1 items-center gap-7 rounded-[32px] bg-navy p-[clamp(22px,4vw,48px)] text-white lg:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="font-bold text-gold-soft">{t("informed.kicker")}</span>
            <h2 className="mt-1.5 text-[clamp(30px,3.6vw,44px)] font-bold">{t("informed.title")}</h2>
            <p className="mt-2 leading-[1.8] text-navy-soft">{t("informed.lead")}</p>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {channels.map((c) => (
              <a key={c.network} href={c.href} target="_blank" rel="noreferrer" className="rounded-[18px] border border-white/15 bg-white/[.08] p-4 hover:bg-white/15">
                <b className="font-display text-xl">{t(`informed.channels.${c.network}.name`)}</b>
                <div className="text-xs text-navy-mute">{t(`informed.channels.${c.network}.sub`)}</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
