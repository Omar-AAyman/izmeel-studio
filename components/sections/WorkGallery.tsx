"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import { registerGsap, gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { ConceptBadge } from "@/components/brand/ConceptBadge";
import { Button } from "@/components/ui/Button";
import { LazyVideo } from "@/components/media/LazyVideo";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { FlipLink } from "@/components/motion/FlipLink";
import { useForcedReduce } from "@/components/motion/useForcedReduce";

export type WorkCardData = {
  slug: string;
  title: string;
  clientType: string;
  /** One-line result, e.g. "−38% · no-shows". */
  result: string;
  tags: string[];
  /** Case-page hero still (what the Flip lands on). */
  cover: string;
  /** Card poster when there is no loop. */
  poster: string;
  loop?: { poster: string; mp4?: string; webm?: string };
  concept: boolean;
};

function scrollToY(y: number) {
  const lenis = window.__izLenis;
  if (lenis) lenis.scrollTo(y, { duration: 1.1 });
  else window.scrollTo({ top: y, behavior: "smooth" });
}

/**
 * 3.5 Work. Desktop: pinned horizontal track (inner [data-pin] only) with a progress hairline,
 * previews that play only while their card is in the middle band, and a Flip into the case study.
 * Mobile: native scroll-snap carousel (85vw), no pin, no Flip. Reduced: 2-col poster grid.
 * Layout per mode is CSS (pins.css); GSAP only drives the desktop track.
 */
