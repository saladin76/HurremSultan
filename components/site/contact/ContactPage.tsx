import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { miaPath } from "@/lib/minbar/routes";
import { siteName } from "@/lib/site-config";
import { identitySocialLinks, identityTelHref, identityWhatsappUrl } from "@/lib/site-pages/identity";
import { getSiteIdentity } from "@/lib/site-pages/service";
import SitePage from "../SitePage";
import ContactForm from "./ContactForm";

/**
 * Contact us, built from the approved design (`app/[locale]/contact-us/page.tsx`).
 * Contact details and social accounts come from the site identity (`/dashboard/site-pages/identity`); the form posts to the
 * dashboard inbox (see `ContactForm`).
 *
 * `hasBanks`: the "I paid by bank transfer" card links to the account list only when
 * accounts are published to this locale (the design shows that link on the Turkish site).
 */
export default async function ContactPage({ locale, hasBanks }: { locale: string; hasBanks: boolean }) {
  const t = await getTranslations({ locale, namespace: "sitePages.contact" });
  const identity = await getSiteIdentity();
  const { contact } = identity;
  const [street, ...rest] = contact.address.split(", ");
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;
  const social = identitySocialLinks(identity);
  const card = "flex flex-col gap-1.5 rounded-[22px] bg-white p-5";
  const link = (href: string) =>
    function RichLink(chunks: React.ReactNode) {
      return (
        <Link href={href} className="font-bold text-green">
          {chunks}
        </Link>
      );
    };

  return (
    <SitePage>
      <section className="site-container pt-9 md:pt-16">
        <span className="font-bold text-pink">{t("kicker")}</span>
        <h1 className="mt-3 text-[clamp(42px,5.6vw,76px)] font-extrabold leading-none">
          {t("titleLine1")}
          <span className="text-green">{t("titleLine2")}</span>
        </h1>
        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <a href={identityWhatsappUrl(identity)} className="flex flex-col gap-1.5 rounded-[22px] bg-green p-5 text-white">
            <b className="font-display text-2xl">{t("whatsapp")}</b>
            <span dir="ltr" className="self-start text-lg">{contact.whatsappDisplay}</span>
            <span className="text-[13px] opacity-85">{t("whatsappNote")}</span>
          </a>
          <a href={identityTelHref(identity)} className={card}>
            <b className="font-display text-2xl">{t("phone")}</b>
            <span dir="ltr" className="self-start text-lg">{contact.phone}</span>
            <span className="text-[13px] text-ink-mute">{t("phoneNote")}</span>
          </a>
          <a href={`mailto:${contact.email}`} className={card}>
            <b className="font-display text-2xl">{t("email")}</b>
            <span className="break-all text-[17px]">{contact.email}</span>
            <span className="text-[13px] text-ink-mute">{t("emailNote")}</span>
          </a>
          <div className={card}>
            <b className="font-display text-2xl">{t("address")}</b>
            <span dir="ltr" className="text-start text-[15px] leading-[1.7]">
              {street}
              {rest.length ? (
                <>
                  <br />
                  {rest.join(", ")}
                </>
              ) : null}
            </span>
          </div>
        </div>
      </section>

      <section className="site-section site-container">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_1fr]">
          <ContactForm />
          <div className="flex flex-col gap-3.5">
            <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-[28px] bg-green-mint">
              <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
                <path d="M-20 80 C 80 60, 160 140, 420 100" fill="none" stroke="#fff" strokeWidth="14" />
                <path d="M120 -20 C 140 80, 100 200, 160 320" fill="none" stroke="#fff" strokeWidth="10" />
                <path d="M-20 220 C 120 200, 260 260, 420 210" fill="none" stroke="#fff" strokeWidth="8" />
                <path d="M300 -20 C 280 100, 320 200, 290 320" fill="none" stroke="#CFE3DD" strokeWidth="6" />
              </svg>
              <div className="absolute left-1/2 top-[46%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5">
                <span className="whitespace-nowrap rounded-[14px] bg-white px-3 py-2 text-sm font-bold shadow-card">{t("mapLabel", { name: siteName(locale) })}</span>
                <svg width="34" height="34" viewBox="0 0 24 24" className="fill-pink" aria-hidden>
                  <path d="M12 22s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z" />
                  <circle cx="12" cy="10" r="2.6" fill="#fff" />
                </svg>
              </div>
              <a href={maps} target="_blank" rel="noreferrer" className="absolute bottom-3.5 end-3.5 rounded-full bg-navy px-[18px] py-2.5 text-sm font-bold text-white">
                {t("openMap")}
              </a>
            </div>
            {social.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 rounded-[22px] bg-white p-[18px]">
                <span className="me-auto text-sm text-ink-mute">{t("follow")}</span>
                {social.map((s) => (
                  <a key={s.network} href={s.href} target="_blank" rel="noreferrer" className="rounded-full bg-ivory px-3.5 py-2 text-sm">
                    {t(`social.${s.network}`)}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="site-section site-container">
        <h2 className="mb-[18px] text-[clamp(28px,3.4vw,40px)] font-bold">{t("beforeTitle")}</h2>
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
          <div className="rounded-[20px] bg-white p-5">
            <b className="font-display text-xl">{t("receiptTitle")}</b>
            <p className="mt-1.5 text-[15px] leading-[1.7] text-ink-body">{t.rich("receiptText", { link: link(miaPath("account", locale)) })}</p>
          </div>
          <div className="rounded-[20px] bg-white p-5">
            <b className="font-display text-xl">{t("transferTitle")}</b>
            <p className="mt-1.5 text-[15px] leading-[1.7] text-ink-body">
              {t("transferText")}
              {hasBanks && (
                <>
                  {" "}
                  <Link href={miaPath("bankAccounts", locale)} className="font-bold text-green">
                    {t("transferLink")}
                  </Link>
                </>
              )}
            </p>
          </div>
          <div className="rounded-[20px] bg-white p-5">
            <b className="font-display text-xl">{t("zakatTitle")}</b>
            <p className="mt-1.5 text-[15px] leading-[1.7] text-ink-body">{t.rich("zakatText", { link: link(miaPath("zakatCalculator", locale)) })}</p>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
