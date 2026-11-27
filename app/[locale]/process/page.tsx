import { setRequestLocale, getTranslations } from "next-intl/server";
import { Process } from "@/components/sections/Process";
import { CtaBand } from "@/components/sections/CtaBand";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("pages.process.title"),
    description: t("pages.process.description"),
  };
}

export default async function ProcessPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-16">
      <Process />
      <CtaBand locale={locale} />
    </div>
  );
}
