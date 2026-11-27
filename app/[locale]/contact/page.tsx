import { setRequestLocale, getTranslations } from "next-intl/server";
import { Contact } from "@/components/sections/Contact";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ service?: string; sent?: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildPageMetadata({
    locale,
    path: "/contact",
    title: t("pages.contact.title"),
    description: t("pages.contact.description"),
  });
}

export default async function ContactPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { service, sent } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <div className="pt-16">
      {sent === "1" ? (
        <p className="container pt-24 text-edge-teal" role="status">
          {t("success")}
        </p>
      ) : null}
      <Contact locale={locale} preselectService={service} />
      <div className="container pb-16">
        <p className="label mb-2 text-stone">{t("riyadh")}</p>
        <a
          href={siteConfig.location.mapsUrl}
          className="text-edge-teal"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("openMaps")}
        </a>
      </div>
    </div>
  );
}
