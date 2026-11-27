import Link from "next/link";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { pick, shouldShowConceptBadge } from "@/content/case-studies.dummy";
import { getCaseStudies } from "@/lib/caseStudies";
import { CutFrame } from "@/components/brand/CutFrame";
import { ConceptBadge } from "@/components/brand/ConceptBadge";
import { CtaBand } from "@/components/sections/CtaBand";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildPageMetadata({
    locale,
    path: "/work",
    title: t("pages.work.title"),
    description: t("pages.work.description"),
  });
}

export default async function WorkIndexPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "work" });
  const studies = await getCaseStudies();

  return (
    <>
      <section className="section pt-32">
        <div className="container">
          <h1 className="h1 mb-10">{t("title")}</h1>
          <ul className="m-0 grid list-none gap-8 p-0 md:grid-cols-2">
            {studies.map((study) => {
              const title = pick(study.title, locale);
              return (
                <li key={study.slug}>
                  <Link
                    href={`/${locale}/work/${study.slug}`}
                    className="group block no-underline"
                  >
                    <CutFrame className="mb-4 aspect-[16/10] bg-slate">
                      <Image
                        src={study.media.poster}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        unoptimized
                        className="object-cover transition-transform duration-500 ease-[var(--ease-strike)] group-hover:scale-[1.03]"
                      />
                      {shouldShowConceptBadge(study) ? (
                        <ConceptBadge
                          label={t("concept")}
                          className="absolute start-4 top-4 z-10"
                        />
                      ) : null}
                    </CutFrame>
                    <h2 className="h3 text-marble group-hover:text-edge-teal">
                      {title}
                    </h2>
                    <p className="text-sm text-secondary">
                      {pick(study.client.type, locale)} · {pick(study.client.city, locale)}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
