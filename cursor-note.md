# Case-study media v6: notes for Cursor

Unzip `izmeel-case-media-v6.zip` in the project root. It overwrites files with the **same names and sizes**, so no path or code change is needed for the images themselves.

## What changed (30 media files + media-blur.ts)
- `public/media/work/<slug>/<name>-screen-1.webp`, `-screen-2.webp`: 12 new product screens, 1600×1000 (same size as before), same UI family as the v5 covers.
- `public/media/work/<slug>/<name>-context.webp`: 6 context stills, same photos, with the old screen UI replaced by the v5 UI. 1600×1000.
- `public/media/services/svc-{websites,business-systems,mobile-apps,saas}.mp4|.webm|-poster.webp`: same scenes, same 1152×720 size, same 5.92 s / 142 frames. The screen now shows the v5 UI (Al-Waha listings, Rawasi dashboard, Masar proof of delivery, Daftar subscriptions).
- `content/media-blur.ts`: built from the v5 file (22 entries): 12 new screen entries added and 10 updated (6 context stills, 4 service posters), 34 entries in total.

## Merge note for `content/media-blur.ts`
If your project's `media-blur.ts` has diverged from the v5 one (entries you added yourself), **merge**: keep your extra keys and take every key from the zip file for the paths listed above. Don't drop the 6 `-cover.webp` and 6 `work-loops/*-poster.webp` entries from v5.

## Captions
No caption or alt changes are needed. Every new screen shows exactly what its existing EN/AR caption and alt describe in `content/case-studies.dummy.ts`:
- nakheel 1: reception chair timeline (booked, reminders sent, no-shows) · 2: patient app, Arabic reminder with confirm/reschedule + treatment plan and visit history (Arabic is fusha)
- rawasi 1: tax e-invoice with VAT, QR and "Reported to ZATCA" · 2: approvals queue (purchase orders, transfers, discounts, returns)
- masar 1: driver "Delivery confirmed" (photo + signature) + customer tracking link ("About 11 min, 2 stops away") · 2: 30-day dispatch report (deliveries per driver, on-time, calls)
- daftar 1: pricing page, Starter / Growth / Business, "Cancel any month" · 2: overview with monthly revenue, active shops, trial to paid, revenue chart
- alwaha 1: map search (Al Shati, Jeddah) with price markers · 2: CRM lead pipeline, new lead to closed, with source and next step
- tamr 1: subscription builder (coffee, grind, interval, skip/pause/cancel) · 2: wholesale portal for a café (usual order, its prices, subtotal, recent deliveries)

## Layout suggestion: case-page gallery (`app/[locale]/work/[slug]/page.tsx`, the `md:grid-cols-2` gallery)
Right now the two screens sit side by side at ~50vw inside a slate `CutFrame`, so each 1600×1000 screen renders around 560px wide and the UI text gets tiny. Suggested change:
1. **Full-width, one per row**: screen-1, then screen-2, then the context image. Each figure takes the container width (max ~1100px), `sizes="(min-width:1280px) 1100px, 100vw"`, with the caption **under** the image in `text-sm text-secondary`, max 68ch.
2. Optional rhythm on desktop (≥1024px): alternate the caption side, with the image at 8/12 columns and the caption at 4/12, vertically centred; swap sides on the next row. In RTL this mirrors automatically if you use logical classes (`ms-`/`me-`, `order-`).
3. Change the frame background from `bg-slate` to `bg-stone` (or no background). The images already have their own Marble/Stone plate, and a dark slate box around a light plate makes the screen look smaller and muddier.
4. Keep `aspect-[16/10]` and `object-cover`. Don't crop more: the critical UI sits inside the centre 90%, which is safe for the 25° CutFrame corner.
5. Use `placeholder="blur"` with `mediaBlur[src]` on all three gallery images.
6. On mobile, keep the single column, which is already how it renders.

Verify: `/en/work/concept-tamr-coffee` and `/ar/work/concept-tamr-coffee` at 1440 wide, with each screen rendering ≥ 1000px wide and the captions readable under each image.
