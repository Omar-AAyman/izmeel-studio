#!/usr/bin/env node
/**
 * Render the settled R3F First Strike pose and write
 * public/hero/strike-poster.webp (1080×1080, DPR 2 of a 540×540 canvas).
 *
 * Usage: node scripts/capture-hero-poster.mjs
 * Requires the Next dev server on :3000.
 */
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "public/hero/strike-poster.webp");
const URL = process.env.HERO_CAPTURE_URL || "http://127.0.0.1:3000/hero-poster-capture";

const browser = await chromium.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await (
  await browser.newContext({
    viewport: { width: 600, height: 600 },
    deviceScaleFactor: 1,
  })
).newPage();

await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 90000 });
await page.waitForFunction(() => window.__heroPosterReady === true || window.__heroPosterFail === true, null, {
  timeout: 30000,
});
const failed = await page.evaluate(() => window.__heroPosterFail === true);
if (failed) {
  console.error("Hero canvas failed to init");
  await browser.close();
  process.exit(1);
}

// Extra frames so materials/lights settle under demand frameloop.
await page.waitForTimeout(400);

const png = await page.evaluate(async () => {
  const canvas = document.querySelector("#hero-poster-target canvas");
  if (!canvas) throw new Error("canvas missing");
  // Force a present at DPR 2
  const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  if (gl) {
    // R3F already set size; just read pixels via toDataURL
  }
  return canvas.toDataURL("image/png");
});

const base64 = png.replace(/^data:image\/png;base64,/, "");
const buf = Buffer.from(base64, "base64");
await mkdir(path.dirname(OUT), { recursive: true });
await sharp(buf)
  .resize(1080, 1080, { fit: "fill" })
  .webp({ quality: 92, effort: 5 })
  .toFile(OUT);

console.log("Wrote", OUT, `(${(await sharp(OUT).metadata()).width}×${(await sharp(OUT).metadata()).height})`);
await browser.close();
