/**
 * Remaster Work covers + loop posters onto a Marble plate with soft shadow.
 * Keeps the real UI pixels (no generative fill). Backups live in qa/work-media-backup/.
 */
import sharp from "sharp";
import { mkdirSync, existsSync, writeFileSync } from "fs";
import { join } from "path";
import { spawnSync } from "child_process";

const ROOT = process.cwd();
const W = 1600;
const H = 1000;
const MARBLE = { r: 246, g: 244, b: 239 };
const MARBLE_DEEP = { r: 232, g: 228, b: 220 };

const PROJECTS = [
  { slug: "concept-nakheel-dental", name: "nakheel" },
  { slug: "concept-rawasi-materials", name: "rawasi" },
  { slug: "concept-masar-logistics", name: "masar" },
  { slug: "concept-daftar", name: "daftar" },
  { slug: "concept-alwaha-real-estate", name: "alwaha" },
  { slug: "concept-tamr-coffee", name: "tamr" },
];

function plateSvg() {
  return Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F6F4EF"/>
      <stop offset="55%" stop-color="#EEEBE4"/>
      <stop offset="100%" stop-color="#E8E4DC"/>
    </linearGradient>
    <pattern id="grain" width="120" height="120" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="20" r="0.8" fill="#D9D4CA" opacity="0.35"/>
      <circle cx="48" cy="64" r="0.6" fill="#D9D4CA" opacity="0.25"/>
      <circle cx="90" cy="30" r="0.7" fill="#D9D4CA" opacity="0.28"/>
      <circle cx="70" cy="100" r="0.5" fill="#D9D4CA" opacity="0.22"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect width="${W}" height="${H}" fill="url(#grain)"/>
  <path d="M0 0 H${W} V${Math.round(W * 0.08 * 0.4663)} L${Math.round(W * 0.92)} 0 Z" fill="#D9D4CA" opacity="0.22"/>
</svg>`);
}

async function remasterOne({ slug, name }) {
  const coverPath = join(ROOT, `public/media/work/${slug}/${name}-cover.webp`);
  const posterPath = join(ROOT, `public/media/work-loops/${slug}-poster.webp`);
  if (!existsSync(coverPath)) throw new Error(`missing ${coverPath}`);

  const ui = sharp(coverPath).ensureAlpha();
  const meta = await ui.metadata();
  const srcW = meta.width || W;
  const srcH = meta.height || H;

  // Fit UI into ~74% of the plate so the Marble margin survives card crop + parallax
  const maxInnerW = Math.round(W * 0.74);
  const maxInnerH = Math.round(H * 0.72);
  const scale = Math.min(maxInnerW / srcW, maxInnerH / srcH);
  const innerW = Math.round(srcW * scale);
  const innerH = Math.round(srcH * scale);
  const left = Math.round((W - innerW) / 2);
  const top = Math.round((H - innerH) / 2);

  const resized = await sharp(coverPath)
    .resize(innerW, innerH, { fit: "fill" })
    .webp({ quality: 88 })
    .toBuffer();

  // Soft shadow under the card
  const shadowPad = 28;
  const shadow = await sharp({
    create: {
      width: innerW + shadowPad * 2,
      height: innerH + shadowPad * 2,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      {
        input: await sharp({
          create: {
            width: innerW,
            height: innerH,
            channels: 4,
            background: { r: 22, g: 27, b: 33, alpha: 0.45 },
          },
        })
          .blur(22)
          .png()
          .toBuffer(),
        left: shadowPad,
        top: shadowPad + 10,
      },
    ])
    .png()
    .toBuffer();

  // Hairline frame
  const frameSvg = Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${innerW}" height="${innerH}">
  <rect x="0.5" y="0.5" width="${innerW - 1}" height="${innerH - 1}"
    fill="none" stroke="#161B21" stroke-opacity="0.18" stroke-width="1"/>
  <rect x="0" y="0" width="${innerW}" height="2" fill="#00A8A0" opacity="0.55"/>
</svg>`);

  const plate = await sharp(plateSvg()).png().toBuffer();

  const out = await sharp(plate)
    .composite([
      { input: shadow, left: left - shadowPad, top: top - shadowPad },
      { input: resized, left, top },
      { input: frameSvg, left, top },
    ])
    .webp({ quality: 86 })
    .toBuffer();

  await sharp(out).toFile(coverPath);
  await sharp(out).toFile(posterPath);
  return { slug, innerW, innerH };
}

function makeLoop(slug) {
  const poster = join(ROOT, `public/media/work-loops/${slug}-poster.webp`);
  const mp4 = join(ROOT, `public/media/work-loops/${slug}.mp4`);
  const webm = join(ROOT, `public/media/work-loops/${slug}.webm`);
  // Slow punch-in 6s, then reverse for seamless ping-pong feel via filter
  // Simpler: 6s ease zoom 1.0→1.06, then concatenate reverse
  const tmpFwd = join(ROOT, `qa/work-media-backup/${slug}-fwd.mp4`);
  const tmpRev = join(ROOT, `qa/work-media-backup/${slug}-rev.mp4`);
  mkdirSync(join(ROOT, "qa/work-media-backup"), { recursive: true });

  const fwd = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-loop",
      "1",
      "-i",
      poster,
      "-vf",
      "scale=1600:1000:force_original_aspect_ratio=decrease,pad=1600:1000:(ow-iw)/2:(oh-ih)/2,zoompan=z='min(1.06,1+0.01*on/150)':d=180:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1600x1000:fps=30",
      "-t",
      "6",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-an",
      tmpFwd,
    ],
    { encoding: "utf8" },
  );
  if (fwd.status !== 0) {
    console.error(fwd.stderr?.slice(-800));
    throw new Error(`ffmpeg fwd failed for ${slug}`);
  }

  const rev = spawnSync(
    "ffmpeg",
    ["-y", "-i", tmpFwd, "-vf", "reverse", "-an", tmpRev],
    { encoding: "utf8" },
  );
  if (rev.status !== 0) throw new Error(`ffmpeg rev failed for ${slug}`);

  const list = join(ROOT, `qa/work-media-backup/${slug}-concat.txt`);
  writeFileSync(list, `file '${tmpFwd}'\nfile '${tmpRev}'\n`);

  const cat = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-f",
      "concat",
      "-safe",
      "0",
      "-i",
      list,
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-an",
      mp4,
    ],
    { encoding: "utf8" },
  );
  if (cat.status !== 0) {
    console.error(cat.stderr?.slice(-800));
    throw new Error(`ffmpeg concat failed for ${slug}`);
  }

  const wv = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      mp4,
      "-c:v",
      "libvpx-vp9",
      "-b:v",
      "0",
      "-crf",
      "34",
      "-an",
      webm,
    ],
    { encoding: "utf8" },
  );
  if (wv.status !== 0) {
    console.error(wv.stderr?.slice(-800));
    throw new Error(`ffmpeg webm failed for ${slug}`);
  }

  return { mp4, webm };
}

const results = [];
for (const p of PROJECTS) {
  const r = await remasterOne(p);
  console.log("remastered", p.slug, r.innerW, "x", r.innerH);
  results.push(r);
}

console.log("building loops…");
for (const p of PROJECTS) {
  makeLoop(p.slug);
  console.log("loop", p.slug);
}

console.log("done", results.length);
