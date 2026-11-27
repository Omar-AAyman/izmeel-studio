# Izmeel: copy v4 (replace all site copy)

Unpack `izmeel-copy-v4.tgz` at the project root. It replaces `messages/en.json`, `messages/ar.json` and `content/case-studies.dummy.ts`, and adds `copy-deck.md` for reference. The copy is final: don't reword it, translate it again or add claims. Phase 1 of `cursor-fix-prompt-round3.md` still applies; where its copy tables differ from these files, **these files win**.

## 1. Key changes you must wire
- **Process has 5 steps.** Use `understand`, `measure`, `carve`, `test`, `deliver`. The keys `mark` and `finish` are removed. In `components/sections/Process.tsx:7`, set `STEPS = ["understand","measure","carve","test","deliver"]`. The blueprint SVG labels come from `process.blueprint.*`.
- **New `who` namespace** for the Who-it's-for section (§3.2): `title`, `intro`, `before`/`after`, `dragHint`, `sliderLabel` (the slider's aria-label), `tabs.{trading,clinics,realEstate}.{tab,problem,solution}`, `mocks.*` (the labels inside the HTML "before" mocks) and `bridge` (the last line of the section, above Services).
- **`hero.headline` is the tagline** ("Precisely carved, built to last." / "منحوتة بدقة، مبنية لتدوم"). Show `hero.scrollCue` as the small cue at the bottom of the hero, linking to `#who`.
- **Services cards:** show `items.<slug>.for` as the italic "For…" line, `services.quote` as the card CTA, and `services.deadlineLabel` next to the e-invoicing countdown in the Business systems card only.
- **Why us:** use `why.intro`. Keep the six `why.items` exactly as they are (the last one is the reply promise). There's no ZATCA card or Laravel card any more.
- **Footer:** use `footer.location`, and `footer.tagline` in both locales (AR now uses the approved Arabic tagline).
- **Case studies:** rename the "Results" heading to `caseStudyLabels.sections.results` (it's in the TS file now). **For `isPlaceholder` studies, hide the Year and Timeline rows** in `app/[locale]/work/[slug]/page.tsx:64`: those numbers are invented. Show `caseStudy.conceptBanner` at the top of each case page and `work.conceptNote` under the Work intro.
- **Meta:** in each page's `generateMetadata`, use `meta.pages.<page>.title` and `.description`. Use `meta.ogAlt` for the OG image alt.

**All new keys:** meta.ogAlt, meta.pages.{services,process,work,studio,contact}.{title,description}, nav.switchLanguage, hero.scrollCue, who.* (whole namespace), services.quote, services.deadlineLabel, services.items.*.for, process.steps.{understand,test,deliver}.*, process.blueprint.{boxes,dimensions,checks}, work.{cursorView,conceptNote,contextCaption}, why.intro, packages.includes.{website,business-system,mobile-app,saas-mvp}, contact.{sending,openMaps}, contact.fields.{messageHint,optional}, contact.errors.consent, footer.location, teaser.{launchLine,live}, teaser.units.{days,hours,minutes,seconds}, media.{play,pause}, caseStudy.{results,conceptBanner}.

## 2. Hardcoded strings to move to messages
| File:line | Now | Use |
|---|---|---|
| `app/[locale]/layout.tsx:89` | inline "Skip to content" / Arabic fallback | `nav.skipToContent` only |
| `app/[locale]/layout.tsx:125-126` | home title with "Riyadh" | `meta.homeTitle`, `meta.homeDescription` |
| `app/[locale]/layout.tsx:127` | inline brand name in the title template | `meta.titleTemplate` |
| `app/[locale]/contact/page.tsx:40` | "Open in Maps" | `contact.openMaps` |
| `app/[locale]/contact/page.tsx:32`, `components/sections/Contact.tsx:47` | empty `siteConfig.location.address` paragraph | remove it. Contact shows `contact.riyadh` once. |
| `components/teaser/TeaserPage.tsx:72-75` | "D", "H", "M", "S" | `teaser.units.*`; add `teaser.launchLine` under `sub`; show `teaser.live` when the countdown reaches 0 |
| `components/teaser/TeaserPage.tsx:115` | "@izmeelstudio" | the Instagram handle is **@izmeel.studio**; read it from `siteConfig` |
| `components/media/LazyVideo.tsx:45-46` | "Play video" / "Pause video" defaults | `media.play` / `media.pause` passed in from the parent |
| `components/sections/ContactForm.tsx` | the field hint, required error and loading label | `contact.fields.messageHint` as the textarea placeholder/hint, `contact.errors.consent` for the unticked box, `contact.sending` while submitting. Keep the honeypot label "Website" as is (hidden). |
| `content/packages.ts:20-64` | English-only `includes` | `packages.includes.<slug>` from messages (delete `includes` from the TS file) |
| `components/layout/Footer.tsx:26` | an "X" social link | remove it. Only Instagram, Facebook and LinkedIn are confirmed. |

## 3. Checks (paste the outputs)
1. `npm run build`, `npx tsc --noEmit` and `npm run lint` are clean. No `MISSING_MESSAGE` warnings on any route, in EN and AR (open every route, check the server log and the browser console).
2. Key parity: `node -e "const f=o=>Object.entries(o).flatMap(([k,v])=>v&&typeof v==='object'&&!Array.isArray(v)?f(v).map(x=>k+'.'+x):[k]);const a=f(require('./messages/en.json')),b=f(require('./messages/ar.json'));console.log(a.filter(k=>!b.includes(k)),b.filter(k=>!a.includes(k)))"` prints `[] []`.
3. `rg -n "\[AR\]|\[PLACEHOLDER|TODO copy" app components content messages` returns nothing.
4. `rg -n -i "own the code|demo every week|weekly demo|fixed scope|fixed price|senior engineer|flutter|react native|expo|certified|cutting-edge|seamless|world-class" app components content messages` returns nothing.
5. `rg -n -i "riyadh|الرياض" app components content messages --glob '!*.test.*'` lists only `contact.riyadh`, `footer.location`, `config/site.ts` and `lib/jsonld.ts` (structured data). The rendered home page contains "Riyadh" at most twice: `curl -s localhost:3000/en | grep -o -i riyadh | wc -l` ≤ 2, and the same for `/ar` with الرياض.
6. `rg -n -i "zatca|زاتكا" messages content` hits only `who.tabs.trading`, `services.*` and the Rawasi case study.
7. `rg -n "!" messages` returns nothing (the brand voice uses no exclamation marks).
8. Screenshots of every home section and of one case page, in EN and AR at 1440 and 390. Check that no line wraps badly: the Arabic hero headline fits on 2 lines, and the services bullets fit on 1 line at 1440.
