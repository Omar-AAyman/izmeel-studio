"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import {
  FLIP_OVERLAY_ATTR,
  FLIP_STORAGE_KEY,
  motionReduced,
  type FlipPayload,
} from "@/components/motion/flip";

gsap.registerPlugin(Flip);

/** If the case page never takes over the overlay (slow or failed navigation), drop it. */
const OVERLAY_FAILSAFE_MS = 6000;

type FlipLinkProps = {
  href: string;
  /** Matches `data-flip-id` on the cover inside the link and on the case-study hero. */
  flipId: string;
  className?: string;
  children: ReactNode;
  /** Below this viewport width the link is a plain navigation (page wipe, no Flip). */
  minWidth?: number;
  "data-cursor"?: string;
};

/**
 * Link that hands the clicked card's media to the case page (3.5):
 *  1. `Flip.getState` reads the cover's bounds,
 *  2. a clone of the cover is fixed over the card in a body-level overlay,
 *  3. `router.push` runs without the page wipe (this handler owns the navigation),
 *  4. `FlipHero` on the case page does `Flip.fit(overlay, heroMedia)` and removes it.
 * Reduced motion, modified clicks, narrow screens and missing covers fall back to a plain Link.
 */
export function FlipLink({ href, flipId, className, children, minWidth, ...rest }: FlipLinkProps) {
  const router = useRouter();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      motionReduced() ||
      (minWidth !== undefined && window.innerWidth < minWidth)
    ) {
      return;
    }
    const cover = e.currentTarget.querySelector<HTMLElement>(
      `[data-flip-id="${CSS.escape(flipId)}"]`,
    );
    if (!cover) return;

    const state = Flip.getState(cover);
    const bounds = state.elementStates[0]?.bounds;
    if (!bounds || bounds.width < 1) return;

    const payload: FlipPayload = {
      id: flipId,
      left: bounds.left,
      top: bounds.top,
      width: bounds.width,
      height: bounds.height,
      t: Date.now(),
    };
    try {
      sessionStorage.setItem(FLIP_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      return; // storage unavailable: let Link navigate normally
    }

    // Clone the media into a fixed overlay exactly over the card.
    document.querySelectorAll(`[${FLIP_OVERLAY_ATTR}]`).forEach((n) => n.remove());
    const overlay = cover.cloneNode(true) as HTMLElement;
    overlay.removeAttribute("data-flip-id");
    overlay.removeAttribute("data-flip-hero-src");
    overlay.setAttribute(FLIP_OVERLAY_ATTR, flipId);
    overlay.setAttribute("aria-hidden", "true");
    overlay.querySelectorAll("video").forEach((v) => {
      v.pause();
      v.querySelectorAll("source").forEach((src) => src.remove());
    });
    Object.assign(overlay.style, {
      position: "fixed",
      left: `${bounds.left}px`,
      top: `${bounds.top}px`,
      width: `${bounds.width}px`,
      height: `${bounds.height}px`,
      margin: "0",
      zIndex: "9990",
      pointerEvents: "none",
    });
    // The hero still the case page shows: cross-fades in while the overlay flies.
    const heroSrc = cover.dataset.flipHeroSrc;
    if (heroSrc) {
      const img = document.createElement("img");
      img.src = heroSrc;
      img.alt = "";
      img.setAttribute("data-flip-hero-img", "");
      Object.assign(img.style, {
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        opacity: "0",
      });
      overlay.appendChild(img);
    }
    document.body.appendChild(overlay);
    window.setTimeout(() => {
      if (overlay.isConnected && !overlay.dataset.owned) overlay.remove();
    }, OVERLAY_FAILSAFE_MS);

    // Preventing default also tells TransitionProvider to skip the page wipe.
    e.preventDefault();
    router.push(href);
  };

  return (
    <Link href={href} onClick={onClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
