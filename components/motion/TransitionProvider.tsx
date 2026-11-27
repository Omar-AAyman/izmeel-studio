"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { registerGsap, gsap } from "@/lib/gsap";

/** tan 25°: horizontal run of a 25° edge per px of height. */
const TAN_25 = 0.4663;
/** Total wipe budget: cover 0.45s + reveal 0.4s = 0.85s (≤ 0.9s). */
const COVER_S = 0.45;
const REVEAL_S = 0.4;

const HIDDEN_CLIP = "polygon(0px 0px, 0px 0px, 0px 100%, 0px 100%)";

/** Cover: a 25°-slanted leading edge sweeps left → right. x runs 0 → W + skew. */
function coverClip(x: number, skew: number) {
  return `polygon(0px 0px, ${x}px 0px, ${x - skew}px 100%, 0px 100%)`;
}

/** Reveal: the same slanted edge sweeps on, uncovering the page from the left. */
function revealClip(x: number, skew: number, w: number) {
  return `polygon(${x}px 0px, ${w}px 0px, ${w}px 100%, ${x - skew}px 100%)`;
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const t = useTranslations("a11y");
  const pathname = usePathname();
  const router = useRouter();
  const overlay = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(true);
  const first = useRef(true);
  const backNav = useRef(false);

  // Browser back/forward: no wipe, just a plain 0.3 s fade of the page (3.5).
  useEffect(() => {
    const onPop = () => {
      backNav.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (backNav.current) {
      backNav.current = false;
      const main = document.getElementById("main");
      if (
        main &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        document.documentElement.dataset.reducedMotion !== "true"
      ) {
        gsap.fromTo(
          main,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "power1.out", clearProps: "opacity" },
        );
      }
    }
    // Announce new page
    const h1 = document.querySelector("h1");
    if (live.current && h1) {
      live.current.textContent = h1.textContent ?? "";
      (h1 as HTMLElement).focus?.();
    }
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onClick = (e: MouseEvent) => {
      // Another handler (e.g. FlipLink) already owns this navigation.
      if (e.defaultPrevented) return;
      const a = (e.target as HTMLElement).closest("a") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel") || href.startsWith("#")) {
        return;
      }
      if (a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (href === pathname) return;

      e.preventDefault();
      if (reduced || !overlay.current) {
        router.push(href);
        return;
      }

      registerGsap();
      setReady(false);
      const el = overlay.current;
      el.style.visibility = "visible";
      const w = window.innerWidth;
      const skew = window.innerHeight * TAN_25;
      const span = w + skew;
      const p = { x: 0 };

      gsap.set(mark.current, { opacity: 0 });
      el.style.clipPath = coverClip(0, skew);

      gsap
        .timeline()
        .to(p, {
          x: span,
          duration: COVER_S,
          ease: "strike",
          onUpdate: () => {
            el.style.clipPath = coverClip(p.x, skew);
          },
        })
        .to(mark.current, { opacity: 1, duration: 0.15 }, `-=${0.15}`)
        .add(() => {
          router.push(href);
        })
        .to(mark.current, { opacity: 0, duration: 0.1 })
        .fromTo(
          p,
          { x: 0 },
          {
            x: span,
            duration: REVEAL_S,
            ease: "strike",
            onUpdate: () => {
              el.style.clipPath = revealClip(p.x, skew, w);
            },
            onComplete: () => {
              setReady(true);
              el.style.visibility = "hidden";
              el.style.clipPath = HIDDEN_CLIP;
            },
          },
          "<",
        );
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname, router]);

  return (
    <>
      {children}
      <div
        ref={overlay}
        className="pointer-events-none fixed inset-0 z-[9000] bg-obsidian"
        style={{ clipPath: HIDDEN_CLIP, visibility: "hidden" }}
        aria-hidden="true"
      >
        <div
          ref={mark}
          className="absolute left-1/2 top-1/2 h-16 w-6 -translate-x-1/2 -translate-y-1/2 bg-marble opacity-0"
        >
          <span className="absolute bottom-0 start-0 h-3 w-full bg-edge-teal" />
        </div>
      </div>
      <div ref={live} className="sr-only" aria-live="polite" />
      {!ready ? <span className="sr-only">{t("loadingPage")}</span> : null}
    </>
  );
}
