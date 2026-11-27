# Izmeel Studio website

Premium marketing site for [izmeelstudio.com](https://izmeelstudio.com). Built from the launch brief: Next.js App Router, next-intl (EN/AR), brand tokens, contact API, teaser/live mode, and a progressive WebGL layer.

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → redirects to `/en`.

## Env

| Variable | Purpose |
|---|---|
| `SITE_URL` | Canonical origin |
| `NEXT_PUBLIC_SITE_MODE` | `teaser` \| `live` |
| `LAUNCH_AT` | ISO datetime for auto flip (Asia/Riyadh) |
| `CONTACT_EMAIL` / `CONTACT_PHONE` | Single source for contact (never hard-code elsewhere) |
| `SANITY_PROJECT_ID` / `SANITY_DATASET` / `SANITY_API_TOKEN` | Optional. Without a project ID the site uses `content/case-studies.dummy.ts` |
| `SANITY_REVALIDATE_SECRET` | Shared secret for `POST /api/revalidate` (header `x-sanity-webhook-secret`) |
| Resend / Turnstile / Upstash | Optional until wired |

Local `.env.local` defaults to `live` so the full site is visible while building. Production launch uses `teaser` until 17 Dec 2026 (20:30 Asia/Riyadh).

## Scripts

- `npm run dev` — Turbopack dev server
- `npm run build` / `npm start` — production
- `npm run lint` — ESLint
- `npm run test:e2e` / `test:a11y` — Playwright (when specs added)

## Content

- UI strings: `messages/en.json`, `messages/ar.json`
- Dummy case studies: `content/case-studies.dummy.ts` (`isPlaceholder: true`)
- Packages: `content/packages.ts`
- Site config: `config/site.ts`
- Full placeholder register: `PLACEHOLDERS.md`

## Sanity revalidation + Resend

- Sanity webhook: `POST https://izmeelstudio.com/api/revalidate`, header `x-sanity-webhook-secret: $SANITY_REVALIDATE_SECRET`. Body can be `{ "tags": ["case-studies"], "paths": ["/en/work"] }` or a Sanity projection like `{ "_type": _type, "slug": slug.current }`. Known tags: `case-studies`, `site-settings`.
- Case studies load through `lib/caseStudies.ts` (Sanity first, dummy fallback).
- **Resend:** the sending domain `izmeelstudio.com` must be verified in the Resend dashboard (add the SPF/DKIM DNS records it shows). This cannot be done from code; contact emails will not deliver from `@izmeelstudio.com` until it is verified.
- Manual device QA: `QA-DEVICE.md`.

## Brand rules (non-negotiable)

Palette only: Obsidian, Chisel Teal, Edge Teal, Slate, Stone, Marble (+ Teal Deep for links on Marble). No gradients. Fonts: Space Grotesk, Inter, IBM Plex Sans Arabic. Every cut at 25°. Founder personal name must never appear. See the brief.

## Deploy

Vercel. Set env vars, point domain to `izmeelstudio.com`. Ship in teaser mode until launch day, then set `NEXT_PUBLIC_SITE_MODE=live`.
