import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import MinbarMessages from "@/components/minbar/MinbarMessages";
import ReminderManager from "@/components/minbar/account/ReminderManager";
import SitePage from "@/components/site/SitePage";
import ReminderSection from "@/components/site/reminders/ReminderSection";

interface Props {
  params: Promise<{ locale: string; token: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "reminders" });
  return { title: t("manageTitle"), robots: { index: false, follow: false } };
}

/**
 * The manage link of every giving reminder email: pause, resume, switch
 * between Friday and monthly, or stop, without signing in. The token is the
 * only key; the page never shows the email address.
 */
export default async function ManageReminderPage({ params }: Props) {
  const { locale, token } = await params;
  const t = await getTranslations({ locale, namespace: "reminders" });
  return (
    <MinbarMessages locale={locale} namespaces={[]}>
      <SitePage>
        <ReminderSection title={t("manageTitle")}>
          <ReminderManager token={token} />
        </ReminderSection>
      </SitePage>
    </MinbarMessages>
  );
}
