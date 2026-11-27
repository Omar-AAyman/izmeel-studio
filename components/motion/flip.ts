"use client";

export const FLIP_STORAGE_KEY = "izmeel:flip";
/** Attribute on the body-level overlay clone (value = flip id). */
export const FLIP_OVERLAY_ATTR = "data-flip-overlay";
/** Stored bounds older than this are ignored (stale / unrelated navigation). */
export const FLIP_MAX_AGE_MS = 4000;

export type FlipPayload = {
  id: string;
  left: number;
  top: number;
  width: number;
  height: number;
  t: number;
};

export function motionReduced(): boolean {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.reducedMotion === "true"
  );
}
