import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { MinbarBank } from "@/lib/minbar/banks";
import { miaPath } from "@/lib/minbar/routes";
import { identityWhatsappUrl } from "@/lib/site-pages/identity";
import { getSiteIdentity } from "@/lib/site-pages/service";
import SitePage, { forwardArrow } from "../SitePage";
import BankList from "./BankList";

/**
 * Bank accounts, built from the approved design (`app/[locale]/bank-accounts/page.tsx`).
 * A plain IBAN list (BASE_PLAN decision 2): the accounts come from the dashboard.
 */
export default async function BankAccountsPage({ locale, banks }: { locale: string; banks: readonly MinbarBank[] }) {
  const t = await getTranslations({ locale, namespace: "sitePages.bank" });
  const identity = await getSiteIdentity();
  const holders = Array.from(new Set(banks.map((b) => b.holder.trim()).filter(Boolean)));
  const step = "flex flex-col gap-2 rounded-[26px] bg-green-mint p-[26px]";

  return (
    <SitePage>
      <section className="site-container pt-9 md:pt-16">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-2">
          <div>
            <span className="font-bold text-pink">{t("kicker")}</span>
            <h1 className="mt-3 text-[clamp(42px,5.6vw,76px)] font-extrabold leading-none">
              {t("titleLine1")}
              <br />
              <span className="text-green">{t("titleLine2")}</span>
            </h1>
          </div>
          <p className="text-[17px] leading-[1.85] text-ink-body">
            {holders.length === 1
              ? t.rich("lead", { holder: holders[0], b: (chunks) => <b dir="ltr">{chunks}</b> })
              : t("leadNoHolder")}
          </p>
        </div>
        <BankList banks={banks} />
      </section>

      <section className="site-section site-container">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className={step}>
            <b className="font-display text-[26px] text-green">{t("step1Title")}</b>
            <span className="leading-[1.8] text-ink-body">{t("step1Text")}</span>
          </div>
          <div className={step}>
            <b className="font-display text-[26px] text-green">{t("step2Title")}</b>
            <span className="leading-[1.8] text-ink-body">{t("step2Text")}</span>
          </div>
          <div className={step}>
            <b className="font-display text-[26px] text-green">{t("step3Title")}</b>
            <span className="leading-[1.8] text-ink-body">{t("step3Text")}</span>
            <a href={identityWhatsappUrl(identity)} dir="ltr" className="self-start rounded-full bg-green px-5 py-2.5 font-bold text-white">
              {identity.contact.whatsappDisplay}
            </a>
          </div>
        </div>
        <p className="mt-4 text-[13px] text-ink-mute">
          {t("cardPrompt")}{" "}
          <Link href={miaPath("cart", locale)} className="font-bold text-green">
            {t("cardLink")} {forwardArrow(locale)}
          </Link>
        </p>
      </section>
    </SitePage>
  );
}
