/**
 * Case-study data source. Tries Sanity first (tagged `case-studies` so
 * /api/revalidate can refresh it) and falls back to the local dummy content.
 * The site never depends on Sanity: with no env, or on any error, the dummy
 * content is returned.
 */

import { createClient } from "@sanity/client";
import {
  dummyCaseStudies,
  type CaseStudy,
} from "@/content/case-studies.dummy";

export const CASE_STUDIES_TAG = "case-studies";

const QUERY = `*[_type == "caseStudy" && defined(slug.current)]{
  ...,
  "slug": slug.current
} | order(order asc)`;

function sortByOrder(list: CaseStudy[]) {
  return [...list].sort((a, b) => a.order - b.order);
}

/** Sanity docs are only trusted when they carry the full shape the pages render. */
function isRenderable(doc: Partial<CaseStudy> | null | undefined): doc is CaseStudy {
  return Boolean(
    doc &&
      typeof doc.slug === "string" &&
      doc.title?.en &&
      doc.title?.ar &&
      doc.client?.name &&
      doc.problem &&
      doc.built?.features &&
      doc.built?.screens &&
      doc.media?.heroMock &&
      doc.media?.gallery &&
      Array.isArray(doc.services),
  );
}

async function fetchFromSanity(): Promise<CaseStudy[] | null> {
  const projectId = process.env.SANITY_PROJECT_ID;
  if (!projectId) return null;

  try {
    const client = createClient({
      projectId,
      dataset: process.env.SANITY_DATASET || "production",
      apiVersion: "2025-01-01",
      useCdn: true,
      token: process.env.SANITY_API_TOKEN || undefined,
    });
    const docs = await client.fetch<Partial<CaseStudy>[]>(
      QUERY,
      {},
      { next: { tags: [CASE_STUDIES_TAG] } },
    );
    const valid = (docs ?? []).filter(isRenderable);
    return valid.length > 0 ? sortByOrder(valid) : null;
  } catch (error) {
    console.warn("[sanity] case studies fetch failed, using dummy content", error);
    return null;
  }
}

/** Sanity first, dummy content as the fallback. */
export async function getCaseStudies(featuredOnly = false): Promise<CaseStudy[]> {
  const list = (await fetchFromSanity()) ?? sortByOrder(dummyCaseStudies);
  return featuredOnly ? list.filter((c) => c.featured) : list;
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | undefined> {
  return (await getCaseStudies()).find((c) => c.slug === slug);
}
