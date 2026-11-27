import { chromium } from "@playwright/test";
import { mkdirSync } from "fs";
import { join } from "path";

const BASE = process.env.BASE_URL || "http://127.0.0.1:3200";
const OUT = join(process.cwd(), "qa", "phase1");
mkdirSync(OUT, { recursive: true });

const pages = [
  { name: "home", path: "" },
  { name: "work", path: "/work" },
  { name: "case", path: "/work/concept-nakheel-dental" },
  { name: "contact", path: "/contact" },
  { name: "404", path: "/this-route-does-not-exist" },
];

const viewports = [
  { name: "1440", size: { width: 1440, height: 900 } },
  { name: "390", size: { width: 390, height: 844 } },
];

async function shot(page, file) {
  await page.waitForTimeout(800);
  await page.screenshot({ path: join(OUT, file), fullPage: false });
}

async function run() {
  const browser = await chromium.launch();
  for (const locale of ["en", "ar"]) {
    for (const vp of viewports) {
      const context = await browser.newContext({
        viewport: vp.size,
        locale: locale === "ar" ? "ar-SA" : "en-US",
      });
      const page = await context.newPage();
      for (const p of pages) {
        await page.goto(`${BASE}/${locale}${p.path}`, {
          waitUntil: "networkidle",
        });
        await shot(page, `${locale}-${p.name}-${vp.name}.png`);
      }
      // Home section anchors for 5-second test
      await page.goto(`${BASE}/${locale}`, { waitUntil: "networkidle" });
      for (const id of ["top", "services", "process", "work", "contact"]) {
        const el = page.locator(`#${id}`).first();
        if (await el.count()) {
          await el.scrollIntoViewIfNeeded();
          await shot(page, `${locale}-section-${id}-${vp.name}.png`);
        }
      }
      await context.close();
    }
  }
  await browser.close();
  console.log(`Screenshots written to ${OUT}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
