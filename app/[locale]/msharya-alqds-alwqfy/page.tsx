import { permanentRedirect } from "next/navigation";
import { miaPath } from "@/lib/minbar/routes";

interface Props {
  params: Promise<{ locale: string }>;
}

/**
 * The old Minber "Al-Quds waqf projects" page. Its text was Minber's (Al-Aqsa, Jerusalem),
 * so the address now sends visitors to the foundation's own waqf page (checklist 24).
 */
export default async function OldWaqfPage({ params }: Props) {
  const { locale } = await params;
  permanentRedirect(miaPath("waqf", locale));
}
