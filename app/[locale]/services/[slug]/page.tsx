import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { getCaseStudiesByService, pick, type ServiceSlug } from "@/content/case-studies.dummy";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";

const SLUGS: ServiceSlug[] = [
  "websites",
  "business-systems",
  "mobile-apps",
  "saas",
];

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return SLUGS.flatMap((slug) => [
    { locale: "en", slug },
    { locale: "ar", slug },
  ]);
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!SLUGS.includes(slug as ServiceSlug)) return {};
  const t = await getTranslations({ locale, namespace: "services" });
  return buildPageMetadata({
    locale,
    path: `/services/${slug}`,
    title: t(`items.${slug}.title`),
    description: `${t(`items.${slug}.promise`)} ${t(`items.${slug}.for`)}`.trim(),
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!SLUGS.includes(slug as ServiceSlug)) notFound();

  const t = await getTranslations({ locale, namespace: "services" });
  const tMeta = await getTranslations({ locale, namespace: "meta" });
  const tp = await getTranslations({ locale, namespace: "packages" });
  const deliverables = t.raw(`items.${slug}.deliverables`) as string[];
  const related = getCaseStudiesByService(slug as ServiceSlug);
  const title = t(`items.${slug}.title`);
  const description = t(`items.${slug}.promise`);

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({ locale, slug, name: title, description }),
          breadcrumbJsonLd(
            [
              { name: tMeta("siteName"), path: "" },
              { name: tMeta("pages.services.title"), path: "/services" },
              { name: title, path: `/services/${slug}` },
            ],
            locale,
          ),
        ]}
      />
      <section className="section pt-32">
        <div className="container max-w-3xl">
          <h1 className="h1 mb-6">{t(`items.${slug}.title`)}</h1>
          <p className="body-l mb-10 text-secondary">
            {t(`items.${slug}.promise`)}
          </p>

          <h2 className="h3 mb-4">{t("whatYouGet")}</h2>
          <ul className="mb-10 list-none space-y-3 p-0">
            {deliverables.map((d) => (
              <li
                key={d}
                className="text-secondary before:me-2 before:text-edge-teal before:content-['—']"
              >
                {d}
              </li>
            ))}
          </ul>

          <p className="mb-8 text-sm text-stone">{t("timelineNote")}</p>

          <Button href={`/${locale}/contact?service=${slug}`}>
            {tp("getQuote")}
          </Button>

          {related.length > 0 ? (
            <div className="mt-16">
              <h2 className="h3 mb-6">{t("relatedWork")}</h2>
              <ul className="m-0 list-none space-y-3 p-0">
                {related.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/${locale}/work/${c.slug}`}
                      className="text-edge-teal"
                    >
                      {pick(c.title, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
