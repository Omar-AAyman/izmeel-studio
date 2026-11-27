import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/** Tags the site actually uses. Anything else in a request is ignored. */
const KNOWN_TAGS = ["case-studies", "site-settings"] as const;
type KnownTag = (typeof KNOWN_TAGS)[number];

const LOCALES = ["en", "ar"] as const;
const MAX_PATHS = 20;

/** Sanity document `_type` → cache tags to refresh. */
const TYPE_TO_TAGS: Record<string, KnownTag[]> = {
  caseStudy: ["case-studies"],
  siteSettings: ["site-settings"],
};

function secretMatches(provided: string | null, expected: string | undefined) {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function isKnownTag(value: unknown): value is KnownTag {
  return typeof value === "string" && (KNOWN_TAGS as readonly string[]).includes(value);
}

function isSafePath(value: unknown): value is string {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") && value.length <= 200;
}

type Body = {
  tags?: unknown;
  paths?: unknown;
  /** Sanity webhook payload fields (projection: `{_type, "slug": slug.current}`). */
  _type?: unknown;
  slug?: unknown;
};

export async function POST(request: NextRequest) {
  const expected = process.env.SANITY_REVALIDATE_SECRET;
  if (!secretMatches(request.headers.get("x-sanity-webhook-secret"), expected)) {
    return NextResponse.json({ revalidated: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: Body = {};
  try {
    const raw = await request.text();
    if (raw) body = JSON.parse(raw) as Body;
  } catch {
    return NextResponse.json({ revalidated: false, error: "Invalid JSON" }, { status: 400 });
  }

  const tags = new Set<KnownTag>();
  const paths = new Set<string>();

  if (Array.isArray(body.tags)) {
    for (const t of body.tags) if (isKnownTag(t)) tags.add(t);
  }
  if (Array.isArray(body.paths)) {
    for (const p of body.paths) if (isSafePath(p)) paths.add(p);
  }

  // Sanity webhook payload: map document type (and slug) to tags and paths.
  if (typeof body._type === "string") {
    for (const t of TYPE_TO_TAGS[body._type] ?? []) tags.add(t);
    if (body._type === "caseStudy") {
      for (const locale of LOCALES) {
        paths.add(`/${locale}`);
        paths.add(`/${locale}/work`);
        const slug =
          typeof body.slug === "string"
            ? body.slug
            : typeof (body.slug as { current?: unknown } | undefined)?.current === "string"
              ? ((body.slug as { current: string }).current)
              : null;
        if (slug && /^[a-z0-9-]+$/i.test(slug)) paths.add(`/${locale}/work/${slug}`);
      }
    }
    if (body._type === "siteSettings") {
      for (const locale of LOCALES) paths.add(`/${locale}`);
    }
  }

  // Nothing specific requested: refresh everything we know about.
  if (tags.size === 0 && paths.size === 0) {
    for (const t of KNOWN_TAGS) tags.add(t);
  }

  for (const tag of tags) revalidateTag(tag, "max");
  for (const path of [...paths].slice(0, MAX_PATHS)) revalidatePath(path);

  return NextResponse.json({
    revalidated: true,
    tags: [...tags],
    paths: [...paths].slice(0, MAX_PATHS),
  });
}
