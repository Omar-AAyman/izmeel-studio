# Cursor prompt: Izmeel Studio copy v5 (drop-in)

You are applying a finished copy pass to the Izmeel Studio site (Next.js 16 App Router, next-intl /en and /ar). Do not rewrite any copy yourself. Use the files exactly as given, and only touch code where this prompt says so.

## 1. Replace files

From `izmeel-copy-v5.zip`:
- `messages/en.json` → `messages/en.json`
- `messages/ar.json` → `messages/ar.json`
- `content/case-studies.dummy.ts` → `content/case-studies.dummy.ts`

Before you overwrite `content/case-studies.dummy.ts`, diff it against the current file.
- If the current file has structural fields this one lacks (extra media paths, loop or video fields, blur keys, anything other than copy), carry those fields over. Keep all copy from the v5 file.
- `CONTEXT_CAPTION` is still exported. Its text now comes from `caseStudyLabels.contextCaption`.

The Studio messages are now `studio.principles[i].{title,body}`, `studio.howWeWorkTitle`, `studio.howWeWork[]`, `studio.howWeWorkLink` and `studio.markCaption`. If the Studio page still reads `principles` as a string array, update it to render `title` and `body`.

## 2. Apply the code edits

Apply every edit in `changes.md` › **3. Code-level edits** (3.1–3.7):
- `config/site.ts`: whatsappUrl reads `whatsapp.prefill`; fix `launchAt`, `description` and `shortDescriptor`.
- Hard-coded aria-labels and sr-only text → `a11y.*` keys.
- `app/api/contact/route.ts`: localized error and subject.
- `layout.tsx` title template and case hero alt.
- Case pages: markets, platforms, `joinList`, `contextCaption`; remove `caseStudy.results` usages.
- Packages `fromSAR` / `fromEGP`.

Don't print `.env.local` values.

## 3. Checks (all must pass, paste the output)

```bash
# JSON valid
jq empty messages/en.json && jq empty messages/ar.json
# identical key sets
diff <(jq -r 'paths(scalars)|map(tostring)|join(".")' messages/en.json|sort) \
     <(jq -r 'paths(scalars)|map(tostring)|join(".")' messages/ar.json|sort) && echo KEYS_MATCH
# types
npx tsc --noEmit
# no references to removed or hard-coded strings
rg -n 'caseStudy\.results|"Primary"|"Mobile"|"Loading page"|>Loading<|مفهوم، معروض|Leads \(copy\)|fixed scope|weekly demos' app components config lib content messages
# Riyadh: at most 2 per language in user-facing copy (footer.location + contact.riyadh)
rg -n 'Riyadh' messages/en.json content app components
rg -n 'الرياض' messages/ar.json content app components
# config/site.ts location.city and mapsUrl are JSON-LD and link only, not counted
# ZATCA only in Services (+ countdown on the Business systems card) and the Who trading row (case study Rawasi excepted)
rg -n 'ZATCA|زاتكا' messages
# pronoun check: the Arabic copy uses singular «ك»
rg -n 'عملكم|لديكم|فريقكم' messages/ar.json content
npm run lint && npm run build
```

## 4. Verify in the browser (/en and /ar, desktop and 390px mobile)

- **Home:**
  - Hero support and trust lines.
  - Who tabs: the trading problem/solution and clinics PDPL line. The leads mock title reads `leads_whatsapp_FINAL (2).xlsx` (EN) and «عملاء_واتساب_نهائي (2).xlsx» (AR).
  - Services: «ما نبنيه», and the ZATCA countdown on the Business systems card only.
  - Process: «ملخص لطريقة عملك».
  - Why us and CTA.
- **/work and each /work/[slug]:**
  - Market shows «السعودية» / «مصر» / «السعودية ومصر», never KSA/EGY.
  - Platforms show «الويب»; lists are joined with «، ».
  - The context caption reads «مشروع توضيحي في سياقه».
  - Timeline: «9 أسابيع», «10 أسابيع», «12 أسبوعاً», «14 أسبوعاً»; EN shows "1 week" when n=1.
  - Masar screen-1 caption mentions arrival time.
- **/studio:** nameStory starts «اسمنا مأخوذ من «الإزميل»»; the principles show title plus body; the How we work strip shows 3 items plus the link.
- **/contact:**
  - Submit with the API forced to fail. The /ar error must be Arabic («تعذّر إرسال رسالتك الآن…»).
  - The WhatsApp link opens with the same prefill text as `messages/*.json › whatsapp.prefill`.
- **Teaser (NEXT_PUBLIC_SITE_MODE=teaser):** units «أيام / ساعات / دقائق / ثوانٍ»; launch line "Thursday 17 December 2026, 8:30 pm Saudi time". The headline is unchanged (still pending Omar's approval).
- **Screen reader / axe:**
  - The nav landmarks read «التنقل الرئيسي» / «قائمة التنقل على الجوال» on /ar.
  - The logo reads «إزميل ستوديو، الصفحة الرئيسية».
  - The loader reads «جارٍ التحميل».
- **Page `<title>`:** "{page} · Izmeel Studio" and "{page} · إزميل ستوديو".

Report: the check outputs, screenshots of /ar home (who + services), /ar/work/concept-masar-logistics and /ar/studio, plus any file where you couldn't apply an edit exactly.
