# Phase 1 performance & accessibility report

Date: 2026-11-27  
URL tested: `http://127.0.0.1:3200/en` (production `next start`, `NEXT_PUBLIC_SITE_MODE=live`)  
Tool: Lighthouse 12.2.1, mobile form factor

## Scores

| Category | Score | Target |
|---|---|---|
| Performance | **93** | ≥ 90 |
| Accessibility | **100** | ≥ 95 |
| Best Practices | **100** | ≥ 95 |
| SEO | **100** | 100 |
| LCP | **3.1 s** (local) | ≤ 2.0 s |

LCP remains above the 2.0 s target on this local headless run (no CDN, cold Google fonts, full JS). Category score still clears ≥ 90. Loader hard-cap is 900 ms. Re-measure on Vercel after deploy for a fair LCP number.

## Fixes applied for these scores

- Canonical `SITE_URL` aligned when auditing locally
- Analytics / Speed Insights only on `VERCEL` (no localhost 404 console noise)
- `SplitReveal` uses `opacity` instead of `autoAlpha` so section `h2`s stay in the a11y tree (heading-order)

## Phase 1 acceptance greps (source)

- `[AR]` / `[PLACEHOLDER` in `app|components|content|messages`: clean
- `sound|audio|playStrike` in `app|components|lib|messages|public`: clean
- `izmeel-studio|omar@`: clean
- `gradient(` in app/components/styles/lib: clean
- Palette hexes only (plus lowercase token aliases)

## E2E

`tests/e2e/clicks.spec.ts`: **24/24 passed** (en/ar × 1440×900 / 390×844), zero `pageerror`.

## Screenshots

Saved under `qa/phase1/` (home, sections, work, case, contact, 404 × EN/AR × 1440/390).

## 5-second test (home)

| Section | Headline | Main action |
|---|---|---|
| Hero | Software that runs your business properly. | Start a project |
| Services | What we build | See details |
| Process | How a project runs | Read the four steps |
| Work | Selected work | View project |
| Contact | Start a project | Send message / WhatsApp |

## Not done in Phase 1 (documented)

- Service card video loops (posters only; loops in `PLACEHOLDERS.md`)
- LCP ≤ 2.0 s on local Lighthouse — verify on production CDN
- Phase 2 premium 3D / Flip / physics — blocked until Phase 1 sign-off
