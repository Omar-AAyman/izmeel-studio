import type { MetadataRoute } from "next";
import { siteConfig, isTeaserMode } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Teaser + Vercel preview deployments stay out of the index.
  if (isTeaserMode() || process.env.VERCEL_ENV === "preview") {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Sanity CMS at /studio (public About page is /en/studio · /ar/studio)
      disallow: ["/studio", "/api/", "/hero-poster-capture"],
    },
    sitemap: `${siteConfig.url.replace(/\/$/, "")}/sitemap.xml`,
    host: siteConfig.url.replace(/\/$/, ""),
  };
}
