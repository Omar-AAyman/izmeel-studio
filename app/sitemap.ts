import type { MetadataRoute } from "next";
import { siteConfig, isTeaserMode } from "@/config/site";
import { getCaseStudies } from "@/content/case-studies.dummy";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isTeaserMode()) return [];

  const base = siteConfig.url;
  const locales = ["en", "ar"] as const;
  const paths = [
    "",
    "/work",
    "/services",
    "/services/websites",
    "/services/business-systems",
    "/services/mobile-apps",
    "/services/saas",
    "/studio",
    "/process",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of paths) {
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(),
        alternates: {
          languages: {
            en: `${base}/en${path}`,
            ar: `${base}/ar${path}`,
          },
        },
      });
    }
  }

  // Real case studies only — exclude isPlaceholder
  for (const study of getCaseStudies().filter((c) => !c.isPlaceholder)) {
    for (const locale of locales) {
      entries.push({
        url: `${base}/${locale}/work/${study.slug}`,
        lastModified: new Date(),
      });
    }
  }

  return entries;
}
