import fs from "node:fs";
import path from "node:path";
import { getLocale } from "next-intl/server";
import { pick, shouldShowConceptBadge } from "@/content/case-studies.dummy";
import { getCaseStudies } from "@/lib/caseStudies";
import { WorkGallery, type WorkCardData } from "@/components/sections/WorkGallery";

/** `/media/work-loops/<slug>.mp4|webm` + `-poster.webp`, only when the files exist (no broken src). */
function findLoop(slug: string): WorkCardData["loop"] {
  const exists = (rel: string) => fs.existsSync(path.join(process.cwd(), "public", rel));
  const base = `/media/work-loops/${slug}`;
  const mp4 = `${base}.mp4`;
  const webm = `${base}.webm`;
  const poster = `${base}-poster.webp`;
  if (!exists(poster)) return undefined;
  return {
    poster,
    mp4: exists(mp4) ? mp4 : undefined,
    webm: exists(webm) ? webm : undefined,
  };
}

/** Home "Selected work": all case studies (6 dummy), resolved for the locale, rendered by WorkGallery. */
export async function Work() {
  const locale = await getLocale();
  const studies = await getCaseStudies();

  const cards: WorkCardData[] = studies.map((study) => {
    const metric = study.metrics[0];
    return {
      slug: study.slug,
      title: pick(study.title, locale),
      clientType: pick(study.client.type, locale),
      result: metric ? `${pick(metric.value, locale)} · ${pick(metric.label, locale)}` : "",
      tags: pick(study.tags, locale).slice(0, 3),
      cover: study.media.heroMock,
      poster: study.media.poster,
      loop: findLoop(study.slug),
      concept: shouldShowConceptBadge(study),
    };
  });

  return <WorkGallery studies={cards} locale={locale} />;
}
