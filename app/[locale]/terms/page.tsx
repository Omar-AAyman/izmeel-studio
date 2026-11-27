import { setRequestLocale, getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "terms" });
  const body = t("body");
  return buildPageMetadata({
    locale,
    path: "/terms",
    title: t("title"),
    description: body.slice(0, 160).replace(/\s+/g, " ").trim(),
  });
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "terms" });

  return (
    <article className="section surface-marble pt-32 text-obsidian">
      <div className="container max-w-[68ch]">
        <h1 className="h1 mb-8 text-obsidian">{t("title")}</h1>
        <p className="text-secondary whitespace-pre-wrap">{t("body")}</p>
      </div>
    </article>
  );
}