export function WorkGallery({ studies, locale }: { studies: WorkCardData[]; locale: string }) {
  const t = useTranslations("work");
  const tHero = useTranslations("hero");
  const rootRef = useRef<HTMLElement>(null);
  const forcedReduce = useForcedReduce();
  /** null = not in the pinned track (cards use their own visibility rule); Set = slugs in the centre band. */
  const [playing, setPlaying] = useState<Set<string> | null>(null);

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      if (!root || forcedReduce) return;

      const pin = root.querySelector<HTMLElement>("[data-pin]");
      const track = root.querySelector<HTMLElement>("[data-track]");
      const progress = root.querySelector<HTMLElement>("[data-progress]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-case]", root);
      if (!pin || !track || !progress || cards.length === 0) return;
      const rtl = document.dir === "rtl";
      const dir = rtl ? 1 : -1;

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop } = ctx.conditions as {
            desktop: boolean;
            mobile: boolean;
            reduce: boolean;
          };
          if (!desktop) return; // mobile = CSS carousel, reduce = CSS grid

          const maxMove = () => Math.max(1, track.scrollWidth - window.innerWidth);
          const setProgress = gsap.quickSetter(progress, "scaleX");

          const tween = gsap.to(track, {
            x: () => maxMove() * dir,
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              pin,
              start: "top top+=80",
              end: () => "+=" + maxMove(),
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => setProgress(self.progress),
            },
          });
          const st = tween.scrollTrigger!;

          // RTL mirrors every horizontal trigger position.
          const [enterAt, leaveAt] = rtl ? ["right left", "left right"] : ["left right", "right left"];
          const [playAt, stopAt] = rtl ? ["right 34%", "left 67%"] : ["left 66%", "right 33%"];
          const titleAt = rtl ? "right 20%" : "left 80%";

          // Cards laid out at progress 0 (layout box, ignoring the track's current x).
          const x0 = Number(gsap.getProperty(track, "x")) || 0;
          const vw = window.innerWidth;
          const restRect = (c: HTMLElement) => {
            const r = c.getBoundingClientRect();
            return { left: r.left - x0, right: r.right - x0 };
          };

          const live = new Set<string>();
          cards.forEach((c) => {
            const r = restRect(c);
            // Same band as the play trigger below, mirrored in RTL.
            const inBand = rtl
              ? r.right > vw * 0.34 && r.left < vw * 0.67
              : r.left < vw * 0.66 && r.right > vw * 0.33;
            if (inBand) live.add(c.dataset.slug!);
          });
          setPlaying(new Set(live));

          cards.forEach((c) => {
            const slug = c.dataset.slug!;
            const par = c.querySelector<HTMLElement>("[data-parallax]");
            const title = c.querySelector<HTMLElement>("[data-title]");

            // Media drifts inside its frame (brief: xPercent ±8). Light scale only — heavy scale cropped v5 plates.
            if (par) {
              gsap.fromTo(
                par,
                { xPercent: rtl ? 8 : -8, scale: 1.06 },
                {
                  xPercent: rtl ? -8 : 8,
                  scale: 1.06,
                  ease: "none",
                  scrollTrigger: {
                    trigger: c,
                    containerAnimation: tween,
                    start: enterAt,
                    end: leaveAt,
                    scrub: true,
                  },
                },
              );
            }

            // Loop plays while the card is in the middle band, pauses otherwise.
            ScrollTrigger.create({
              trigger: c,
              containerAnimation: tween,
              start: playAt,
              end: stopAt,
              onToggle: (self) => {
                if (self.isActive) live.add(slug);
                else live.delete(slug);
                setPlaying(new Set(live));
              },
            });

            // Title lines reveal once, driven by the track position.
            if (title) {
              const reveal = () => {
                SplitText.create(title, {
                  type: "lines",
                  mask: "lines",
                  autoSplit: true,
                  onSplit(self) {
                    return gsap.from(self.lines, {
                      yPercent: 105,
                      duration: 0.7,
                      stagger: 0.08,
                      ease: "strike",
                      onComplete: () => self.revert(),
                    });
                  },
                });
              };
              const r = restRect(c);
              const visibleAtStart = rtl ? r.right > vw * 0.2 : r.left < vw * 0.8;
              if (visibleAtStart) {
                ScrollTrigger.create({ trigger: c, start: "top 85%", once: true, onEnter: reveal });
              } else {
                ScrollTrigger.create({
                  trigger: c,
                  containerAnimation: tween,
                  start: titleAt,
                  once: true,
                  onEnter: reveal,
                });
              }
            }
          });

          // Keyboard: bring a focused, off-screen card into view by scrolling the pin.
          const onFocusIn = (e: FocusEvent) => {
            const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
            if (!card) return;
            const cr = card.getBoundingClientRect();
            if (cr.left >= 0 && cr.right <= window.innerWidth) return;
            const tr = track.getBoundingClientRect();
            const cs = getComputedStyle(track);
            const rel = rtl ? tr.right - cr.right : cr.left - tr.left;
            const pad = parseFloat(rtl ? cs.paddingRight : cs.paddingLeft) || 0;
            const offset = gsap.utils.clamp(0, maxMove(), rel - pad);
            scrollToY(st.start + (offset / maxMove()) * (st.end - st.start));
          };
          track.addEventListener("focusin", onFocusIn);

          document.fonts?.ready?.then(() => ScrollTrigger.refresh()).catch(() => {});
          // v5 posters/loops can settle late; refresh pin distance once media is ready
          const media = Array.from(root.querySelectorAll<HTMLImageElement | HTMLVideoElement>("img, video"));
          let pending = media.length;
          const onMedia = () => {
            pending -= 1;
            if (pending <= 0) ScrollTrigger.refresh();
          };
          media.forEach((el) => {
            if (el instanceof HTMLImageElement) {
              if (el.complete) onMedia();
              else el.addEventListener("load", onMedia, { once: true });
            } else if (el.readyState >= 1) onMedia();
            else el.addEventListener("loadeddata", onMedia, { once: true });
          });
          const safety = window.setTimeout(() => ScrollTrigger.refresh(), 1200);

          return () => {
            window.clearTimeout(safety);
            track.removeEventListener("focusin", onFocusIn);
            setPlaying(null);
          };
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [forcedReduce], revertOnUpdate: true },
  );

  const pinned = playing !== null;

  return (
    <section ref={rootRef} data-scene="work" className="section relative z-10" id="work">
      <div data-pin className="work-pin">
        <div className="container">
          <header className="pin-heading pin-heading--work">
            <SplitReveal as="h2" className="h2 pin-heading-title">
              {t("title")}
            </SplitReveal>
            <p className="body-l pin-heading-intro text-secondary">{t("intro")}</p>
            <p className="pin-heading-intro mt-3 text-sm text-stone">{t("conceptNote")}</p>
          </header>
        </div>

        <div className="work-viewport">
          <ul data-track className="work-track" aria-label={t("title")}>
            {studies.map((s, i) => {
              const loop = s.loop;
              return (
                <li key={s.slug} data-card data-case data-slug={s.slug} className="work-card">
                  <FlipLink
                    href={`/${locale}/work/${s.slug}`}
                    flipId={s.slug}
                    minWidth={1024}
                    data-cursor={t("cursorView")}
                    className="group block no-underline"
                  >
                    <div
                      data-flip-id={s.slug}
                      data-flip-hero-src={s.cover}
                      className="work-media cut-frame relative mb-4 aspect-[16/10] overflow-hidden"
                    >
                      <div data-parallax className="work-media-parallax absolute inset-0">
                        <LazyVideo
                          srcMp4={loop?.mp4}
                          srcWebm={loop?.webm}
                          poster={loop?.poster ?? s.poster}
                          alt={s.title}
                          className="work-media-video h-full w-full"
                          sizes="(min-width: 1024px) 40vw, 85vw"
                          active={playing === null ? true : playing.has(s.slug)}
                          threshold={pinned ? 0.5 : 0.6}
                          priority={i === 0}
                        />
                      </div>
                      {s.concept ? (
                        <ConceptBadge
                          label={t("concept")}
                          className="absolute start-3 top-3 z-10 shadow-[0_0_0_1px_color-mix(in_srgb,var(--marble)_18%,transparent)]"
                        />
                      ) : null}
                    </div>
                    <h3
                      data-title
                      className="h3 mb-1 text-marble transition-colors group-hover:text-edge-teal"
                    >
                      {s.title}
                    </h3>
                    {s.result ? <p className="mb-2 text-sm text-secondary">{s.result}</p> : null}
                    <p className="label">{s.tags.join(" · ")}</p>
                  </FlipLink>
                </li>
              );
            })}

            <li data-card className="work-card">
              <div className="cut-frame flex h-full min-h-[16rem] flex-col justify-center bg-[color-mix(in_srgb,var(--marble)_6%,var(--obsidian))] p-8 md:p-12">
                <h3 className="h3 mb-8">{t("nextProject")}</h3>
                <div>
                  <Button href={`/${locale}/contact`} data-cursor="Start">
                    {tHero("ctaPrimary")}
                  </Button>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div className="container mt-6">
          <div className="work-progress" aria-hidden="true">
            <span data-progress />
          </div>
        </div>
      </div>
    </section>
  );
}
