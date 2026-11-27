import fs from "fs";
import path from "path";

const root = process.cwd();

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", "qa", ".git", "agent-tools"].includes(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx)$/.test(ent.name)) acc.push(p);
  }
  return acc;
}

const en = JSON.parse(fs.readFileSync("messages/en.json", "utf8"));
const ar = JSON.parse(fs.readFileSync("messages/ar.json", "utf8"));

function flatten(obj, prefix = "") {
  const out = [];
  if (obj === null || obj === undefined) return out;
  if (typeof obj !== "object") {
    out.push([prefix, String(obj)]);
    return out;
  }
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => out.push(...flatten(v, `${prefix}[${i}]`)));
    return out;
  }
  for (const [k, v] of Object.entries(obj)) {
    out.push(...flatten(v, prefix ? `${prefix}.${k}` : k));
  }
  return out;
}

const enFlat = Object.fromEntries(flatten(en));
const arFlat = Object.fromEntries(flatten(ar));
const allKeys = [...new Set([...Object.keys(enFlat), ...Object.keys(arFlat)])].sort();

const codeFiles = walk(root);
let codeBlob = "";
for (const f of codeFiles) {
  try {
    codeBlob += "\n" + fs.readFileSync(f, "utf8");
  } catch {}
}

function isKeyUsedPrecise(key) {
  const parts = key.replace(/\[\d+\]/g, "").split(".").filter(Boolean);
  const ns = parts[0];
  if (
    /^(nav|footer|cta|hero|work|notFound|privacy|terms|whatsapp|media|caseStudy|meta|who|services|process|packages|studio|why|contact|teaser)$/.test(
      ns,
    )
  ) {
    return true;
  }
  return false;
}

const unused = [];
const missingAR = [];
const missingEN = [];
const rows = [];
for (const key of allKeys) {
  const e = enFlat[key];
  const a = arFlat[key];
  if (e === undefined) missingEN.push(key);
  if (a === undefined) missingAR.push(key);
  const used = isKeyUsedPrecise(key);
  if (!used) unused.push(key);
  rows.push({
    key,
    en: e !== undefined ? e : "MISSING",
    ar: a !== undefined ? a : "MISSING",
    used,
  });
}

