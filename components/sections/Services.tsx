"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { useGSAP } from "@gsap/react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { useForcedReduce } from "@/components/motion/useForcedReduce";
import { LazyVideo } from "@/components/media/LazyVideo";
import { Button } from "@/components/ui/Button";

/** Days until 1 Feb 2027 ZATCA Wave 25 (UTC+3). Hidden after the date. */
function zatcaDaysLeft(): number | null {
  const target = Date.parse("2027-02-01T00:00:00+03:00");
  const now = Date.now();
  if (now >= target) return null;
  return Math.ceil((target - now) / 86400000);
}

function ZatcaDeadline({ label }: { label: string }) {
  const end = zatcaDaysLeft();
  const [days, setDays] = useState(end ?? 0);
  useEffect(() => {
    if (end === null) return;
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.reducedMotion === "true";
    if (reduced) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1200);
      setDays(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end]);
  if (end === null) return null;
  return (
    <p className="text-sm text-edge-teal tabular-nums">
      <span className="font-[family-name:var(--font-display)] text-lg font-bold">{days}</span>{" "}
      {label}
    </p>
  );
}

const SLUGS = ["websites", "business-systems", "mobile-apps", "saas"] as const;
const LAST = SLUGS.length - 1;

/** Media prompt: dedicated service loops (not work-loops). */
const LOOPS: Record<
  (typeof SLUGS)[number],
  { mp4: string; webm: string; poster: string; alt: { en: string; ar: string } }
> = {
  websites: {
    mp4: "/media/services/svc-websites.mp4",
    webm: "/media/services/svc-websites.webm",
    poster: "/media/services/svc-websites-poster.webp",
    alt: {
      en: "A real-estate listings website open on a laptop in a sunlit office",
      ar: "موقع عقارات مفتوح على لابتوب في مكتب مشمس",
    },
  },
  "business-systems": {
    mp4: "/media/services/svc-business-systems.mp4",
    webm: "/media/services/svc-business-systems.webm",
    poster: "/media/services/svc-business-systems-poster.webp",
    alt: {
      en: "A stock and sales dashboard on a laptop in a building-materials warehouse, with a printed e-invoice beside it",
      ar: "لوحة مخزون ومبيعات على لابتوب في مستودع مواد بناء، وبجانبها فاتورة إلكترونية مطبوعة",
    },
  },
  "mobile-apps": {
    mp4: "/media/services/svc-mobile-apps.mp4",
    webm: "/media/services/svc-mobile-apps.webm",
    poster: "/media/services/svc-mobile-apps-poster.webp",
    alt: {
      en: "A driver's hand holding a phone showing a delivery confirmation screen, with vans behind",
      ar: "يد مندوب تمسك جوالاً يعرض شاشة تأكيد التسليم، وخلفه سيارات التوصيل",
    },
  },
  saas: {
    mp4: "/media/services/svc-saas.mp4",
    webm: "/media/services/svc-saas.webm",
    poster: "/media/services/svc-saas-poster.webp",
    alt: {
      en: "A subscription revenue dashboard on a monitor in a startup office at night",
      ar: "لوحة إيرادات الاشتراكات على شاشة في مكتب شركة ناشئة ليلاً",
    },
  },
};

const QUOTE_PARAM: Record<(typeof SLUGS)[number], string> = {
  websites: "website",
  "business-systems": "business-system",
  "mobile-apps": "mobile-app",
  saas: "saas",
};

const TAN25 = Math.tan((25 * Math.PI) / 180);

/**
 * Wipe mask with an exact 25° leading edge. p 0 → hidden, p 1 → fully revealed.
 * The edge keeps 25° the whole way (the card itself never moves: only the mask does).
 * LTR edge rises toward inline-end; RTL mirrors it.
 */
function wipeClip(p: number, el: HTMLElement, rtl: boolean): string {
  if (p >= 1) return "none";
  const w = el.offsetWidth || 1;
  const h = el.offsetHeight || 1;
  const rise = ((TAN25 * w) / h) * 100; // % of card height across the full width
  const hi = 100 - p * (100 + rise);
  const lo = hi + rise;
  const left = rtl ? hi : lo;
  const right = rtl ? lo : hi;
  return `polygon(0% ${left}%,100% ${right}%,100% 100%,0% 100%)`;
}

