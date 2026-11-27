"use client";

import { useTranslations, useLocale } from "next-intl";
import { packages } from "@/content/packages";
import { Button } from "@/components/ui/Button";
import { formatNumber } from "@/lib/format";
import { SplitReveal } from "@/components/motion/SplitReveal";

export function Packages() {
  const t = useTranslations("packages");
  const locale = useLocale();

  return (
    <section data-scene="packages" className="section relative z-10" id="packages">
      <div className="container">
        <SplitReveal as="h2" className="h2 mb-4">
          {t("title")}
        </SplitReveal>
        <SplitReveal as="p" className="body-l mb-12 max-w-[60ch] text-secondary" delay={0.08}>
          {t("intro")}
        </SplitReveal>

        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
          {packages.map((pkg) => {
            const includes = t.raw(`includes.${pkg.slug}`) as string[];
            const priceLine =
              pkg.priceFromSAR == null && pkg.priceFromEGP == null
                ? t("quoted")
                : [
                    pkg.priceFromSAR != null
                      ? t("fromSAR", { price: formatNumber(pkg.priceFromSAR, locale) })
                      : null,
                    pkg.priceFromEGP != null
                      ? t("fromEGP", { price: formatNumber(pkg.priceFromEGP, locale) })
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" · ");
            return (
              <li
                key={pkg.slug}
                className="cut-frame flex flex-col bg-[color-mix(in_srgb,var(--marble)_4%,transparent)] p-6 md:p-8"
              >
                <h3 className="h3 mb-3">{t(`items.${pkg.slug}`)}</h3>
                <p className="mb-2 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums">
                  {priceLine}
                </p>
                <p className="label mb-6 text-stone">
                  {pkg.timelineWeeks ?? t("typicalTimeline")}
                </p>
                <ul className="mb-8 flex flex-1 list-none flex-col gap-2 p-0">
                  {includes.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-secondary before:me-2 before:text-edge-teal before:content-['—']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  href={`/${locale}/contact?service=${pkg.serviceSlug}`}
                  variant="secondary"
                  data-cursor="Quote"
                >
                  {t("getQuote")}
                </Button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
