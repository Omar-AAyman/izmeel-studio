import type { MetadataRoute } from "next";
import { siteConfig, isTeaserMode } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  if (isTeaserMode()) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/studio", "/api"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
