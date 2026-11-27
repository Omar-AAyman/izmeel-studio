# Izmeel Studio: start here (read this whole file first)

This bundle holds everything for the next round: the brand assets, the media, the new covers, the final copy and three detailed prompts. Do the steps **in order**. After step 5, stop and report.

**Precedence when files disagree:**
1. the "Confirmed by Izmeel Studio" section at the end of `cursor-fix-prompt-round3.md`;
2. `messages/*.json` and `content/case-studies.dummy.ts` (final copy);
3. `cursor-media-prompt.md` (media wiring);
4. the rest of `cursor-fix-prompt-round3.md`.

Never invent copy, numbers, claims or media.

## 1. Unpack
Run from the project root: `tar -xzf izmeel-final-bundle.tgz`.

It adds or overwrites only these:
- `public/brand/**`: official icons, lockups, app icon, social images, and the silent logo animation.
- `public/media/work/<slug>/*`: covers and screens. Seven of them are new, with no "Riyadh" on them. Six `*-context.webp` images are added.
- `public/media/work-loops/*`: the case-study preview loops. Four are rebuilt from the new covers.
- `public/media/services/*`: the four service loops (MP4, WebM and poster).
- `public/og/og-en.png` and `public/og/og-ar.png`, with `.jpg` copies.
- `content/media-blur.ts`, `content/case-studies.dummy.ts` and `messages/en.json`, `messages/ar.json`.
- `app-icons/` and `reference/`: reference material for the favicons and the logo animation. Don't ship `reference/`.
- The prompts: `cursor-fix-prompt-round3.md`, `cursor-copy-prompt.md`, `cursor-media-prompt.md` and `copy-deck.md`, plus this file.

Ignore the "unpack …tgz" lines inside the other prompts. This bundle replaces those archives.

## 2. Round 3, Phase A (`cursor-fix-prompt-round3.md`)
- Do **section 0** (the assets are already in place), the **bugs B1–B10**, **delete the global canvas** and the **motion system in section 2**.
- Apply the **Launch dates** and **Confirmed** sections. That includes "ZATCA only in Services and the Who-it's-for trading row", the PDPL wording, "iOS and Android" with no framework, the only promise ("We reply within one working day") and the OG image.
- **Skip its copy tables.** Step 3 brings the final copy. The section layouts and the GSAP behaviour in section 3 belong to Phases B and C; don't start them now.
- **Footer:** the Confirmed section wins. Show the Arabic tagline on /ar.

## 3. Copy (`cursor-copy-prompt.md`)
- Follow sections 1 and 2 of that file. They cover:
  - the 5-step Process keys (`Process.tsx:7`);
  - the new `who` namespace;
  - the services "for" lines and the ZATCA deadline label;
  - hiding Year and Timeline on concept case studies;
  - per-page meta;
  - 11 hardcoded strings to move into messages (listed with file and line).
- Sections that Phase B or C builds later (Who it's for, the blueprint labels) only need their keys to exist now. Wire them when the section is built.

## 4. Media (`cursor-media-prompt.md`)
- **Services:** each card uses its own `public/media/services/svc-<id>` loop through `LazyVideo`. This replaces the "case loop" mapping in round-3 B5.
  - Play only when ≥ 50% in view and the card is active.
  - Show the poster only under reduced motion or Save-Data.
- **Case pages:** add `<name>-context.webp` as the 3rd gallery image, using `next/image` and `mediaBlur`.
- **OG:** wire `/og/og-<locale>.png` through `generateMetadata`, with `meta.ogAlt` as the alt text.
- **Work gallery:** keeps `/media/work-loops/<slug>`.

## 5. Checks (paste every output)
1. `npm run build`, `npx tsc --noEmit` and `npm run lint` are clean. There are 0 `MISSING_MESSAGE` warnings and 0 console or page errors on every route, in /en and /ar, at 1440 and 390.
2. The key-parity script from `cursor-copy-prompt.md` §3.2 prints `[] []`.
3. `rg -n "\[AR\]|\[PLACEHOLDER" app components content messages` returns nothing.
4. `rg -n -i "own the code|demo every week|weekly demo|fixed scope|fixed price|senior engineer|flutter|react native|expo|certified" app components content messages` returns nothing.
5. **Riyadh:**
   - `curl -s localhost:3000/en | grep -o -i riyadh | wc -l` ≤ 2;
   - `curl -s localhost:3000/ar | grep -o "الرياض" | wc -l` ≤ 2;
   - `rg -n "2026-12-10|10 Dec|10\.12" --glob '!node_modules'` returns nothing.
6. `rg -n -i "zatca|زاتكا" messages content components` hits only Services, the Who-it's-for trading row and the Rawasi case study.
7. **Media:**
   - no `.mp4` or `.webm` requests before the Services section is near;
   - no video requests at all under reduced motion or Save-Data;
   - only one service video plays at a time;
   - `ls public/media/work/*/*-context.webp` lists 6 files;
   - the OG tag on /ar points to `og-ar.png`.
8. **Acceptance from round 3, section 4,** for Phase A: `scrollWidth === innerWidth` on every route, and the click spec passes.
9. **Screenshots** of every home section and one case page, in EN and AR, at 1440 and 390.

When everything passes, stop and report. Don't start Phase B until you're told to.
