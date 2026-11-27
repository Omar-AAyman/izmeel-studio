"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations, useLocale } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { detectTier } from "@/lib/tiers";

/** R3F chunk: only fetched once the page has loaded and the main thread is idle. */
const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
});

/**
 * pending  SSR / first paint: poster only (also the no-JS fallback)
 * probing  desktop, deciding WebGL tier and waiting for idle
 * canvas   contained R3F "First Strike" in the visual cell
 * still    final-frame poster (phones, low GPU, reduced motion, canvas failure)
 */
type Mode = "pending" | "probing" | "canvas" | "still";

/** Official First Strike end-frame poster (matches settled R3F pose). */
const POSTER = "/brand/motion/poster-t5.55.webp";

function prefersStill() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.reducedMotion === "true"
  );
}

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const [mode, setMode] = useState<Mode>("pending");
  const [posterHidden, setPosterHidden] = useState(false);

  // Choose visual path (client only). Desktop medium/high → canvas; else still poster.
  // No logo video. Text is never gated on the visual.
  useEffect(() => {
    let cancelled = false;

    const onReduced = (e: Event) => {
      if ((e as CustomEvent<{ on: boolean }>).detail?.on) {
        setMode("still");
        setPosterHidden(false);
      }
    };
    window.addEventListener("izmeel:reduced-motion", onReduced);

    if (prefersStill()) {
      setMode("still");
      return () => {
        cancelled = true;
        window.removeEventListener("izmeel:reduced-motion", onReduced);
      };
    }

    // Phones / tablets: never WebGL — static poster only (no logo video).
    if (window.matchMedia("(max-width: 1023px)").matches) {
      setMode("still");
      return () => {
        cancelled = true;
        window.removeEventListener("izmeel:reduced-motion", onReduced);
      };
    }

    setMode("probing");
    void detectTier().then((tier) => {
      if (cancelled) return;
      if (tier === "low") {
        setMode("still");
        return;
      }
      const go = () => {
        if (cancelled) return;
        if (typeof window.requestIdleCallback === "function") {
          window.requestIdleCallback(() => !cancelled && setMode("canvas"), {
            timeout: 1500,
          });
        } else {
          window.setTimeout(() => !cancelled && setMode("canvas"), 200);
        }
      };
      if (document.readyState === "complete") go();
      else window.addEventListener("load", go, { once: true });
    });

    return () => {
      cancelled = true;
      window.removeEventListener("izmeel:reduced-motion", onReduced);
    };
  }, []);

  const onCanvasFail = () => {
    setPosterHidden(false);
    setMode("still");
  };

  return (
    <section
      id="top"
      data-scene="hero"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip pt-24"
    >
      <div className="container relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Copy is always painted — no text gate, no SplitReveal clip. */}
        <div className="relative z-10 lg:col-span-6 lg:bg-obsidian lg:py-12 lg:pe-10">
          <p className="label mb-6 text-stone">{t("label")}</p>
          <h1 className="display mb-6 text-marble">{t("headline")}</h1>
          <p className="body-l mb-8 max-w-[52ch] text-stone">{t("support")}</p>
          <div className="mb-6 flex flex-wrap gap-4">
            <Magnetic>
              <Button href={`/${locale}/contact`}>{t("ctaPrimary")}</Button>
            </Magnetic>
            <Magnetic>
              <Button href={`/${locale}/work`} variant="secondary">
                {t("ctaSecondary")}
              </Button>
            </Magnetic>
          </div>
          <p className="max-w-[52ch] text-sm text-stone">{t("trust")}</p>
          <p className="mt-10">
            <a
              href="#who"
              className="label inline-flex min-h-11 items-center text-edge-teal no-underline hover:text-marble"
            >
              {t("scrollCue")}
            </a>
          </p>
        </div>

        {/* Visual cell: cols 8–12 on desktop (contained canvas, never fixed). */}
        <div
          className="relative mx-auto aspect-square w-full max-w-[260px] lg:col-span-5 lg:col-start-8 lg:mx-0 lg:max-w-none"
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={POSTER}
            alt=""
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className={`absolute inset-0 h-full w-full bg-obsidian object-contain transition-opacity duration-150 ${
              mode === "canvas" && posterHidden ? "opacity-0" : "opacity-100"
            }`}
            width={1080}
            height={1080}
          />
          {mode === "canvas" ? (
            <HeroCanvas
              dir={locale === "ar" ? -1 : 1}
              onH1={() => {
                /* text is already visible — beat kept for timeline compatibility */
              }}
              onContent={() => {
                /* text is already visible */
              }}
              onReady={() => setPosterHidden(true)}
              onFail={onCanvasFail}
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
