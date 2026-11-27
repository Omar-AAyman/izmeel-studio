"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import {
  FLIP_MAX_AGE_MS,
  FLIP_OVERLAY_ATTR,
  FLIP_STORAGE_KEY,
  motionReduced,
  type FlipPayload,
} from "@/components/motion/flip";

gsap.registerPlugin(Flip);

function readPayload(id: string): FlipPayload | null {
  try {
    const raw = sessionStorage.getItem(FLIP_STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as FlipPayload;
    if (p.id !== id || Date.now() - p.t > FLIP_MAX_AGE_MS) {
      sessionStorage.removeItem(FLIP_STORAGE_KEY);
      return null;
    }
    return p;
  } catch {
    return null;
  }
}

function clearPayload() {
  try {
    sessionStorage.removeItem(FLIP_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/**
 * Case-study hero wrapper. Carries `data-flip-id`. When the visitor came from a work card,
 * `FlipLink` left a fixed clone of the card media in the body: this fits that overlay onto
 * the hero (`Flip.fit`, 0.8 s power3.inOut), removes it, then reveals the case text 0.3 s later.
 */
export function FlipHero({ flipId, children }: { flipId: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const overlay = document.querySelector<HTMLElement>(
      `[${FLIP_OVERLAY_ATTR}="${CSS.escape(flipId)}"]`,
    );

    if (!el || motionReduced()) {
      overlay?.remove();
      clearPayload();
      return;
    }
    if (!overlay || !readPayload(flipId)) {
      overlay?.remove();
      return;
    }

    overlay.dataset.owned = "true";
    const siblings = Array.from(el.parentElement?.children ?? []).filter(
      (n): n is HTMLElement => n !== el && n instanceof HTMLElement,
    );
    // Hero is represented by the overlay until it lands; the case text waits for it.
    el.style.visibility = "hidden";
    gsap.set(siblings, { autoAlpha: 0, y: 16 });

    const heroImg = overlay.querySelector<HTMLElement>("[data-flip-hero-img]");
    let tween: gsap.core.Tween | null = null;
    let textTween: gsap.core.Tween | null = null;
    let raf = 0;

    const finish = () => {
      el.style.visibility = "";
      overlay.remove();
      clearPayload();
      textTween = gsap.to(siblings, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        delay: 0.3,
        stagger: 0.05,
        ease: "strike",
        clearProps: "opacity,visibility,transform",
      });
    };

    // Next resets scroll to the top after commit: wait for that, then fit onto the final box.
    window.__izLenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        tween = Flip.fit(overlay, el, {
          scale: true,
          duration: 0.8,
          ease: "power3.inOut",
          onComplete: finish,
        }) as gsap.core.Tween;
        if (heroImg) gsap.to(heroImg, { opacity: 1, duration: 0.8, ease: "power1.in" });
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      tween?.kill();
      textTween?.kill();
      el.style.visibility = "";
      gsap.set(siblings, { clearProps: "opacity,visibility,transform" });
      delete overlay.dataset.owned;
      // StrictMode re-runs this effect and re-owns the overlay; a real unmount drops it.
      window.setTimeout(() => {
        if (overlay.isConnected && !overlay.dataset.owned) overlay.remove();
      }, 100);
    };
  }, [flipId]);

  return (
    <div ref={ref} data-flip-id={flipId} className="mb-12">
      {children}
    </div>
  );
}
