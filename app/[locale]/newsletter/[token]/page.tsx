import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import SitePage from "@/components/site/SitePage";
import ReminderSection from "@/components/site/reminders/ReminderSection";
import UnsubscribeButton from "@/components/site/newsletter/UnsubscribeButton";
import { confirmSubscription } from "@/lib/newsletter/service";

interface Props {
  params: Promise<{ locale: string; token: string }>;
  searchParams: Promise<{ action?: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "newsletter" });
  return { title: t("title"), robots: { index: false, follow: false } };
}

/** The confirmation and unsubscribe links of the newsletter emails. */
export default async function NewsletterTokenPage({ params, searchParams }: Props) {
  const { locale, token } = await params;
  const { action } = await searchParams;
  const t = await getTranslations({ locale, namespace: "newsletter" });
  const unsubscribing = action === "unsubscribe";
  const confirmed = unsubscribing ? null : await confirmSubscription(token);
  return (
    <MinbarMessages locale={locale} namespaces={[]}>
      <SitePage>
        <ReminderSection title={t("title")}>
          {unsubscribing ? (
            <UnsubscribeButton token={token} />
          ) : (
            <p className="text-[17px] leading-relaxed text-ink-body">{confirmed === "CONFIRMED" ? t("confirmed") : t("invalid")}</p>
          )}
        </ReminderSection>
      </SitePage>
    </MinbarMessages>
  );
}
