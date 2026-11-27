import type { MetadataRoute } from "next";
import { isTeaserMode } from "@/config/site";
import { getCaseStudies } from "@/lib/caseStudies";
import { absoluteUrl, localePath } from "@/lib/seo";

const LOCALES = ["en", "ar"] as const;

const STATIC_PATHS: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/work", priority: 0.9, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/websites", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/business-systems", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/mobile-apps", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/saas", priority: 0.8, changeFrequency: "monthly" },
  { path: "/studio", priority: 0.7, changeFrequency: "monthly" },
  { path: "/process", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

function languageAlternates(path: string) {
  return {
    en: absoluteUrl(localePath("en", path)),
    ar: absoluteUrl(localePath("ar", path)),
    "x-default": absoluteUrl(localePath("en", path)),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isTeaserMode() || process.env.VERCEL_ENV === "preview") return [];

  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const item of STATIC_PATHS) {
      entries.push({
        url: absoluteUrl(localePath(locale, item.path)),
        lastModified: now,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
        alternates: { languages: languageAlternates(item.path) },
      });
    }
  }

  // Portfolio pages (including labeled concept work) — primary crawlable content.
  const studies = await getCaseStudies();
  for (const study of studies) {
    const path = `/work/${study.slug}`;
    for (const locale of LOCALES) {
      entries.push({
        url: absoluteUrl(localePath(locale, path)),
        lastModified: now,
        changeFrequency: "monthly",
        priority: study.isPlaceholder ? 0.6 : 0.85,
        alternates: { languages: languageAlternates(path) },
      });
    }
  }

  return entries;
}
