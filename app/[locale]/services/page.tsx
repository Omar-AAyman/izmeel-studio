import { setRequestLocale, getTranslations } from "next-intl/server";
import { Services } from "@/components/sections/Services";
import { CtaBand } from "@/components/sections/CtaBand";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("pages.services.title"),
    description: t("pages.services.description"),
  };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-16">
      <Services />
      <CtaBand locale={locale} />
    </div>
  );
}
