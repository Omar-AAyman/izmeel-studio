# Izmeel Studio, round 3: bug fixes + redesigned experience

Read this file completely before coding. It replaces `cursor-fix-prompt.md` and `site-prompt.md` (delete both from the repo root; they contain the old domain and old ideas). The brand rules stay as they are: palette only, flat Obsidian, Space Grotesk / Inter / IBM Plex Sans Arabic, 25° system, official logo files only, no founder name, no sound, "Concept" badge + noindex on dummy case studies.

Work in three phases (A → B → C). After each phase, stop and reply with: build/tsc/lint output, the click spec result, and the screenshots listed in "Acceptance" for that phase.

---

## 0. Assets (drop in first)
Unpack `izmeel-assets-round3.tgz` in the project root (Omar gives you the file). It adds:
- `public/brand/icon|lockup|app-icon|social`: official icons and lockups. Use them for the header, footer, OG and manifest. Never redraw the mark.
- `public/brand/motion/izmeel-logo-animation-*.mp4|webm` + posters: the official logo animation (silent).
- `public/media/work-loops/<slug>.mp4|webm|-poster.webp`: one 10 s silent preview loop per case study.
- `app-icons/*`: copy into `app/` as `favicon.ico`, `icon.svg`, `apple-icon.png`.
- `reference/izmeel-logo-animation.html`: the exact beat timings of the logo animation (reference only, don't ship).

## 1. Bugs to fix (Phase A)
| # | Bug | Where | Fix | Check |
|---|---|---|---|---|
| B1 | Mobile page is 401 px wide on 390 px; Arabic is clipped on the right, the page wiggles sideways | `components/motion/SplitReveal.tsx:41-43` (x offset ±10.9 px on unrevealed text), `styles/globals.css:52` (clip on body only) | Reveals move on **y or masks only**, never x. Add `html{overflow-x:clip}` | `scrollWidth === innerWidth` on every route, EN + AR, at 390 and 1440 |
| B2 | Menu button shows the words "OPEN MEN(U)" | `components/layout/Header.tsx:122-131` | 44×44 icon button (2 bars offset at 25°, MorphSVG to ×), `aria-label` = openMenu/closeMenu | Screenshot of the 390 header, EN + AR |
| B3 | The 3D slab sits behind copy in every section; fake shadow blob | `components/three/SceneCanvas.tsx:92-135`, `Block.tsx` section positions | **Delete the global canvas from the layout.** 3D lives only inside the hero visual cell (section 3.1) | No canvas outside `#top` (`document.querySelectorAll('canvas').length` is 0 after the hero) |
| B4 | The mark renders as a flat grey plate | `Block.tsx:13` no bevel; ACES tone mapping greys out Marble | Rebuild to the model spec (3.1) | Lit front face samples ≥ #EDEAE3 in a screenshot |
| B5 | No video anywhere | `Services.tsx:46` passes only `poster` | Wire `LazyVideo` with the provided loops (services use the matching case loop: websites → alwaha, systems → rawasi, apps → masar, saas → daftar) | Videos play when ≥ 50% visible and pause off-screen; none autoplay with reduced motion or Save-Data |
| B6 | An empty submit hits the API (400) and shows the generic error | `components/sections/ContactForm.tsx` | Validate on the client with the same zod schema; per-field messages EN/AR; focus the first invalid field; call the API only if valid | Empty submit: 0 requests, 3 field errors shown |
| B7 | LCP 3.1 s | home | H1 is the LCP element; preload the 2 Latin display weights + Arabic 500; load R3F after `requestIdleCallback`; `priority` only on the hero poster | Lighthouse mobile LCP ≤ 2.0 s, Perf ≥ 90 |
| B8 | The language switch is one tiny "ع" | `components/ui/LangSwitch.tsx` | Label "العربية" on EN, "English" on AR, `hreflang`, ≥ 44 px target | Visual |
| B9 | Social placeholders; address | `config/site.ts`, footer, contact, JSON-LD `sameAs` | Instagram https://www.instagram.com/izmeel.studio/ , Facebook https://facebook.com/izmeelstudio , LinkedIn https://www.linkedin.com/company/izmeelstudio . Address = "Riyadh, Saudi Arabia" / "الرياض، المملكة العربية السعودية" only. No CR/VAT rows at all | grep HTML: 3 social links, no "CR"/"VAT" |
| B10 | Packages section: 4 identical "Quoted after a short call" cards | `components/sections/Packages.tsx` on home | Hide from home behind `showPackages=false` in `config/site.ts`; keep "Get a quote" on service cards and service pages | Home has no Packages section |

---

## 2. Motion system (applies everywhere)
**Principle: motion explains, text stays still.** Scrubbed motion is only for visuals (SVG, images, video, 3D). Text reveals once and then never moves while it's being read. Every animation below has a "why"; anything without one gets deleted.

- **Plugins** (all free in gsap 3.15, already installed). Register them once in `lib/gsap.ts`: ScrollTrigger, SplitText, Flip, DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin, ScrambleTextPlugin, Draggable, InertiaPlugin, Observer, CustomEase.
- **Smooth scroll:** keep Lenis, synced: `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t*1000))`, `gsap.ticker.lagSmoothing(0)`. Don't add ScrollSmoother on top: two smoothers fight each other.
- **Eases:** `CustomEase.create("strike","0.16,1,0.3,1")` (fast hit, soft settle). Settle/overshoot: `back.out(1.6)`. Scrubbed visuals: `"none"`.
- **Durations:** micro 0.18 s, reveal 0.7 s, layout (Flip) 0.45–0.8 s, page wipe ≤ 0.9 s.
- **Text reveal:** `SplitText.create(el,{type:"lines", mask:"lines", autoSplit:true, onSplit(self){ return gsap.from(self.lines,{yPercent:105, duration:.7, stagger:.08, ease:"strike"}) }})`, triggered once at `start:"top 85%"`. **Arabic: lines only**, never chars or words (it breaks letter joining). Revert the split after the reveal (`self.revert()` in onComplete) so text reflows naturally.
- **Structure:**
  - Every section uses `useGSAP(() => {...}, {scope: ref})` with `gsap.matchMedia()` contexts: `desktop: "(min-width:1024px) and (prefers-reduced-motion:no-preference)"`, `mobile: "(max-width:1023px) and (prefers-reduced-motion:no-preference)"`, `reduce: "(prefers-reduced-motion:reduce)"`. The footer "Reduce motion" toggle forces `reduce`.
  - Pin an inner `<div data-pin>`, never the React `<section>`. Use `anticipatePin:1` and `invalidateOnRefresh:true`.
  - Call `ScrollTrigger.refresh()` after `document.fonts.ready` and after images/posters load.
- **RTL:** `const dir = document.dir === "rtl" ? 1 : -1` for every horizontal x. Mirror the 25° cuts. Never mirror the logo.
- **Reduced motion:** final states only. No pins, no scrub, no autoplay (posters + play button), no WebGL.

---

## 3. Home: section by section (each section has its own idea)
New order: **Hero → Who it's for → Services → Process → Work → Why us → CTA + Contact → Footer.** Copy is final (EN / AR). Don't add claims.

### 3.1 Hero: "First Strike" (one bold moment, the only 3D on the site)
**Layout:**
- Desktop: 12-col grid. Text in cols 1–6, the 3D in cols 8–12, inside its own grid cell (a contained `<canvas>`, not fixed). By construction it can't overlap text.
- Mobile: text first; the visual below it at max 260 px.

**Copy:**
| Slot | EN | AR |
|---|---|---|
| Label | Websites · Business systems · Mobile apps · SaaS | مواقع · أنظمة أعمال · تطبيقات جوال · منصات SaaS |
| H1 | Software that runs your business properly. | برمجيات تُدير عملك كما يجب. |
| Sub | We design and build websites, business systems and apps for growing companies in Saudi Arabia and Egypt. A clear scope and plan before any code. | نصمّم ونبني المواقع وأنظمة الأعمال والتطبيقات للشركات النامية في السعودية ومصر. نطاق عمل وخطة واضحة قبل أي كود. |
| CTAs | Start a project · See our work | ابدأ مشروعك · شاهد أعمالنا |
| Proof line | ZATCA e-invoicing ready · Arabic and English from day one | جاهزون للفوترة الإلكترونية · عربي وإنجليزي من أول يوم |

**3D model spec:**
- **Geometry:** from `public/brand/icon/izmeel-icon-master.svg`. Body polygon `35,23.99 65,10 65,71.51 35,85.5`, foot `35,90 65,90 65,76.01`, scale 0.01/unit (0.30 × 0.80). The raw block is the rectangle `35..65 × 10..90`, **pre-fractured** into 3 meshes:
  - the body;
  - the top chip `35,10 65,10 35,23.99`;
  - the lower waste wedge.
  No live CSG. `ExtrudeGeometry` depth 0.12, `bevelEnabled:true`, bevelSize 0.004, bevelThickness 0.004, bevelSegments 3, so the edges catch light. Both cuts are exactly 25° (rise = 30 × tan25° = 13.99).
- **Materials (palette only):**
  - Raw block before the strike: Slate `#4A5361` `MeshStandardMaterial` roughness 0.85.
  - Carved body: Marble `#F6F4EF` `MeshPhysicalMaterial` roughness 0.45, clearcoat 0.15, clearcoatRoughness 0.4, plus a ≤ 1k WebP normal/roughness map with faint Stone `#D9D4CA` veining.
  - The two 25° cut faces: roughness 0.3, so they read as freshly cut.
  - Foot/chip: Edge Teal `#3CC8BC`, roughness 0.55, metalness 0.
- **Render:** `outputColorSpace = SRGB`, `toneMapping = NoToneMapping` (or AgX, exposure tuned so the lit Marble ≥ #EDEAE3). Background flat `#161B21`.
- **Light:**
  - Key: directional from the top-left (inline-start) at 25° elevation, intensity ~2.2, shadow map 2048.
  - Fill: hemisphere, Marble sky / Obsidian ground, 0.35.
  - Rim: a back spot in Edge Teal at 0.6, to outline the edge.
  - Shadow: drei `ContactShadows` (opacity 0.35, blur 2.4) only. **No bloom, no shadow plane.**
- **Camera:** fov 30, z 3.2, mark centred in its cell, slight 3/4 view (rotY −12°).

**Storyboard** (one `gsap.timeline()`, starts when the GLB/meshes are ready, total 3.0 s, plays once per session; later visits jump to the final state):
| t (s) | What moves | Why | Ease |
|---|---|---|---|
| 0.00–0.60 | Raw Slate block rises 4% and fades in | the raw material | power2.out |
| 0.60–1.10 | Edge Teal hairline traces the 25° cut (emissive line, scale 0→1) | measure before you cut | none |
| 1.10–1.40 | Strike: the hairline flashes; the block nudges 1.5% along the cut normal and damps; the body's material crossfades Slate→Marble (0.4 s) | carving reveals the product | elastic.out(1,0.4) |
| 1.30 | **H1 SplitText lines reveal starts** | the headline is "carved out" at impact | strike |
| 1.38–2.60 | Chip flies on a 3-point arc (MotionPathPlugin driving a proxy `{p:0→1}` sampled on a `CatmullRomCurve3`), rotates 180° on Z, colour Marble→Edge Teal; the waste wedge sinks 10% and fades | the chip becomes the foot, as in the logo | power2.inOut |
| 2.60–2.95 | Chip settles into the foot with one small overshoot | precision lock | back.out(1.6) |
| 1.6–2.2 | Sub, CTAs and proof line fade up 12 px, stagger 0.08 | content after the moment | strike |

**After the moment:**
- Pointer parallax ±4° via `gsap.quickTo` (0.6 s, power3); none on touch.
- **Scroll-out** (`trigger:#top, start:"top top", end:"bottom top", scrub:0.5`): the mark turns rotY −12°→−37° (+25°), and its front face crossfades from Marble to a texture of the Rawasi dashboard (video texture from the work loop). That's the carved block becoming a product, and it hands off to the next section.
- At the end, set `frameloop="never"` and the canvas opacity to 0. Re-enable on `onEnterBack`.

**Mobile / low GPU:** no WebGL. Play the official `izmeel-logo-animation-1080x1080.mp4`/`.webm` once (muted, playsinline, no loop) with poster `poster-t5.55.webp`. Its flat Obsidian background matches the page, so no alpha is needed. The H1 reveal is triggered at 1.3 s of the video (`timeupdate`).

**Reduced motion:** the final-frame poster and static text.

**Budget:** < 5k triangles, textures ≤ 300 KB total, R3F chunk loads after LCP (`requestIdleCallback`), dpr [1, 1.75].

### 3.2 Who it's for: before / after (Draggable)
**Concept:** three sector tabs. Each shows a "before" screen (an Excel-like sheet / a WhatsApp-style chat / a messy lead sheet, built as HTML/SVG components with generic labels and no faces) and an "after" screen (our case-study cover). Drag the 25° divider to compare.

**GSAP:**
- `Draggable.create(handle,{type:"x", bounds:container, inertia:true, snap:[0, 0.5W, W], onDrag: updateClip})`. The after layer's `clip-path` follows the handle; the divider line is slanted 25°.
- On first enter, the handle auto-slides from 85% to 50% once (1.0 s, power2.inOut), to teach the gesture.
- Tabs: Flip the active-tab underline (`Flip.getState` → move → `Flip.from`, 0.45 s, power2.inOut) and crossfade the screens (0.25 s).
- Keyboard: the handle is `role="slider"` with `aria-valuenow`; ←/→ move 10%, Home/End jump. RTL: invert.

**Why:** it shows the transformation we sell, in one gesture.

**Copy:**
| Tab | EN | AR |
|---|---|---|
| Section title | Who we build for | لمن نبني |
| Trading, distribution, restaurants | Invoices and stock still in Excel? We build a management system with ZATCA e-invoicing built in. | فواتيرك ومخزونك ما زالت على إكسل؟ نبني لك نظام إدارة مع الفوترة الإلكترونية (فاتورة) مدمجة. |
| Clinics and medical centres | Bookings over WhatsApp and missed appointments? We build online booking with reminders and a patient portal, with patient-data privacy in mind. | حجوزات عبر واتساب ومواعيد فائتة؟ نبني حجزاً إلكترونياً مع تذكيرات وبوابة للمرضى، مع مراعاة خصوصية بياناتهم. |
| Real estate and service companies | An outdated website and leads lost between WhatsApp and Excel? We build a new site with a simple CRM, so every enquiry has an owner. | موقع قديم وعملاء محتملون يضيعون بين واتساب وإكسل؟ نبني موقعاً جديداً مع نظام بسيط لإدارة العملاء، ليكون لكل استفسار مسؤول. |
| Labels | Before · After | قبل · بعد |

After screens: rawasi cover (trading), nakheel cover (clinics), alwaha cover (real estate).

**Mobile:** same, full-width, drag with touch, 2 snap points. **Reduced:** the two images side by side, no drag.

### 3.3 Services: pinned stacked deck with real UI
**Layout (desktop ≥ 1024):**
- `[data-pin]` holds 4 full-width cards (max 1200 × 640) stacked absolutely.
- Each card: text on the inline-start 5 cols (number, title, promise, 3 bullets, "For" line, "See details →", "Get a quote"), and a 16:10 video loop on the inline-end 7 cols.
- A left rail (inline-start) lists 01–04.

**GSAP:**
```
tl = gsap.timeline({scrollTrigger:{trigger:section, pin:"[data-pin]", start:"top top+=80",
  end:"+=300%", scrub:0.6, snap:{snapTo:"labels", duration:{min:.2,max:.5}, ease:"power1.inOut"},
  onUpdate: setActiveFromProgress}})
for i in 1..3: tl.addLabel("s"+i)
  .fromTo(card[i], {yPercent:100, clipPath:"polygon(0 46.63%,100% 0,100% 100%,0 100%)"},
                   {yPercent:0, clipPath:"polygon(0 0,100% 0,100% 100%,0 100%)", ease:"none"})
  .to(card[i-1].querySelector('[data-media]'), {scale:.94, filter:"brightness(.55)", ease:"none"}, "<")
```
- The incoming card is opaque, so the previous card's text is fully covered: no overlap.
- Only the active card's video plays.
- Clicking a rail item calls `lenis.scrollTo(st.start + i*(st.end-st.start)/3)`.

**Why:** one service at a time, full width. It reads like a product reel, and the 25° leading edge is the carving cut.

**Copy:**
| # | EN title / promise / bullets / for | AR |
|---|---|---|
| 01 | **Websites**. Websites that explain your business and win enquiries. · Arabic and English, right-to-left done properly · Corporate, booking and e-commerce sites · Fast, and built to be found on Google. *For companies whose site is outdated or missing.* | **المواقع الإلكترونية**. مواقع تشرح عملك وتجلب لك الاستفسارات. · عربي وإنجليزي، مع اتجاه من اليمين إلى اليسار كما يجب · مواقع تعريفية وحجوزات ومتاجر إلكترونية · سريعة ومهيّأة للظهور في جوجل. *للشركات التي موقعها قديم أو غير موجود.* |
| 02 | **Business systems & ERP**. Move your business off Excel. · Inventory, sales, purchasing and approvals in one system · A simple CRM and live dashboards · ZATCA e-invoicing (Fatoora) integration. *For trading, distribution and restaurants.* | **أنظمة الأعمال وERP**. انقل عملك من إكسل إلى نظام واحد. · المخزون والمبيعات والمشتريات والموافقات في نظام واحد · نظام بسيط لإدارة العملاء ولوحات متابعة مباشرة · الربط مع منصة فاتورة لهيئة الزكاة والضريبة والجمارك. *لشركات التجارة والتوزيع والمطاعم.* |
| 03 | **Mobile apps**. Your service, in your customer's pocket. · iOS and Android · Booking, delivery and dispatch · Notifications and reminders. *For clinics, delivery and service businesses.* | **تطبيقات الجوال**. خدمتك في جيب عميلك. · iOS وأندرويد · الحجز والتوصيل وإدارة المناديب · إشعارات وتذكيرات. *للعيادات وشركات التوصيل والخدمات.* |
| 04 | **SaaS products**. Turn your idea into a subscription product. · Multi-tenant from day one · Subscriptions and billing · An admin console, built to grow. *For founders with a product idea.* | **منصات SaaS**. حوّل فكرتك إلى منتج باشتراك. · متعددة العملاء من اليوم الأول · الاشتراكات والفوترة · لوحة إدارة، ومبنية لتنمو. *لروّاد الأعمال أصحاب فكرة منتج.* |

Section title: "What we build" / "ماذا نبني".

**Mobile:** no pin. 4 stacked cards in normal flow; each card's top edge wipes in at 25° once (clip-path, 0.6 s, strike); video via LazyVideo. **Reduced:** posters, no wipe.

### 3.4 Process: a blueprint that draws itself (DrawSVG + MorphSVG + Flip)
**Layout (desktop):** `[data-pin]`, `end:"+=250%"`, `scrub:0.6`, `snap:{snapTo:"labels"}`.
- Inline-start 5 cols: the 5 steps as a list. All titles are always visible. The active step expands to show its detail and "You get"; the others collapse to the title. Each change runs Flip: `Flip.getState(items)` → toggle `.is-active` → `Flip.from(state,{duration:.45, ease:"power2.inOut"})`. The change fires at label boundaries (`onUpdate`), not scrubbed, so the text never drifts.
- Inline-end 7 cols: one SVG "blueprint" (Edge Teal 1 px strokes, a Slate 25° grid at 30% opacity) with 5 layers, scrubbed:

| Step | Visual (scrubbed) | Plugin | Why |
|---|---|---|---|
| 1 Understand | 5 boxes ("Sales", "Stock", "Invoices", "Team", "Customers") connected by lines | DrawSVG 0→100% | we map how you work |
| 2 Measure | dimension lines with end ticks across a wireframe; labels "Scope", "Timeline", "Price" resolve | DrawSVG + ScrambleText (chars "01/·", 0.6 s, once) | measure before you cut |
| 3 Carve | the wireframe rectangles morph into real UI (a table, a button, chart bars) and fill Slate/Marble | MorphSVG | the build |
| 4 Test | check marks draw beside "Arabic", "English", "Mobile", "Data" | DrawSVG | proof before launch |
| 5 Deliver | every line converges into the First Strike icon path; the foot fills Edge Teal | MorphSVG (to the icon path from the master SVG) | the finished, precise form |

**Copy:**
| Step | EN | AR |
|---|---|---|
| Title | How a project runs | كيف ننفّذ مشروعك |
| 1 Understand | We learn how your business works today: who does what, where your data lives, what slows you down. | **نفهم**. نتعرّف على طريقة عملك اليوم: من يفعل ماذا، وأين توجد بياناتك، وما الذي يُبطئك. |
| 2 Measure | We turn it into a written scope and plan: screens, integrations, timeline and price, before any code. | **نقيس**. نحوّل ذلك إلى نطاق عمل وخطة مكتوبة: الشاشات والتكاملات والمدة والسعر، قبل كتابة أي كود. |
| 3 Carve | We design and build in short cycles you can see and comment on. | **ننحت**. نصمّم ونبني على مراحل قصيرة تراها وتعلّق عليها. |
| 4 Test | We test on real devices, in Arabic and English, with real scenarios from your business. | **نختبر**. نختبر على أجهزة حقيقية، بالعربية والإنجليزية، وبسيناريوهات حقيقية من عملك. |
| 5 Deliver | We launch, train your team and hand over everything we agreed. | **نسلّم**. نُطلق النظام وندرّب فريقك ونسلّمك كل ما اتفقنا عليه. |

EN step names: Understand · Measure · Carve · Test · Deliver.

**Mobile:** no pin. A vertical timeline; each step has its own small SVG that draws once on enter (DrawSVG, 0.9 s, power1.inOut, `start:"top 75%"`); morph steps show their end state. **Reduced:** end states.

### 3.5 Work: horizontal gallery with live previews + Flip into the case study
**Desktop:**
```
const move = () => (track.scrollWidth - innerWidth) * dir
const tween = gsap.to(track,{x:move, ease:"none", scrollTrigger:{trigger:section, pin:"[data-pin]",
  start:"top top+=80", end:()=>"+="+(track.scrollWidth-innerWidth), scrub:0.8, invalidateOnRefresh:true}})
cards.forEach(c => {
  gsap.fromTo(c.img,{xPercent:-8},{xPercent:8, ease:"none", scrollTrigger:{trigger:c, containerAnimation:tween, start:"left right", end:"right left", scrub:true}})
  ScrollTrigger.create({trigger:c, containerAnimation:tween, start:"left 66%", end:"right 33%", onToggle:s=>s.isActive?c.video.play():c.video.pause()})
  // title SplitText lines reveal with containerAnimation, start "left 80%", once
})
```
- A progress hairline at the bottom scales 0→1 with the tween.
- Cursor label "View" / "عرض" on hover.
- Cards: 6 dummy case studies, 16:10 loop (`/media/work-loops/<slug>`), name, one-line result, tags, "Concept" badge.

**Card → case study (Flip shared element):**
- On click: `preventDefault`, then `state = Flip.getState(cardMedia)`, clone the media into a fixed overlay, `router.push(href)`.
- The case page hero media has `data-flip-id=<slug>`. On mount, `Flip.fit(overlay, heroMedia, {duration:.8, ease:"power3.inOut"})`, then remove the overlay; the case text reveals 0.3 s later.
- Skip the page wipe for this navigation.
- Back navigation gets a plain fade.
- **Why:** the project you clicked becomes the page. You never lose your place.

**Mobile:** no pin. A native horizontal carousel (`scroll-snap-type:x mandatory`, cards 85vw); each video plays at ≥ 60% visible (IntersectionObserver); no Flip (normal navigation + wipe). **RTL:** `dir` sign on desktop; CSS handles mobile. **Reduced:** a 2-col grid of posters.

Title: "Selected work" / "من أعمالنا". Sub: "Concept projects showing the kind of systems, apps and websites we build." / "مشاريع توضيحية تعرض نوع الأنظمة والتطبيقات والمواقع التي نبنيها."

### 3.6 Why us: a spec sheet of facts (ScrambleText + one real counter)
**Layout:** a 3×2 grid of cards with a 25° corner cut.
- Each title resolves once on enter with ScrambleText (chars `"0123456789/·"`, 0.6 s, `revealDelay:.1`), then stays static.
- On hover, the card outline traces itself (DrawSVG on an SVG border, 0.4 s).
- **Why:** it reads like a spec resolving into place: precision, not decoration.

**One live number (real):** a countdown, "days until the 1 Feb 2027 ZATCA e-invoicing deadline (Wave 25)", computed client-side in Asia/Riyadh. It counts up once from 0 (1.2 s, power2.out, `snap:{textContent:1}`). After 1 Feb 2027, hide it.

**Cards (facts only):**
| EN | AR |
|---|---|
| Arabic and English from day one | عربي وإنجليزي من أول يوم |
| A written scope and plan before any code | نطاق عمل وخطة مكتوبة قبل أي كود |
| ZATCA e-invoicing (Fatoora) integration | الربط مع منصة فاتورة للفوترة الإلكترونية |
| Built for Saudi Arabia and Egypt | مبنية للسعودية ومصر |
| Laravel and PHP at the core, built to grow | Laravel وPHP في الأساس، ومبنية لتنمو |
| Patient-data privacy in mind for clinics | مراعاة خصوصية بيانات المرضى في أنظمة العيادات |

Remove "A demo every week", "You own everything", "Senior engineers", "Fixed scope, fixed price" and "reply within one working day" until they're confirmed. Title: "Why companies work with us" / "لماذا تعمل الشركات معنا".

**Mobile:** 1 column, a plain fade instead of scramble; the counter stays. **Reduced:** static.

### 3.7 CTA band + Contact
**Marble band:** the top edge animates from flat to the 25° cut as it enters (`clip-path` scrub 0.5, `start:"top bottom", end:"top 40%"`).
- Why: the section is cut into the page (the 25° system).
- H2 SplitText lines.
- Copy: "Have something to build?" / "لديك فكرة مشروع؟" and "Every project is priced after a short call." / "نحدد سعر كل مشروع بعد مكالمة قصيرة."
- Primary CTA is magnetic (`gsap.quickTo` x/y, strength 0.35, radius 80 px, returns with elastic.out(1,0.5); off on touch).
- WhatsApp secondary.

**Form:**
- Client zod validation (B6).
- On success, the First Strike icon draws itself (DrawSVG stroke 0→100% in 0.8 s, then the foot fills Edge Teal) + "Thanks. We'll get back to you shortly." / "شكراً لك. سنتواصل معك قريباً."
- Failure: the existing 503 fallback.

**Contact details:** hello@izmeelstudio.com, WhatsApp +966 50 890 0221, "Riyadh, Saudi Arabia", the 3 social links. Nothing else.

### 3.8 Footer
- Official horizontal lockup (from the bundle) and the line "Precisely carved, built to last." (EN only; the same Latin line on AR, as a brand signature).
- Columns: Services, Studio, Contact. Social icons. "Riyadh, Saudi Arabia". No CR/VAT.
- The "Reduce motion" toggle stays.

### 3.9 Global UI
- **Mobile menu:** a 25° clip-path wipe (0.5 s, strike); links reveal with SplitText lines (stagger 0.05); focus trap; Esc closes; Lenis stops while it's open.
- **Page transitions:** the 25° wipe, ≤ 0.9 s (except Work→case, which uses Flip).
- **Header:** hides on scroll down and shows on scroll up. Never hidden inside a pin's first 80 px.

---

## 4. Acceptance (run all, paste the outputs)
1. `npm run build`, `npx tsc --noEmit` and `npm run lint` are clean.
2. `tests/e2e/clicks.spec.ts` is extended with:
   - Services rail click lands on the right card.
   - The Draggable handle moves with the keyboard.
   - Work card click → case-study URL, the Flip overlay is removed, and 0 orphan fixed elements remain.
   - Empty-form validation sends 0 requests.
   - The language switch works on every route.

   Run it at 1440 and 390, EN + AR, with 0 `pageerror`/console errors.
3. `scrollWidth === innerWidth` on every route, EN + AR, 390 and 1440.
4. Screenshots, EN + AR, 1440 and 390:
   - each section;
   - for each pinned section, at its start, middle and end.

   In none of them does anything overlap readable text.
5. Only the hero has a `<canvas>`, and it's inside `#top`.
6. `rg "SplitText|Flip|DrawSVGPlugin|MorphSVGPlugin|ScrambleTextPlugin|Draggable|InertiaPlugin|MotionPathPlugin" components lib`: each is used in the section specified above and registered once.
7. Lighthouse mobile `/en`: Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO 100, LCP ≤ 2.0 s.
8. Reduced motion: still, complete, readable, no canvas, no pins, no autoplay.
9. Chrome Performance, desktop: no long task > 50 ms while scrolling through the pins.

## 5. Phases
- **A:** section 0, B1–B10, delete the global canvas, all copy above (EN + AR), the motion system in section 2. Report.
- **B:** Hero (3.1), Services deck (3.3), Process blueprint (3.4). Report.
- **C:** Who it's for (3.2), Work gallery + Flip (3.5), Why us (3.6), CTA/Contact/Footer/Menu (3.7–3.9). Report.

---

## Launch dates (updated, overrides any older value in the repo)
- Teaser mode: **Thu 3 Dec – Wed 16 Dec 2026** (14 days).
- Public launch: **Thu 17 Dec 2026 at 20:30 Asia/Riyadh**. Set `LAUNCH_AT=2026-12-17T20:30:00+03:00`; any countdown or teaser copy shows **17.12.2026**. Search the repo for `2026-12-10`, `10 Dec`, `10.12` and replace them.
- Check: `rg -n "2026-12-10|10 Dec|10\.12" --glob '!node_modules'` returns nothing.

---

## Confirmed by Izmeel Studio (27 Nov 2026). These override anything above.
1. **Promises:** the ONLY promise allowed is "We reply within one working day." / "نرد خلال يوم عمل واحد." Add it to Why us and to the Contact section. Never use "you own the code", "a demo every week", "fixed scope, fixed price" or "senior engineers".
2. **Clinics (PDPL):** use exactly "Built with patient-data privacy in mind (PDPL)" / "مبني مع مراعاة خصوصية بيانات المرضى (PDPL)". Never claim any certification or compliance badge.
3. **Mobile:** say "iOS and Android" only, and never name a framework. **Payments:** you may show Mada, Apple Pay and STC Pay, plus Paymob and Fawry labelled "for Egypt". Use text labels or a neutral row in the brand palette, not coloured third-party logos.
4. **Tagline:** EN "Precisely carved, built to last." / AR **"منحوتة بدقة، مبنية لتدوم"** (approved). Use the AR one on /ar wherever the EN one appears on /en.
5. **ZATCA appears in the Services section only**, as the e-invoicing integration in Business systems, plus the "Who it's for" trading row. Remove it from the hero proof line (line ~65): the hero proof line becomes "Websites, systems and apps · Arabic and English from day one" / "مواقع وأنظمة وتطبيقات · عربي وإنجليزي من أول يوم". Move the 1 Feb 2027 e-invoicing countdown out of Why us and into the Business systems service card (same behaviour), or drop it if it clutters the card.
6. **Share image:** create a dedicated 1200×630 OG image: flat Obsidian #161B21, the official lockup from `public/brand/lockup/` and the tagline (EN for /en, AR for /ar). Don't use the Facebook cover. Wire it via Next metadata for both locales.
- Check: `rg -n -i "own the code|demo every week|fixed scope|senior engineer|flutter|react native|certified" app components content messages` returns nothing, and "ZATCA" appears only in the Services and Who-it's-for content.
