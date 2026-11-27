# Izmeel Studio: brand + media assets for the site (round 3)

Unpack in the project root: `tar xzf izmeel-assets-round3.tgz` (it merges into `public/` and adds `app-icons/` and `reference/`).

- `public/brand/icon/`: official First Strike icon (master, dark/light, mono, with/without bg), SVG + PNG. Use these files; never redraw the mark.
- `public/brand/lockup/`: official lockups (horizontal + stacked, dark/light/mono, transparent). The I in IZMEEL is plain.
- `public/brand/app-icon/`: 1024 app icon (manifest / PWA).
- `public/brand/social/`: 1080 avatar, 1640×924 Facebook cover (can serve as the default OG image after a 1200×630 crop).
- `public/brand/motion/`: official logo animation v2 (5.6 s), SILENT files only: `-1080x1080-alpha.webm` (VP9 alpha, web), `-1080x1080.mp4`, `-1920x1080.mp4`, `-1080x1920.mp4`, posters (`poster-t1.30.webp` = strike frame, `poster-t5.55.webp` / `poster-1920x1080-final.webp` = final lockup).
- `public/media/work-loops/`: one 10 s silent preview loop per dummy case study (cover → screen 1 → screen 2 → cover, slow push-in, crossfades; 1280×800, H.264 `+faststart` and VP9 WebM, ≤ 0.8 MB each) + poster.
- `app-icons/`: favicon.ico, favicon.svg (+16/32/48/180 SVG/PNG), apple-touch-icon-180.png → copy into `app/` (Next metadata files: `app/icon.svg`, `app/apple-icon.png`, `app/favicon.ico`).
- `reference/`: `izmeel-logo-animation.html` (the live SVG/JS animation and its exact beat timings: the source of truth for the hero "First Strike" moment), stills, contact strips. Reference only, don't ship.

There is no audio anywhere in this bundle, by design. The site has no sound.