function scrollToY(y: number) {
  const lenis = window.__izLenis;
  if (lenis) lenis.scrollTo(y, { duration: 1.1 });
  else window.scrollTo({ top: y, behavior: "smooth" });
}

export function Services() {
  const t = useTranslations("services");
  const locale = useLocale();
  const rootRef = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const forcedReduce = useForcedReduce();
  /** Index of the card allowed to attach/play its loop (desktop pin + mobile in-view). */
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      registerGsap();
      const root = rootRef.current;
      if (!root) return;

      // Footer "Reduce motion" forces the reduce context: posters, no wipe, no pin.
      if (forcedReduce) return;

      const pin = root.querySelector<HTMLElement>("[data-pin]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
      if (!pin || cards.length !== SLUGS.length) return;
      const rtl = document.dir === "rtl";

      const clearClips = () =>
        cards.forEach((c) => {
          c.style.clipPath = "";
        });

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, mobile } = ctx.conditions as {
            desktop: boolean;
            mobile: boolean;
            reduce: boolean;
          };

          if (desktop) {
            root.dataset.deck = "true";
            const media = cards.map((c) => c.querySelector<HTMLElement>("[data-media]"));
            const proxies = cards.map(() => ({ p: 0 }));
            const apply = (i: number) => {
              cards[i].style.clipPath = wipeClip(proxies[i].p, cards[i], rtl);
            };
            let current = 0;
            const setCurrent = (idx: number) => {
              current = idx;
              setActive(idx);
              cards.forEach((c, j) => c.toggleAttribute("inert", j !== idx));
            };
            for (let i = 1; i <= LAST; i++) apply(i);
            setCurrent(0);

            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: pin,
                pin,
                start: "top top+=80",
                end: "+=300%",
                scrub: 0.6,
                snap: {
                  snapTo: "labels",
                  duration: { min: 0.2, max: 0.5 },
                  ease: "power1.inOut",
                },
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const idx = Math.round(self.progress * LAST);
                  if (idx !== current) setCurrent(idx);
                },
              },
            });

            tl.addLabel("s0", 0);
            for (let i = 1; i <= LAST; i++) {
              tl.to(
                proxies[i],
                { p: 1, duration: 1, onUpdate: () => apply(i) },
                ">",
              );
              // Previous card stays full-brightness under the wipe (no dim/overlay).
              if (media[i - 1]) {
                tl.to(media[i - 1], { scale: 0.98, duration: 1 }, "<");
              }
              tl.addLabel(`s${i}`, ">");
            }

            stRef.current = tl.scrollTrigger ?? null;

            return () => {
              stRef.current = null;
              delete root.dataset.deck;
              cards.forEach((c) => c.removeAttribute("inert"));
              clearClips();
              setActive(0);
            };
          }

          if (mobile) {
            // No pin: each card's top edge wipes in once at 25°; active card tracks in-view
            const triggers: ScrollTrigger[] = [];
            cards.forEach((card, i) => {
              const proxy = { p: 0 };
              const apply = () => {
                card.style.clipPath = wipeClip(proxy.p, card, rtl);
              };
              apply();
              const tween = gsap.to(proxy, {
                p: 1,
                duration: 0.6,
                ease: "strike",
                paused: true,
                onUpdate: apply,
                onComplete: () => {
                  card.style.clipPath = "";
                },
              });
              triggers.push(
                ScrollTrigger.create({
                  trigger: card,
                  start: "top 85%",
                  once: true,
                  onEnter: () => {
                    tween.play();
                  },
                }),
              );
              triggers.push(
                ScrollTrigger.create({
                  trigger: card,
                  start: "top 60%",
                  end: "bottom 40%",
                  onToggle: (self) => {
                    if (self.isActive) setActive(i);
                  },
                }),
              );
            });
            setActive(0);
            return () => {
              triggers.forEach((st) => st.kill());
              clearClips();
            };
          }

          // reduce: posters (LazyVideo handles it), no wipe, no pin
        },
      );

      return () => {
        mm.revert();
        clearClips();
      };
    },
    { scope: rootRef, dependencies: [forcedReduce], revertOnUpdate: true },
  );

  function goTo(i: number) {
    const st = stRef.current;
    if (!st) return;
    scrollToY(st.start + (i * (st.end - st.start)) / LAST);
  }

  return (
    <section
      ref={rootRef}
      data-scene="services"
      className="section relative z-10"
      id="services"
    >
      <div className="container">
        <div data-pin className="svc-pin">
          <header className="pin-heading">
            <SplitReveal as="h2" className="h2 pin-heading-title">
              {t("title")}
            </SplitReveal>
            <p className="body-l pin-heading-intro text-secondary">{t("intro")}</p>
          </header>

          <div className="svc-pin-body">
            <nav className="svc-rail" aria-label={t("title")}>
              {SLUGS.map((slug, i) => (
                <button
                  key={slug}
                  type="button"
                  className="svc-rail-btn"
                  aria-current={active === i ? "true" : undefined}
                  aria-label={`0${i + 1} ${t(`items.${slug}.title`)}`}
                  onClick={() => goTo(i)}
                >
                  <span aria-hidden="true">0{i + 1}</span>
                </button>
              ))}
            </nav>

            <ol className="svc-stack m-0 list-none p-0">
              {SLUGS.map((slug, i) => {
                const deliverables = t.raw(`items.${slug}.deliverables`) as string[];
                const loop = LOOPS[slug];
                return (
                  <li key={slug} data-card data-stage={i} className="svc-card">
                    <div className="cut-frame svc-card-inner grid w-full bg-[color-mix(in_srgb,var(--marble)_6%,var(--obsidian))] lg:grid-cols-12">
                      <div className="flex flex-col gap-3 p-5 md:p-6 lg:col-span-5 lg:justify-center lg:p-10">
                        <p className="label text-edge-teal">0{i + 1}</p>
                        <h3 className="h3 text-marble">{t(`items.${slug}.title`)}</h3>
                        <p className="text-secondary">{t(`items.${slug}.promise`)}</p>
                        <ul className="mb-1 flex list-none flex-col gap-1.5 p-0">
                          {deliverables.map((d) => (
                            <li
                              key={d}
                              className="text-sm text-stone before:me-2 before:text-edge-teal before:content-['—']"
                            >
                              {d}
                            </li>
                          ))}
                        </ul>
                        {t.has(`items.${slug}.for`) ? (
                          <p className="text-sm italic text-stone">{t(`items.${slug}.for`)}</p>
                        ) : null}
                        {slug === "business-systems" ? (
                          <ZatcaDeadline label={t("deadlineLabel")} />
                        ) : null}
                        <div className="mt-2 flex flex-wrap items-center gap-3">
                          <Link
                            href={`/${locale}/services/${slug}`}
                            className="inline-flex min-h-11 items-center text-sm font-medium text-edge-teal no-underline"
                            data-cursor="Explore"
                          >
                            {t("explore")}
                          </Link>
                          <Button
                            href={`/${locale}/contact?service=${QUOTE_PARAM[slug]}`}
                            variant="secondary"
                            className="!min-h-10 !px-4 !text-sm"
                          >
                            {t("quote")}
                          </Button>
                        </div>
                      </div>

                      <div
                        data-media
                        className="order-first lg:order-none lg:col-span-7 lg:flex lg:items-center lg:p-6"
                      >
                        <LazyVideo
                          srcMp4={loop.mp4}
                          srcWebm={loop.webm}
                          poster={loop.poster}
                          alt={loop.alt[locale === "ar" ? "ar" : "en"]}
                          className="aspect-[16/10] w-full"
                          sizes="(min-width:1024px) 700px, 100vw"
                          active={active === i}
                          priority={i === 0}
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
