// Generates placeholder 1200x630 OG images (Obsidian, official lockup, tagline).
import sharp from "sharp";
import fs from "node:fs";

const W = 1200, H = 630;
const lockup = await sharp("public/brand/lockup/izmeel-lockup-horizontal-dark-transparent.svg", { density: 96, limitInputPixels: false })
  .resize({ width: 560 }).png().toBuffer();
const lm = await sharp(lockup).metadata();

const slides = {
  en: { text: "Precisely carved, built to last.", dir: "ltr" },
  ar: { text: "منحوتة بدقة، مبنية لتدوم", dir: "rtl" },
};
fs.mkdirSync("public/brand/social", { recursive: true });
for (const [loc, { text }] of Object.entries(slides)) {
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="#161B21"/>
    <text x="${W / 2}" y="${H / 2 + lm.height / 2 + 70}" text-anchor="middle" font-family="Space Grotesk, IBM Plex Sans Arabic, Helvetica, Arial, sans-serif" font-size="40" fill="#D9D4CA">${text}</text>
  </svg>`);
  await sharp(svg)
    .composite([{ input: lockup, left: Math.round((W - lm.width) / 2), top: Math.round(H / 2 - lm.height / 2 - 30) }])
    .png().toFile(`public/brand/social/og-${loc}.png`);
}
console.log("ok");
