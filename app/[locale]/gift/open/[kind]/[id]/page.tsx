import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { loadSentGiftCard } from "@/lib/minbar/gift-card-sent";
import { giftCardTextsByLang } from "@/lib/minbar/gift-card-server";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import GiftOpen from "@/components/minbar/gift/GiftOpen";

interface Props { params: Promise<{ locale: string; kind: string; id: string }>; searchParams: Promise<{ t?: string }> }
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "giftPage" });
  return { title: t("openMetaTitle"), robots: { index: false, follow: false } };
}

/**
 * The page a gift's recipient opens from their WhatsApp message or email: an envelope, then the card
 * the giver designed (in the card's own language), with their certificate, the project and the card
 * as an image or a print file. Reached only with the gift's own token, once the donation is paid.
 */
export default async function GiftOpenPage({ params, searchParams }: Props) {
  const [{ locale, kind, id }, { t: token = "" }] = await Promise.all([params, searchParams]);
  if (kind !== "p" && kind !== "w") notFound();
  const gift = await loadSentGiftCard(kind, id, token, locale);
  if (!gift) notFound();
  const texts = giftCardTextsByLang()[gift.cardLang] ?? {};
  return (
    <MinbarMessages locale={locale} namespaces={["giftPage"] as const}>
      <GiftOpen locale={locale} gift={gift} cardTexts={texts} giftUrl={"/" + locale + "/gift"} />
    </MinbarMessages>
  );
}
