import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import {
  caseStudyLabels as labels,
  joinList,
  pick,
  shouldShowConceptBadge,
} from "@/content/case-studies.dummy";
import { getCaseStudies, getCaseStudy } from "@/lib/caseStudies";
import { ConceptBadge } from "@/components/brand/ConceptBadge";
import { CutFrame } from "@/components/brand/CutFrame";
import { CtaBand } from "@/components/sections/CtaBand";
import { Chip } from "@/components/ui/Chip";
import { FlipHero } from "@/components/motion/FlipHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, caseStudyJsonLd } from "@/lib/jsonld";
import { buildPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  return (await getCaseStudies()).flatMap((c) => [
    { locale: "en", slug: c.slug },
    { locale: "ar", slug: c.slug },
  ]);
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return {};
  const t = await getTranslations({ locale, namespace: "work" });
  const title = pick(study.title, locale);
  const conceptLabel = t("concept");
  const pageTitle = study.isPlaceholder
    ? `${title} · ${conceptLabel}`
    : title;
  const description = pick(study.problem, locale)[0];
  return buildPageMetadata({
    locale,
    path: `/work/${slug}`,
    title: pageTitle,
    description,
    type: "article",
    images: [
      {
        url: study.media.poster || study.media.heroMock,
        width: 1600,
        height: 1000,
        alt: pageTitle,
      },
    ],
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const study = await getCaseStudy(slug);
  if (!study) notFound();

  const t = await getTranslations({ locale, namespace: "work" });
  const tCase = await getTranslations({ locale, namespace: "caseStudy" });
  const tMeta = await getTranslations({ locale, namespace: "meta" });
  const title = pick(study.title, locale);
  const clientType = pick(study.client.type, locale);
  const city = pick(study.client.city, locale);
  const nextArrow = locale === "ar" ? "←" : "→";
  const placeholder = study.isPlaceholder;

  const all = await getCaseStudies();
  const idx = all.findIndex((c) => c.slug === slug);
  const next = all[(idx + 1) % all.length];

  const summary = [
    { label: labels.summary.client, value: clientType },
    { label: labels.summary.market, value: pick(labels.markets[study.client.market], locale) },
    {
      label: labels.summary.services,
      value: joinList(
        study.services.map((s) => pick(labels.services[s], locale)),
        locale,
      ),
    },
    // Invented numbers stay off placeholder (concept) studies
    ...(!placeholder
      ? [{ label: labels.summary.timeline, value: pick(labels.weeks(study.durationWeeks), locale) }]
      : []),
    {
      label: labels.summary.platforms,
      value: joinList(
        study.platforms.map((p) => pick(labels.platforms[p], locale)),
        locale,
      ),
    },
  ];

  const heroAlt = pick(labels.heroAlt(study.title), locale);

  return (
    <>
      <JsonLd
        data={[
          caseStudyJsonLd(study, locale),
          breadcrumbJsonLd(
            [
              { name: tMeta("siteName"), path: "" },
              { name: tMeta("pages.work.title"), path: "/work" },
              { name: title, path: `/work/${slug}` },
            ],
            locale,
          ),
        ]}
      />
      <article className="section pt-32">
        <div className="container">
          {placeholder ? (
            <p className="label mb-4 text-edge-teal">{tCase("conceptBanner")}</p>
          ) : null}
          <div className="mb-4 flex flex-wrap items-center gap-3">
            {shouldShowConceptBadge(study) ? <ConceptBadge label={t("concept")} /> : null}
            {!placeholder ? <span className="label">{study.year}</span> : null}
          </div>

          <div className="mb-4 flex items-center gap-4">
            <span
              aria-hidden="true"
              className="cut-btn inline-flex size-12 shrink-0 items-center justify-center bg-marble font-[family-name:var(--font-display)] text-2xl font-bold text-obsidian"
            >
              {study.client.monogram}
            </span>
            <h1 className="h1 m-0">{title}</h1>
          </div>
          <p className="mb-8 text-secondary">
            {clientType} · {city}
          </p>

          <FlipHero flipId={slug}>
          <CutFrame className="aspect-[16/10] bg-slate">
            <Image
              src={study.media.heroMock}
              alt={heroAlt}
              width={1600}
              height={1000}
              priority
              // Serve the source WebP as-is. The optimizer was swapping
              // srcset widths (3840 → 1200) on hydrate and flashing a different look.
              unoptimized
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="h-full w-full object-cover"
            />
          </CutFrame>
          </FlipHero>

          <dl className="mb-12 grid gap-4 border-y border-[color-mix(in_srgb,var(--marble)_8%,transparent)] py-6 sm:grid-cols-3 lg:grid-cols-5">
            {summary.map((item) => (
              <div key={item.label.en}>
                <dt className="label mb-1">{pick(item.label, locale)}</dt>
                <dd className="m-0 text-sm">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mx-auto mb-12 max-w-[68ch] space-y-10">
            <section>
              <h2 className="h3 mb-3">{pick(labels.sections.problem, locale)}</h2>
              <div className="space-y-4">
                {pick(study.problem, locale).map((p) => (
                  <p key={p} className="m-0 text-secondary">
                    {p}
                  </p>
                ))}
              </div>
            </section>

            <section>
              <h2 className="h3 mb-3">{pick(labels.sections.removed, locale)}</h2>
              <p className="m-0 text-secondary">{pick(study.removed, locale)}</p>
            </section>

            <section>
              <h2 className="h3 mb-3">{pick(labels.sections.built, locale)}</h2>
              <ul className="m-0 list-none space-y-3 p-0">
                {pick(study.built.features, locale).map((f) => (
                  <li
                    key={f}
                    className="text-secondary before:me-2 before:text-edge-teal before:content-['—']"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mb-12 space-y-12">
            {study.built.screens.map((screen, i) => {
              const src = study.media.gallery[i];
              return (
                <figure key={src} className="m-0">
                  <CutFrame className="mb-3 aspect-[16/10] bg-stone">
                    <Image
                      src={src}
                      alt={pick(screen.alt, locale)}
                      width={1600}
                      height={1000}
                      sizes="(min-width:1280px) 1100px, 100vw"
                      className="h-full w-full object-cover"
                      loading={i === 0 ? "eager" : "lazy"}
                      unoptimized
                    />
                  </CutFrame>
                  <figcaption className="max-w-[68ch] text-sm text-secondary">
                    {pick(screen.caption, locale)}
                  </figcaption>
                </figure>
              );
            })}
            {study.media.context ? (
              <figure className="m-0">
                <CutFrame className="mb-3 aspect-[16/10] bg-stone">
                  <Image
                    src={study.media.context}
                    alt={pick(labels.contextCaption, locale)}
                    width={1600}
                    height={1000}
                    sizes="(min-width:1280px) 1100px, 100vw"
                    className="h-full w-full object-cover"
                    loading="lazy"
                    unoptimized
                  />
                </CutFrame>
                <figcaption className="max-w-[68ch] text-sm text-secondary">
                  {pick(labels.contextCaption, locale)}
                </figcaption>
              </figure>
            ) : null}
          </div>

          <div className="mx-auto mb-12 max-w-[68ch] space-y-10">
            <section>
              <h2 className="h3 mb-4">{pick(labels.sections.results, locale)}</h2>
              <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-3">
                {study.metrics.map((m) => (
                  <li key={m.value.en}>
                    <p className="font-[family-name:var(--font-display)] text-3xl font-bold tabular-nums text-edge-teal">
                      {pick(m.value, locale)}
                    </p>
                    <p className="text-sm text-secondary">{pick(m.label, locale)}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="h3 mb-4">{pick(labels.sections.stack, locale)}</h2>
              <div className="flex flex-wrap gap-2" dir="ltr">
                {study.stack.map((s) => (
                  <Chip key={s} as="span">
                    {s}
                  </Chip>
                ))}
              </div>
            </section>
          </div>

          {next ? (
            <Link
              href={`/${locale}/work/${next.slug}`}
              className="cut-frame block bg-[color-mix(in_srgb,var(--marble)_6%,transparent)] p-8 no-underline"
            >
              <p className="label mb-2">{pick(labels.nextProject, locale)}</p>
              <p className="h3 text-marble">
                {pick(next.title, locale)} {nextArrow}
              </p>
            </Link>
          ) : null}
        </div>
      </article>
      <CtaBand locale={locale} />
    </>
  );
}
