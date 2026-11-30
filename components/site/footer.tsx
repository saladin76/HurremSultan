import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { BANKS_LOCALE } from "@/lib/locales";
import { Link } from "@/i18n/navigation";
import { LOGO, NISA } from "@/lib/data/images";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const a = "text-navy-soft hover:text-white";
  return (
    <footer className="no-print mt-14 bg-navy text-[15px] text-navy-soft md:mt-24">
      <div className="container grid grid-cols-1 gap-7 pb-6 pt-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <span className="flex items-center gap-2.5 self-start rounded-2xl bg-white p-2.5">
            <Image src={LOGO} alt={t("brand.name")} width={120} height={62} className="h-[62px] w-auto" />
            <Image src={NISA} alt={t("brand.nisa")} width={62} height={62} className="h-[62px] w-auto" />
          </span>
          <span>{t("footer.about")}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <b className="text-white">{t("footer.colFoundation")}</b>
          <Link href="/about-us" className={a}>{t("nav.about")}</Link>
          <Link href="/about-us#vision" className={a}>{t("footer.vision")}</Link>
          {locale === BANKS_LOCALE && <Link href="/bank-accounts" className={a}>{t("footer.banks")}</Link>}
          <Link href="/about-us#rights" className={a}>{t("footer.rights")}</Link>
          <Link href="/contact-us" className={a}>{t("footer.contact")}</Link>
          <Link href="/privacy" className={a}>{t("footer.privacy")}</Link>
        </div>
        <div className="flex flex-col gap-1.5">
          <b className="text-white">{t("footer.colGiving")}</b>
          <Link href="/projects" className={a}>{t("nav.projects")}</Link>
          <Link href="/zakat" className={a}>{t("nav.zakat")}</Link>
          <Link href="/waqf" className={a}>{t("nav.waqf")}</Link>
          <Link href="/she-is-the-support" className={a}>{t("nav.hisanad")}</Link>
          <Link href="/qurbani" className={a}>{t("footer.qurbani")}</Link>
          <Link href="/gift" className={a}>{t("footer.gift")}</Link>
        </div>
        <div className="flex flex-col gap-1.5">
          <b className="text-white">{t("footer.colContact")}</b>
          <span>Topkapı Mah. Pazar Tekkesi Sk. No:17, 34093 Fatih / İstanbul</span>
          <a href="tel:+902125251953" className={a}><span dir="ltr">+90 212 525 19 53</span></a>
          <a href="https://wa.me/905010313893" className={a}><span dir="ltr">+90 501 031 38 93</span> ({t("footer.whatsapp")})</a>
          <a href="mailto:info@hurremsultanvakfi.org" className={a}>info@hurremsultanvakfi.org</a>
        </div>
      </div>
      <div className="container border-t border-navy-line pb-6 pt-4 text-[13px] text-navy-mute">{t("footer.legal")}</div>
    </footer>
  );
}
