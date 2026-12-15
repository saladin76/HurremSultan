import { permanentRedirect } from "next/navigation";
import { miaPath } from "@/lib/minbar/routes";
import { withIncomingQuery, type IncomingSearchParams } from "@/lib/minbar/redirect-query";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<IncomingSearchParams>;
}

/**
 * The old project URL, `/{locale}/bagislar/{slug}`. Projects now live at the site root
 * (`app/[locale]/[slug]`). The proxy already 301s these (`lib/minbar/slug-routing.ts`);
 * this page only catches a request that reached the app without passing through it.
 */
export default async function OldProjectPath({ params, searchParams }: Props) {
  const [{ locale, slug }, query] = await Promise.all([params, searchParams]);
  permanentRedirect(withIncomingQuery(miaPath("projectDetail", locale, encodeURIComponent(decodeURIComponent(slug))), query));
}
