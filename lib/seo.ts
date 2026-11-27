import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Absolute site origin without trailing slash. */
export function getSiteUrl() {
  return siteConfig.url.replace(/\/$/, "");
}

/** Locale-prefixed path, e.g. localePath("ar", "/work") → "/ar/work". */
export function localePath(locale: string, path = "") {
  const clean = path.replace(/\/$/, "");
  const suffix =
    !clean || clean === "/"
      ? ""
      : clean.startsWith("/")
        ? clean
        : `/${clean}`;
  return `/${locale}${suffix}`;
}

export function absoluteUrl(path = "") {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

type OgImage = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

type PageMetaInput = {
  locale: string;
  /** Path without locale, e.g. "" | "/work" | "/work/slug". */
  path?: string;
  title: string;
  description: string;
  images?: OgImage[];
  noIndex?: boolean;
  type?: "website" | "article";
};

/** Shared canonical / hreflang / Open Graph / Twitter for every public page. */
export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  images,
  noIndex = false,
  type = "website",
}: PageMetaInput): Metadata {
  const localPath = localePath(locale, path);
  const url = absoluteUrl(localPath);
  const en = absoluteUrl(localePath("en", path));
  const ar = absoluteUrl(localePath("ar", path));
  const defaultOg: OgImage = {
    url: `/og/og-${locale === "ar" ? "ar" : "en"}.png`,
    width: 1200,
    height: 630,
    alt: locale === "ar" ? siteConfig.taglineAr : siteConfig.tagline,
  };
  const ogImages = images?.length ? images : [defaultOg];
  const twitterImage = ogImages[0]?.url;

  return {
    title,
    description,
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        en,
        ar,
        "x-default": en,
      },
    },
    openGraph: {
      type,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: twitterImage ? [twitterImage] : undefined,
    },
  };
}
