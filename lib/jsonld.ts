import { siteConfig } from "@/config/site";
import { absoluteUrl, localePath } from "@/lib/seo";
import { pick, type CaseStudy } from "@/content/case-studies.dummy";

function sameAs() {
  return [
    siteConfig.social.linkedin,
    siteConfig.social.instagram,
    siteConfig.social.facebook,
    siteConfig.social.x,
  ].filter(Boolean);
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.nameAr,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/mark.svg"),
    },
    image: absoluteUrl("/og/og-en.png"),
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressCountry: "SA",
    },
    sameAs: sameAs(),
    areaServed: [
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "Egypt" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      availableLanguage: ["en", "ar"],
      areaServed: ["SA", "EG"],
    },
    knowsAbout: [
      "Websites",
      "Business systems",
      "ERP",
      "Mobile apps",
      "SaaS",
      "Arabic UX",
      "RTL design",
    ],
  };
}

export function websiteJsonLd(locale: string) {
  const url = absoluteUrl(localePath(locale));
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    alternateName: siteConfig.nameAr,
    description: siteConfig.description,
    inLanguage: ["en", "ar"],
    publisher: { "@id": `${siteConfig.url}/#organization` },
    potentialAction: {
      "@type": "CommunicateAction",
      target: absoluteUrl(localePath(locale, "/contact")),
    },
    mainEntity: {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      inLanguage: locale === "ar" ? "ar" : "en",
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
  locale: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localePath(locale, item.path)),
    })),
  };
}

export function serviceJsonLd(input: {
  locale: string;
  slug: string;
  name: string;
  description: string;
}) {
  const path = `/services/${input.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(localePath(input.locale, path)),
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: ["SA", "EG"],
    availableLanguage: ["en", "ar"],
    serviceType: input.name,
  };
}

export function caseStudyJsonLd(study: CaseStudy, locale: string) {
  const title = pick(study.title, locale);
  const description = pick(study.problem, locale)[0];
  const url = absoluteUrl(localePath(locale, `/work/${study.slug}`));
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    headline: title,
    description,
    url,
    inLanguage: locale === "ar" ? "ar" : "en",
    dateCreated: `${study.year}-01-01`,
    image: absoluteUrl(study.media.poster || study.media.heroMock),
    creator: { "@id": `${siteConfig.url}/#organization` },
    about: study.services,
    keywords: pick(study.tags, locale).join(", "),
    ...(study.isPlaceholder
      ? {
          creativeWorkStatus: "Concept",
          disambiguatingDescription:
            locale === "ar"
              ? "مشروع مفهومي توضيحي. العميل تخيّلي؛ التصميم وطريقة البناء من إزميل."
              : "Concept project. The client is fictional; the design and build approach are ours.",
        }
      : {}),
  };
}
