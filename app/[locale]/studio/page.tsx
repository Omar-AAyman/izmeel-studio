import { setRequestLocale, getTranslations } from "next-intl/server";
import { CtaBand } from "@/components/sections/CtaBand";
import { StudioMark } from "@/components/sections/StudioMark";
import { StudioPrinciples } from "@/components/sections/StudioPrinciples";
import { StudioHowWeWork } from "@/components/sections/StudioHowWeWork";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildPageMetadata({
    locale,
    path: "/studio",
    title: t("pages.studio.title"),
    description: t("pages.studio.description"),
  });
}

export default async function StudioPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "studio" });
  const principles = t.raw("principles") as { title: string; body: string }[];
  const howWeWork = t.raw("howWeWork") as string[];

  return (
    <>
      <section
        className="pb-16 md:pb-24"
        style={{ paddingTop: "clamp(120px, 14vh, 180px)" }}
      >
        <div className="container grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="h1 mb-6">{t("title")}</h1>
            <p className="body-l mb-8 text-secondary">{t("nameStory")}</p>
            <p className="text-secondary">{t("where")}</p>
          </div>
          <div className="lg:col-span-5 lg:self-stretch">
            <StudioMark caption={t("markCaption")} />
          </div>
        </div>

        <StudioPrinciples title={t("principlesTitle")} principles={principles} />

        <StudioHowWeWork
          locale={locale}
          title={t("howWeWorkTitle")}
          steps={howWeWork}
          linkLabel={t("howWeWorkLink")}
        />
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
