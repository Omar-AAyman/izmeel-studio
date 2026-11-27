import { setRequestLocale, getTranslations } from "next-intl/server";
import { Services } from "@/components/sections/Services";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/jsonld";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildPageMetadata({
    locale,
    path: "/services",
    title: t("pages.services.title"),
    description: t("pages.services.description"),
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  return (
    <div className="pt-16">
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd(
            [
              { name: t("siteName"), path: "" },
              { name: t("pages.services.title"), path: "/services" },
            ],
            locale,
          ),
        ]}
      />
      <Services />
      <CtaBand locale={locale} />
    </div>
  );
}
