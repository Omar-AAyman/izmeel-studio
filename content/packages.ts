export type Package = {
  slug: "website" | "business-system" | "mobile-app" | "saas-mvp";
  serviceSlug: string;
  /** null → "Quoted after a short call" until real figures from client */
  priceFromSAR: number | null;
  priceFromEGP: number | null;
  /** Display string; null → "Typical timeline confirmed in your scope" */
  timelineWeeks: string | null;
};

/** Typical starting points — prices/timelines confirmed with client before launch. */
export const packages: Package[] = [
  {
    slug: "website",
    serviceSlug: "websites",
    priceFromSAR: null,
    priceFromEGP: null,
    timelineWeeks: null,
  },
  {
    slug: "business-system",
    serviceSlug: "business-systems",
    priceFromSAR: null,
    priceFromEGP: null,
    timelineWeeks: null,
  },
  {
    slug: "mobile-app",
    serviceSlug: "mobile-apps",
    priceFromSAR: null,
    priceFromEGP: null,
    timelineWeeks: null,
  },
  {
    slug: "saas-mvp",
    serviceSlug: "saas",
    priceFromSAR: null,
    priceFromEGP: null,
    timelineWeeks: null,
  },
];
