import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Logo } from "@/components/brand/Logo";
import { siteConfig, whatsappUrl, isLiveValue } from "@/config/site";
import { ReduceMotionToggle } from "@/components/ui/ReduceMotionToggle";
import { LangSwitch } from "@/components/ui/LangSwitch";

type FooterProps = {
  locale: string;
};

export async function Footer({ locale }: FooterProps) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tSvc = await getTranslations({ locale, namespace: "services.items" });

  const services = [
    { slug: "websites", label: tSvc("websites.title") },
    { slug: "business-systems", label: tSvc("business-systems.title") },
    { slug: "mobile-apps", label: tSvc("mobile-apps.title") },
    { slug: "saas", label: tSvc("saas.title") },
  ] as const;

  const social = [
    { label: "LinkedIn", href: siteConfig.social.linkedin },
    { label: "Instagram", href: siteConfig.social.instagram },
    { label: "Facebook", href: siteConfig.social.facebook },
  ].filter((s) => isLiveValue(s.href));

  return (
    <footer className="relative z-10 section border-t border-[color-mix(in_srgb,var(--marble)_8%,transparent)]">
      <div className="container">
        <div className="mb-12">
          <Logo locale={locale} />
          <p className="mt-4 max-w-md text-secondary body-l">{t("tagline")}</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="label mb-4">{t("services")}</p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${locale}/services/${s.slug}`}
                    className="text-marble no-underline hover:text-edge-teal"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-4">{t("studio")}</p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {(
                [
                  ["work", tNav("work")],
                  ["process", tNav("process")],
                  ["studio", tNav("studio")],
                  ["contact", tNav("contact")],
                ] as const
              ).map(([slug, label]) => (
                <li key={slug}>
                  <Link
                    href={`/${locale}/${slug}`}
                    className="text-marble no-underline hover:text-edge-teal"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-4">{t("contact")}</p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              <li>
                <a
                  href={whatsappUrl(locale as "en" | "ar")}
                  className="text-marble no-underline hover:text-edge-teal"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-marble no-underline hover:text-edge-teal"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="text-secondary">{t("location")}</li>
            </ul>
          </div>

          {social.length > 0 ? (
            <div>
              <p className="label mb-4">{t("social")}</p>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      className="text-marble no-underline hover:text-edge-teal"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[color-mix(in_srgb,var(--marble)_8%,transparent)] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="label m-0">{t("rights")}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={`/${locale}/privacy`}
              className="label no-underline hover:text-edge-teal"
            >
              {t("privacy")}
            </Link>
            <Link
              href={`/${locale}/terms`}
              className="label no-underline hover:text-edge-teal"
            >
              {t("terms")}
            </Link>
            <LangSwitch />
            <ReduceMotionToggle label={t("reduceMotion")} />
            <a href="#top" className="label no-underline hover:text-edge-teal">
              {t("backToTop")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
