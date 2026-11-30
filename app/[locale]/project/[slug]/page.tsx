import { permanentRedirect } from "next/navigation";

/** Old /project/<slug> URLs → the current site's structure, /<locale>/<slug>. */
export default async function ProjectRedirect({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  permanentRedirect(`/${locale}/${slug}`);
}
