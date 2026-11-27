# Placeholders

Every slot that needs real client content. Replace these before/at launch.
Empty or placeholder values are **hidden on the live page** (nothing is rendered); they are tracked here instead.

| # | Item | Where | Status / notes |
|---|---|---|---|
| 1 | Final logo SVGs | `public/brand/icon`, `public/brand/lockup` | **DONE from Drive**: icon master + horizontal/stacked dark and light. Arabic lockup still optional. |
| 2 | Client loader | `components/brand/Loader/` | **DONE from Drive**: official `izmeel-loader.css` + First Strike SVG. |
| 3 | Strike sound | n/a | **REMOVED**: the site has no sound (`SoundToggle`, `lib/sound.ts`, `public/brand/sounds/` deleted). |
| 4 | Favicon set | `public/` | **DONE from Drive**: favicon.ico, favicon.svg, apple-touch-icon.png. |
| 5 | Final GLB models | `public/models/` | TODO: `scene-high.glb`, `scene-medium.glb`; procedural stand-in until then (Phase 2). |
| 6 | Case-study covers and screens | `public/media/work/<slug>/` | **DONE**: `<name>-cover.webp`, `-screen-1.webp`, `-screen-2.webp` (1600×1000) for all 6 concepts, wired in `content/case-studies.dummy.ts` and rendered with `next/image`. |
| 7 | Service card posters | `public/media/services/svc-*.webp` | **DONE (placeholder)**: 800×500 WebP posters (≤ 17 KB) cut from the case-study covers. Cards render them through `LazyVideo` with no video source, so there is never a broken `<video src>`. Replace with dedicated posters when the loops are made. |
| 8 | Service video loops | `public/media/services/` | **TODO**: `svc-websites`, `svc-systems`, `svc-apps`, `svc-saas` as 8 s silent loops, MP4 (H.264, ≤ 1.2 MB) + WebM (VP9, ≤ 500 KB), 1600×1000 and 800×500. When the files exist, pass `srcMp4` / `srcWebm` to `LazyVideo` in `components/sections/Services.tsx`. |
| 9 | Hero fallback loop | `public/media/hero/` | **TODO**: `hero-strike` from `public/brand/motion/izmeel-logo-animation-1080x1080-alpha.webm`. |
| 10 | Work card hover loops | `public/media/work/<slug>/` | TODO (Phase 2): 6 s loops built from the screens. |
| 11 | Dummy case studies | `content/case-studies.dummy.ts` | Fictional clients, full EN + AR text, `isPlaceholder: true`, `noindex`, not in the sitemap. Replace with real projects. The "Concept" badge is controlled by one flag, `showConceptBadge` in `config/site.ts`. |
| 12 | Contact values | `config/site.ts` / env | **DONE**: `hello@izmeelstudio.com`, `+966 50 890 0221`, WhatsApp `wa.me/966508900221`. |
| 13 | Address + map | `config/site.ts` | **EMPTY** (hidden): district, street, postal code. City and country only until confirmed. |
| 14 | Working hours | `config/site.ts` | Sun–Thu, 9:00–18:00 (KSA). Confirm. |
| 15 | CR + VAT numbers | `config/site.ts` (`legal`) | **EMPTY** (hidden in the footer). |
| 16 | Social URLs | `config/site.ts` (`social`) | **EMPTY** (hidden): LinkedIn, X, Instagram, Facebook. |
| 17 | Package prices | `content/packages.ts` / CMS | **`null`** for every `priceFromSAR` / `priceFromEGP`. Cards show "Quoted after a short call" / "السعر بعد مكالمة قصيرة". No invented prices anywhere. |
| 18 | Package timelines | `content/packages.ts` | **TBD** (`null`). Cards show "Typical timeline confirmed in your scope" / "المدة تتحدد في نطاق العمل". |
| 19 | Budget bands | contact form | Options: "Not sure yet" / "I have a budget, let's discuss". Real SAR bands kept in code under `// TODO: real bands from client`. |
| 20 | VAT note | packages | Removed ("Prices exclude 15% VAT") until confirmed. |
| 21 | Discovery + support | process copy | **DONE**: 1–2 wk discovery / 30-day support. Confirm. |
| 22 | Response-time promise | CTA / contact | "within one working day". Confirm. |
| 23 | Regional integrations | Why-us | **DONE**: ZATCA, Mada, Apple Pay, STC Pay, Paymob / Fawry named. |
| 24 | Stats / testimonials | CMS | Hidden when empty; never fake. |
| 25 | Arabic translations | `messages/ar.json`, case studies | **DONE for UI** and all 6 case studies. A few service-detail strings (`app/[locale]/services/[slug]/page.tsx`) still carry `[AR]` / `[PLACEHOLDER]` and need real text. |
| 26 | Privacy + terms | pages | Stubs only; PDPL-aware legal text TODO. |
| 27 | GA4 ID | env | Consent decision pending. |
| 28 | Team / careers | Studio | Hidden by default; never the founder's name. |
| 29 | Teaser countdown | `LAUNCH_AT` | Default 20:30 Asia/Riyadh, 17 Dec 2026 (teaser 3–16 Dec). |
| 30 | Service FAQs | service detail | TODO: five per service. |
| 31 | Resend domain | Resend dashboard | **TODO (manual)**: verify `izmeelstudio.com` (SPF/DKIM DNS) and set `RESEND_API_KEY`. Not doable from code. |
| 32 | Sanity webhook | Sanity manage + env | **TODO**: set `SANITY_PROJECT_ID`, `SANITY_REVALIDATE_SECRET`; add webhook to `/api/revalidate` with header `x-sanity-webhook-secret`. |
| 33 | OG images | `public/og/og-en.png`, `og-ar.png` | **DONE**: wired in `generateMetadata` (+ twitter summary_large_image). Designed lockup assets from media round 3. |
