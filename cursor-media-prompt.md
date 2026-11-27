# Izmeel: media wiring (round 3)

Unpack `izmeel-media-round3.tgz` at the project root. It adds only new files under `public/media/services/`, `public/media/work/<slug>/`, `public/og/` and `content/media-blur.ts`, and overwrites nothing. Don't generate, rename or recompress any media. Don't add stock photos or icons.

## 1. Services deck (§3.3): replaces the case loops in B5
Each card's 16:10 media slot gets its own loop. All loops are 1152×720, 5.9 s, seamless (ping-pong), and silent.

| Card | Files (`/media/services/`) | alt EN | alt AR |
|---|---|---|---|
| 01 Websites | `svc-websites.webm`, `.mp4`, `-poster.webp` | A real-estate listings website open on a laptop in a sunlit office | موقع عقارات مفتوح على لابتوب في مكتب مشمس |
| 02 Business systems & ERP | `svc-business-systems.*` | A stock and sales dashboard on a laptop in a building-materials warehouse, with a printed e-invoice beside it | لوحة مخزون ومبيعات على لابتوب في مستودع مواد بناء، وبجانبها فاتورة إلكترونية مطبوعة |
| 03 Mobile apps | `svc-mobile-apps.*` | A driver's hand holding a phone showing a delivery confirmation screen, with vans behind | يد مندوب تمسك جوالاً يعرض شاشة تأكيد التسليم، وخلفه سيارات التوصيل |
| 04 SaaS | `svc-saas.*` | A subscription revenue dashboard on a monitor in a startup office at night | لوحة إيرادات الاشتراكات على شاشة في مكتب شركة ناشئة ليلاً |

Use `LazyVideo` for all four:
- `<video muted playsInline loop preload="none" poster=… aria-label={alt}>` with sources in the order `webm`, then `mp4`. Set the `muted` property in JS too, for iOS. No `controls`, no audio track.
- Play only while the element is ≥ 50% in view (IntersectionObserver) **and** it is the active card (desktop pin). Pause otherwise, and pause on `visibilitychange` hidden.
- With `prefers-reduced-motion: reduce`, the footer "Reduce motion" toggle, or `navigator.connection.saveData`: render the poster as `next/image` only and never attach sources.
- Poster: `next/image` `fill` with `sizes="(min-width:1024px) 700px, 100vw"`, `placeholder="blur"` and `blurDataURL={mediaBlur["/media/services/svc-<id>-poster.webp"]}`. It stays visible until the video's `playing` event, then crossfades over 200 ms.
- The 25° deck clip-path and the `scale/brightness` scrub apply to the `[data-media]` wrapper, not the `<video>`.
- The Work gallery keeps `/media/work-loops/<slug>` (the product UI loops). Don't swap those.

## 2. Case-study pages: one "in context" image each
Add it as the **third** gallery image (after screen-1 and screen-2), at 1600×1000 (16:10), with `next/image`, `sizes="(min-width:1024px) 1100px, 100vw"`, lazy loading, and `placeholder="blur"` from `mediaBlur`. Caption: "Concept, shown in context" / "مفهوم، معروض في سياقه".

| Slug | File | alt EN | alt AR |
|---|---|---|---|
| concept-alwaha-real-estate | `/media/work/concept-alwaha-real-estate/alwaha-context.webp` | Alwaha listings site on a laptop beside a villa model | موقع الواحة للعقارات على لابتوب بجانب مجسّم فيلا |
| concept-rawasi-materials | `/media/work/concept-rawasi-materials/rawasi-context.webp` | Rawasi stock dashboard on a laptop in a warehouse | لوحة مخزون رواسي على لابتوب في المستودع |
| concept-masar-logistics | `/media/work/concept-masar-logistics/masar-context.webp` | Masar driver app confirming a delivery | تطبيق مسار للمناديب أثناء تأكيد تسليم |
| concept-daftar | `/media/work/concept-daftar/daftar-context.webp` | Daftar admin console showing monthly recurring revenue | لوحة إدارة دفتر تعرض الإيراد الشهري المتكرر |
| concept-nakheel-dental | `/media/work/concept-nakheel-dental/nakheel-context.webp` | Nakheel chair timeline on the clinic reception screen | جدول كراسي نخيل على شاشة استقبال العيادة |
| concept-tamr-coffee | `/media/work/concept-tamr-coffee/tamr-context.webp` | Tamr online store on a laptop in a coffee roastery | متجر تمر الإلكتروني على لابتوب في محمصة قهوة |

The covers stay the existing `-cover.webp` files. Don't use the context images as covers or in the homepage gallery.

## 3. Share images (Confirmed §6)
`/og/og-en.png` and `/og/og-ar.png`, 1200×630, flat Obsidian, official lockup, real fonts (`.jpg` copies are included as a fallback).
- In `app/[locale]/layout.tsx` `generateMetadata`: `openGraph.images = [{url:`/og/og-${locale}.png`, width:1200, height:630, alt}]` and `twitter: {card:"summary_large_image", images:[same]}`. Set `metadataBase` to the site origin from env.
- alt EN: "Izmeel Studio. Precisely carved, built to last." AR: "إزميل ستوديو. منحوتة بدقة، مبنية لتدوم"
- Remove any reference to the Facebook cover as an OG image.

## 4. Deliberately NOT media (build in code, don't ask for images)
- Hero: the R3F scene and the official logo-animation fallback, nothing else.
- Who it's for (§3.2): the before/after sides are HTML/SVG mocks (an Excel-like grid, a chat list, a lead sheet vs dashboards) with real EN/AR text, so they align pixel-for-pixel under the Draggable divider.
- Process, Why us, CTA, Contact, Footer: type, SVG and motion only. No photos of people anywhere.

## 5. Checks (report each)
1. `npm run build` passes, and there are 0 console errors on `/en` and `/ar`.
2. `ls public/media/services public/og public/media/work/*/*-context.webp` lists all the files above; `git status` shows no modified existing media.
3. DevTools Network on desktop `/en`: no service video bytes load before the Services section is near; only the active card's video is playing (`!v.paused`); scrolling away pauses it.
4. Reduced motion on (OS and the footer toggle) and Save-Data emulated: zero `.mp4`/`.webm` requests; posters are shown.
5. iOS Safari (or WebKit in Playwright): the videos autoplay inline, muted, with no fullscreen.
6. Lighthouse mobile on `/en`: no LCP regression vs before; no CLS from the media (every slot has a fixed 16:10 aspect box).
7. `/ar`: alt text is Arabic; the media isn't mirrored (no `scaleX(-1)` on images or videos).
8. Open the OG URLs, then check `curl -s localhost:3000/ar | rg og:image` → `og-ar.png` (and `og-en.png` on /en).
9. Screenshots: the Services deck at each of the 4 labels (desktop), mobile Services, and one case-study page with the context image, in EN and AR.
