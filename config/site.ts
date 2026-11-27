import en from "@/messages/en.json";
import ar from "@/messages/ar.json";

/** One toggle for the small "Concept" badge on dummy case studies (cards + case heroes). */
export const showConceptBadge = true;

/** Home packages strip — off until real price bands exist (B10). */
export const showPackages = false;

/** Prefer explicit SITE_URL, then Vercel production host, then custom domain. */
function resolveSiteUrl() {
  const explicit =
    process.env.SITE_URL?.trim() || process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  }

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  }

  return "https://izmeelstudio.com";
}

export const siteConfig = {
  name: "Izmeel Studio",
  nameAr: "إزميل ستوديو",
  tagline: "Precisely carved, built to last.",
  taglineAr: "منحوتة بدقة، مبنية لتدوم",
  shortDescriptor:
    "Software studio for websites, business systems, mobile apps and SaaS. Saudi Arabia · Egypt.",
  description:
    "Izmeel Studio designs and builds websites, business systems, mobile apps and SaaS products for growing companies in Saudi Arabia and Egypt, in Arabic and English from day one.",
  handle: "@izmeel.studio",
  url: resolveSiteUrl(),
  mode: (process.env.NEXT_PUBLIC_SITE_MODE ?? "teaser") as "teaser" | "live",
  launchAt: process.env.LAUNCH_AT ?? "2026-12-17T20:30:00+03:00",
  showConceptBadge,
  showPackages,
  contact: {
    email: process.env.CONTACT_EMAIL ?? "hello@izmeelstudio.com",
    phone: process.env.CONTACT_PHONE ?? "+966508900221",
    phoneDisplay: "+966 50 890 0221",
    noReply: "no-reply@izmeelstudio.com",
    whatsappBase: () => {
      const phone = (process.env.CONTACT_PHONE ?? "+966508900221").replace(
        /\D/g,
        "",
      );
      return `https://wa.me/${phone}`;
    },
  },
  location: {
    city: "Riyadh",
    country: "Saudi Arabia",
    address: "Riyadh, Saudi Arabia",
    addressAr: "الرياض، المملكة العربية السعودية",
    mapsUrl: "https://maps.google.com/?q=Riyadh,Saudi+Arabia",
    hours: "Sun–Thu, 9:00–18:00 (KSA)",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/izmeelstudio",
    x: "",
    instagram: "https://www.instagram.com/izmeel.studio/",
    facebook: "https://facebook.com/izmeelstudio",
  },
  legal: {
    crNumber: "",
    vatNumber: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export function whatsappUrl(locale: "en" | "ar" = "en") {
  const text = (locale === "ar" ? ar : en).whatsapp.prefill;
  return `${siteConfig.contact.whatsappBase()}?text=${encodeURIComponent(text)}`;
}

export function isTeaserMode() {
  if (siteConfig.mode === "teaser") return true;
  if (siteConfig.mode === "live") return false;
  const launch = Date.parse(siteConfig.launchAt);
  if (!Number.isNaN(launch)) {
    return Date.now() < launch;
  }
  return false;
}

/** Hide empty / placeholder config values from the live page. */
export function isLiveValue(value: string | undefined | null): value is string {
  if (!value) return false;
  const v = value.trim();
  if (!v) return false;
  if (/^\[PLACEHOLDER/i.test(v)) return false;
  if (/\[PLACEHOLDER\]/i.test(v)) return false;
  return true;
}