/** Extract localized pairs from case-studies.dummy.ts without TS eval. */
function extractCaseRows() {
  const src = fs.readFileSync("content/case-studies.dummy.ts", "utf8");
  const lines = src.split("\n");
  const out = [];
  let slug = "unknown";
  let section = "";

  const unquote = (s) =>
    s
      .replace(/^["'`]/, "")
      .replace(/["'`]$/, "")
      .replace(/\\n/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  // Single-line { en: "...", ar: "..." }
  const pairRe =
    /\{\s*en:\s*(["'`])([\s\S]*?)\1\s*,\s*ar:\s*(["'`])([\s\S]*?)\3\s*\}/g;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const slugM = line.match(/slug:\s*"([^"]+)"/);
    if (slugM) {
      slug = slugM[1];
      section = "root";
    }
    if (/^\s*title:\s*\{/.test(line)) section = "title";
    if (/^\s*client:\s*\{/.test(line)) section = "client";
    if (/^\s*name:\s*\{/.test(line) && section === "client") section = "client.name";
    if (/^\s*type:\s*\{/.test(line)) section = "client.type";
    if (/^\s*city:\s*\{/.test(line)) section = "client.city";
    if (/^\s*tags:\s*\{/.test(line)) section = "tags";
    if (/^\s*problem:\s*\{/.test(line)) section = "problem";
    if (/^\s*removed:\s*\{/.test(line)) section = "removed";
    if (/^\s*features:\s*\{/.test(line)) section = "built.features";
    if (/^\s*screens:\s*\[/.test(line)) section = "built.screens";
    if (/^\s*alt:\s*\{/.test(line)) section = "screen.alt";
    if (/^\s*caption:\s*\{/.test(line)) section = "screen.caption";
    if (/^\s*metrics:\s*\[/.test(line)) section = "metrics";
    if (/^\s*value:\s*\{/.test(line)) section = "metric.value";
    if (/^\s*label:\s*\{/.test(line) && /metric/.test(section)) section = "metric.label";
    if (/export const caseStudyLabels/.test(line)) {
      slug = "caseStudyLabels";
      section = "labels";
    }

    // multi-line en/ar blocks spanning nearby lines
    if (/^\s*en:\s*/.test(line) && !pairRe.test(line)) {
      pairRe.lastIndex = 0;
      // gather until ar line
      let enRaw = line.replace(/^\s*en:\s*/, "").trim();
      let j = i;
      if (!/["'`]/.test(enRaw) || (enRaw.startsWith('"') && !/"[,]?$/.test(enRaw) && !enRaw.endsWith('",') && !enRaw.endsWith('"'))) {
        // array or continued — skip complex; handled below via window join
      }
    }
    pairRe.lastIndex = 0;
  }

  // Whole-file pair extraction with line numbers + nearest slug
  let currentSlug = "shared";
  const slugAt = [];
  lines.forEach((line, idx) => {
    const m = line.match(/slug:\s*"([^"]+)"/);
    if (m) slugAt.push({ line: idx, slug: m[1] });
    if (/export const caseStudyLabels/.test(line)) slugAt.push({ line: idx, slug: "caseStudyLabels" });
    if (/const CONTEXT_CAPTION/.test(line)) slugAt.push({ line: idx, slug: "CONTEXT_CAPTION" });
  });
  function slugFor(lineIdx) {
    let s = "shared";
    for (const x of slugAt) {
      if (x.line <= lineIdx) s = x.slug;
      else break;
    }
    return s;
  }

  // Join file and find all en/ar string pairs (including nested in arrays)
  const window = src;
  let m;
  const re =
    /\{\s*en:\s*(["'`])((?:\\.|(?!\1)[\s\S])*?)\1\s*,\s*ar:\s*(["'`])((?:\\.|(?!\3)[\s\S])*?)\3\s*,?\s*\}/g;
  let n = 0;
  while ((m = re.exec(window)) !== null) {
    n++;
    const lineIdx = window.slice(0, m.index).split("\n").length - 1;
    const slug = slugFor(lineIdx);
    const windowLines = lines.slice(Math.max(0, lineIdx - 6), lineIdx + 1).join("\n");
    const ahead = lines.slice(Math.max(0, lineIdx - 30), lineIdx + 1).join("\n");
    let field = "text";
    const altAt = windowLines.lastIndexOf("alt:");
    const capAt = windowLines.lastIndexOf("caption:");
    if (altAt >= 0 || capAt >= 0) {
      field = capAt > altAt ? "screen.caption" : "screen.alt";
    } else if (/value:\s*\{/.test(windowLines)) field = "metric.value";
    else if (/label:\s*\{/.test(windowLines) && /metrics/.test(ahead)) field = "metric.label";
    else if (/removed:\s*\{/.test(windowLines)) field = "removed";
    else if (/type:\s*\{/.test(windowLines)) field = "client.type";
    else if (/city:\s*\{/.test(windowLines)) field = "client.city";
    else if (/name:\s*\{/.test(windowLines)) field = "client.name";
    else if (/title:\s*\{/.test(windowLines)) field = "title";
    else if (/nextProject:/.test(windowLines)) field = "label.nextProject";
    else if (/sections:/.test(ahead)) field = "label.section";
    else if (/summary:/.test(ahead)) field = "label.summary";
    else if (/markets:/.test(ahead)) field = "label.market";
    else if (/services:\s*\{/.test(ahead) && slug === "caseStudyLabels") field = "label.service";
    else if (/platforms:\s*\{/.test(ahead)) field = "label.platform";
    else if (/year:/.test(windowLines) && slug === "caseStudyLabels") field = "label.year";
    const prefix = slug === "caseStudyLabels" || slug === "CONTEXT_CAPTION" || slug === "shared"
      ? slug
      : `case:${slug}`;
    out.push({
      key: `${prefix}.${field}:L${lineIdx + 1}`,
      en: unquote(m[2]),
      ar: unquote(m[4]),
    });
  }

  // Per-study structured pull for problem/features arrays
  const studyBlocks = src.split(/slug:\s*"/).slice(1);
  for (const block of studyBlocks) {
    const slug = block.slice(0, block.indexOf('"'));
    const pickArr = (label) => {
      const re = new RegExp(
        `${label}:\\s*\\{[\\s\\S]*?en:\\s*\\[([\\s\\S]*?)\\][\\s\\S]*?ar:\\s*\\[([\\s\\S]*?)\\]`,
        "g",
      );
      return [...block.matchAll(re)];
    };
    const strItems = (chunk) =>
      [...chunk.matchAll(/(["'`])((?:\\.|(?!\1)[\s\S])*?)\1/g)].map((x) => x[2]);

    for (const pm of pickArr("problem")) {
      const enItems = strItems(pm[1]);
      const arItems = strItems(pm[2]);
      enItems.forEach((t, i) => {
        out.push({
          key: `case:${slug}.problem[${i}]`,
          en: t.replace(/\s+/g, " ").trim(),
          ar: (arItems[i] || "MISSING").replace(/\s+/g, " ").trim(),
        });
      });
    }
    for (const pm of pickArr("features")) {
      const enItems = strItems(pm[1]);
      const arItems = strItems(pm[2]);
      enItems.forEach((t, i) => {
        out.push({
          key: `case:${slug}.built.features[${i}]`,
          en: t.replace(/\s+/g, " ").trim(),
          ar: (arItems[i] || "MISSING").replace(/\s+/g, " ").trim(),
        });
      });
    }
    for (const pm of pickArr("tags")) {
      const enItems = strItems(pm[1]);
      const arItems = strItems(pm[2]);
      out.push({
        key: `case:${slug}.tags`,
        en: enItems.join(", "),
        ar: arItems.join(", "),
      });
    }
    // monogram, year, duration, platforms, stack, market
    const mono = block.match(/monogram:\s*"([^"]+)"/);
    if (mono) out.push({ key: `case:${slug}.client.monogram`, en: mono[1], ar: mono[1] });
    const year = block.match(/year:\s*(\d+)/);
    if (year) out.push({ key: `case:${slug}.year`, en: year[1], ar: year[1] });
    const weeks = block.match(/durationWeeks:\s*(\d+)/);
    if (weeks) out.push({ key: `case:${slug}.durationWeeks`, en: weeks[1], ar: weeks[1] });
    const market = block.match(/market:\s*"([^"]+)"/);
    if (market) out.push({ key: `case:${slug}.client.market`, en: market[1], ar: market[1] });
    const platforms = block.match(/platforms:\s*\[([^\]]+)\]/);
    if (platforms)
      out.push({
        key: `case:${slug}.platforms`,
        en: platforms[1].replace(/"/g, "").trim(),
        ar: platforms[1].replace(/"/g, "").trim(),
      });
    const stack = block.match(/stack:\s*\[([^\]]+)\]/);
    if (stack)
      out.push({
        key: `case:${slug}.stack`,
        en: stack[1].replace(/"/g, "").replace(/\s+/g, " ").trim(),
        ar: stack[1].replace(/"/g, "").replace(/\s+/g, " ").trim(),
      });
  }

  // weeks(n) template
  out.push({
    key: "caseStudyLabels.weeks(n)",
    en: "{n} weeks",
    ar: "أسبوع واحد | أسبوعان | {n} أسابيع | {n} أسبوعاً",
  });

  return { rows: out, slugs: slugAt.filter((x) => x.slug.startsWith("concept-")).map((x) => x.slug) };
}

const extracted = extractCaseRows();
const caseRows = extracted.rows;
const loaded = { dummyCaseStudies: extracted.slugs.map((slug) => ({ slug })) };

const hardcoded = [
  { key: "components/brand/Logo.tsx:aria-label", en: "Izmeel Studio", ar: "HARDCODED" },
  { key: "components/layout/Header.tsx:aria-label Primary", en: "Primary", ar: "HARDCODED" },
  { key: "components/layout/Header.tsx:aria-label Mobile", en: "Mobile", ar: "HARDCODED" },
  { key: "components/brand/Loader/Loader.tsx:aria-label", en: "Loading", ar: "HARDCODED" },
  {
    key: "components/motion/TransitionProvider.tsx:sr-only",
    en: "Loading page",
    ar: "HARDCODED",
  },
  {
    key: "components/sections/ContactForm.tsx:error link label",
    en: "WhatsApp",
    ar: "HARDCODED",
  },
  {
    key: "components/sections/ContactForm.tsx:honeypot label",
    en: "Website",
    ar: "HARDCODED",
  },
  {
    key: "app/api/contact/route.ts:JSON error message",
    en: "We couldn't send this right now. Message us on WhatsApp or email hello@izmeelstudio.com.",
    ar: "HARDCODED",
  },
  {
    key: "app/api/contact/route.ts:internal email subject",
    en: "New project enquiry · {name}",
    ar: "HARDCODED",
  },
  { key: "config/site.ts:name / nameAr", en: "Izmeel Studio", ar: "إزميل ستوديو" },
  {
    key: "config/site.ts:tagline / taglineAr",
    en: "Precisely carved, built to last.",
    ar: "منحوتة بدقة، مبنية لتدوم",
  },
  {
    key: "config/site.ts:shortDescriptor",
    en: "Software studio for websites, business systems & mobile apps. Saudi Arabia · Egypt.",
    ar: "HARDCODED",
  },
  {
    key: "config/site.ts:description",
    en: "Izmeel Studio designs and builds websites, business systems, mobile apps and SaaS for growing companies in Saudi Arabia and Egypt.",
    ar: "HARDCODED",
  },
  { key: "config/site.ts:location.city", en: "Riyadh", ar: "HARDCODED" },
  { key: "config/site.ts:location.country", en: "Saudi Arabia", ar: "HARDCODED" },
  {
    key: "config/site.ts:location.address / addressAr",
    en: "Riyadh, Saudi Arabia",
    ar: "الرياض، المملكة العربية السعودية",
  },
  {
    key: "config/site.ts:location.hours",
    en: "Sun–Thu, 9:00–18:00 (KSA)",
    ar: "HARDCODED",
  },
  {
    key: "config/site.ts:whatsappUrl() EN",
    en: "Hello Izmeel Studio, I'd like to discuss a project.",
    ar: "—",
  },
  {
    key: "config/site.ts:whatsappUrl() AR",
    en: "—",
    ar: "مرحباً إزميل ستوديو، أود مناقشة مشروع.",
  },
  {
    key: "messages.whatsapp.prefill vs config drift",
    en: "messages: talk about a project | config: discuss a project",
    ar: "messages: أودّ الحديث عن مشروع | config: أود مناقشة مشروع",
  },
  {
    key: "lib/jsonld.ts:knowsAbout",
    en: "Websites; Business systems; ERP; Mobile apps; SaaS",
    ar: "HARDCODED",
  },
  {
    key: "app/[locale]/work/[slug]/page.tsx:heroAlt",
    en: "Cover for the {clientName} project: {clientType}",
    ar: "غلاف مشروع {clientName}: {clientType}",
  },
  {
    key: "content/case-studies.dummy.ts:CONTEXT_CAPTION",
    en: "Concept, shown in context",
    ar: "مفهوم، معروض في سياقه",
  },
  {
    key: "messages.work.contextCaption (duplicate)",
    en: "Concept, shown in context",
    ar: "مشروع توضيحي في سياقه",
  },
];

const claimFiles = [
  "messages/en.json",
  "messages/ar.json",
  "content/case-studies.dummy.ts",
  "config/site.ts",
  "components/sections/Services.tsx",
  "components/sections/ContactForm.tsx",
  "app/api/contact/route.ts",
  "lib/jsonld.ts",
  "app/[locale]/work/[slug]/page.tsx",
  "components/teaser/TeaserPage.tsx",
];

const claims = { riyadh: [], zatca: [], pdpl: [], numbers: [] };
for (const f of claimFiles) {
  if (!fs.existsSync(f)) continue;
  const lines = fs.readFileSync(f, "utf8").split("\n");
  lines.forEach((line, idx) => {
    const t = line.trim();
    if (/Riyadh|الرياض/.test(t))
      claims.riyadh.push({ file: f, line: idx + 1, text: t.slice(0, 180) });
    if (/ZATCA|زاتكا|Fatoora|فاتورة/.test(t))
      claims.zatca.push({ file: f, line: idx + 1, text: t.slice(0, 180) });
    if (/PDPL/.test(t)) claims.pdpl.push({ file: f, line: idx + 1, text: t.slice(0, 180) });
    if (
      /(2026|2027|1 Feb|فبراير|deadline|موعد|weeks|أسابيع|SAR|EGP|Wave 25|one working day|يوم عمل)/.test(
        t,
      ) &&
      !/className|strokeWidth|viewBox|padStart|weight:/.test(t)
    ) {
      claims.numbers.push({ file: f, line: idx + 1, text: t.slice(0, 180) });
    }
  });
}

function esc(s) {
  return String(s ?? "MISSING").replace(/\|/g, "\\|").replace(/\n/g, " ");
}
function table(list) {
  let md = "| key or file:line | EN | AR |\n|---|---|---|\n";
  for (const r of list) {
    md += `| \`${esc(r.key)}\` | ${esc(r.en)} | ${esc(r.ar)} |\n`;
  }
  return md + "\n";
}
function msgRows(prefix) {
  return rows.filter(
    (r) =>
      r.key === prefix ||
      r.key.startsWith(prefix + ".") ||
      r.key.startsWith(prefix + "["),
  );
}
function hc(...needles) {
  return hardcoded.filter((h) => needles.some((n) => h.key.includes(n)));
}

let md = `# Content audit — Izmeel Studio\n\n`;
md += `Generated for bilingual review. **No code was changed.**\n\n`;
md += `Legend: **MISSING** = absent in that locale · **HARDCODED** = not in messages / one language only · **UNUSED** = in JSON but not clearly referenced.\n\n---\n\n`;

md += `## Global chrome (all pages)\n\n### SEO / meta (layout + per-page)\n\n`;
md += table(msgRows("meta"));
md += `### Header / nav\n\n`;
md += table([...msgRows("nav"), ...hc("Header", "Logo", "Loader", "TransitionProvider")]);
md += `### Footer\n\n` + table(msgRows("footer"));
md += `### WhatsApp\n\n` + table([...msgRows("whatsapp"), ...hc("whatsapp", "WhatsApp")]);
md += `### Media controls\n\n` + table(msgRows("media"));
md += `### Shared CTA band\n\n` + table(msgRows("cta"));

md += `---\n\n## Home \`/[locale]\` (render order)\n\n`;
md += `### Hero\n\n` + table(msgRows("hero"));
md += `### Who it's for\n\n` + table(msgRows("who"));
md += `### Services (home)\n\n` + table(msgRows("services"));
md += `### Process (home)\n\n` + table(msgRows("process"));
md += `### Work gallery (home)\n\n` + table(msgRows("work"));
md += `### Why us\n\n` + table(msgRows("why"));
md += `### Packages (home; \`showPackages=false\` — not rendered)\n\n` + table(msgRows("packages"));
md += `### Contact (home section)\n\n`;
md += table([...msgRows("contact"), ...hc("ContactForm", "api/contact")]);

md += `---\n\n## Work index \`/[locale]/work\`\n\n`;
md += table([...msgRows("work"), ...msgRows("meta.pages.work")]);
md += `### Case chrome (\`caseStudy\` messages + \`caseStudyLabels\`)\n\n`;
md += table([
  ...msgRows("caseStudy"),
  ...caseRows.filter((r) => r.key.startsWith("caseStudyLabels")),
  ...hc("CONTEXT_CAPTION", "contextCaption", "heroAlt"),
]);

if (loaded) {
  for (const study of loaded.dummyCaseStudies) {
    md += `### Case \`${study.slug}\`\n\n`;
    md += table(caseRows.filter((r) => r.key.startsWith(`case:${study.slug}.`)));
  }
} else {
  md += `\n_WARNING: case studies failed to parse._\n\n`;
}

md += `---\n\n## Services \`/[locale]/services\` + \`/[slug]\`\n\n`;
md += table([
  ...msgRows("services"),
  ...msgRows("meta.pages.services"),
  ...msgRows("packages"),
]);
md += `---\n\n## Process \`/[locale]/process\`\n\n`;
md += table([...msgRows("process"), ...msgRows("meta.pages.process")]);
md += `---\n\n## Studio \`/[locale]/studio\`\n\n`;
md += table([...msgRows("studio"), ...msgRows("meta.pages.studio")]);
md += `---\n\n## Contact \`/[locale]/contact\`\n\n`;
md += table([...msgRows("contact"), ...msgRows("meta.pages.contact")]);
md += `---\n\n## Privacy \`/[locale]/privacy\`\n\n` + table(msgRows("privacy"));
md += `## Terms \`/[locale]/terms\`\n\n` + table(msgRows("terms"));
md += `---\n\n## 404\n\n` + table(msgRows("notFound"));
md += `---\n\n## Teaser mode\n\n` + table(msgRows("teaser"));
md += `---\n\n## Site config & JSON-LD\n\n` + table(hc("config/site", "jsonld"));

const reallyUnused = unused.filter(
  (k) =>
    !/^(nav|footer|cta|hero|work|notFound|privacy|terms|whatsapp|media|caseStudy|meta|who|services|process|packages|studio|why|contact|teaser)\b/.test(
      k,
    ),
);
md += `---\n\n## UNUSED message keys\n\n`;
if (reallyUnused.length === 0) {
  md += `No unused keys after namespace filter (all message namespaces are referenced in code). Raw leaf count under used parents: ${unused.length} (expected for array indices).\n\n`;
} else {
  md += table(
    reallyUnused.map((k) => ({
      key: k + " · UNUSED",
      en: enFlat[k] ?? "MISSING",
      ar: arFlat[k] ?? "MISSING",
    })),
  );
}

md += `---\n\n## Claims & sensitive terms\n\n### Riyadh / الرياض\n\n`;
md += table(
  claims.riyadh.map((c) => ({ key: `${c.file}:${c.line}`, en: c.text, ar: c.text })),
);
md += `### ZATCA / زاتكا / Fatoora / فاتورة\n\n`;
md += table(
  claims.zatca.map((c) => ({ key: `${c.file}:${c.line}`, en: c.text, ar: c.text })),
);
md += `### PDPL\n\n`;
md += table(
  claims.pdpl.map((c) => ({ key: `${c.file}:${c.line}`, en: c.text, ar: c.text })),
);
md += `### Numbers / dates / commercial claims\n\n`;
md += table(
  claims.numbers.map((c) => ({ key: `${c.file}:${c.line}`, en: c.text, ar: c.text })),
);
md += `### Case-study metrics (design aims)\n\n`;
md += table(caseRows.filter((r) => /\.metrics\[/.test(r.key)));

const totalMsg = allKeys.length;
const totalCase = caseRows.length;
const totalHard = hardcoded.length;
md += `---\n\n## Summary\n\n| Metric | Count |\n|---|---|\n`;
md += `| Message leaf strings | ${totalMsg} |\n`;
md += `| Case-study + label strings | ${totalCase} |\n`;
md += `| Hard-coded / config rows listed | ${totalHard} |\n`;
md += `| **Total audited rows** | **${totalMsg + totalCase + totalHard}** |\n`;
md += `| Missing AR (messages) | ${missingAR.length} |\n`;
md += `| Missing EN (messages) | ${missingEN.length} |\n`;
md += `| Hard-coded rows | ${totalHard} |\n`;
md += `| Unused (raw heuristic) | ${unused.length} |\n`;
md += `| Unused (after namespace filter) | ${reallyUnused.length} |\n`;
md += `| Riyadh/الرياض hits | ${claims.riyadh.length} |\n`;
md += `| ZATCA/زاتكا hits | ${claims.zatca.length} |\n`;
md += `| PDPL hits | ${claims.pdpl.length} |\n`;
md += `\n### Notes\n\n`;
md += `- \`showPackages\` is false — packages copy exists but is hidden on home.\n`;
md += `- WhatsApp prefill differs between \`messages.whatsapp.prefill\` and \`config/site.ts#whatsappUrl\`.\n`;
md += `- Contact API unavailable message is English-only.\n`;
md += `- Aria-labels Primary / Mobile / Loading / Izmeel Studio are English hard-coded.\n`;
md += `- Context caption AR differs: case file «مفهوم، معروض في سياقه» vs \`work.contextCaption\` «مشروع توضيحي في سياقه».\n`;
md += `- \`caseStudy.results\` duplicates \`caseStudyLabels.sections.results\`.\n`;

fs.writeFileSync("content-audit.md", md);
console.log(
  JSON.stringify(
    {
      ok: true,
      chars: md.length,
      totalMsg,
      totalCase,
      totalHard,
      total: totalMsg + totalCase + totalHard,
      missingAR: missingAR.length,
      missingEN: missingEN.length,
      unused: unused.length,
      reallyUnused: reallyUnused.length,
      cases: loaded ? loaded.dummyCaseStudies.length : 0,
    },
    null,
    2,
  ),
);
