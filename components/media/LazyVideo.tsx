"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { mediaBlur } from "@/content/media-blur";

type LazyVideoProps = {
  /** H.264 MP4 loop. */
  srcMp4?: string;
  /** VP9 WebM loop — listed first in <source> order. */
  srcWebm?: string;
  /** Poster image (WebP). Always shown before playback and as the still fallback. */
  poster: string;
  /** Accessible name for the video / poster. */
  alt?: string;
  /** Sizing / shape classes for the wrapper (e.g. "aspect-[16/10]"). */
  className?: string;
  /** `sizes` hint for the poster image. */
  sizes?: string;
  /**
   * Parent-driven gate (pinned decks). When false the video is paused;
   * when true the normal >= 50% visibility rule applies. Default true.
   */
  active?: boolean;
  /** Visible fraction needed to play (default 0.5). */
  threshold?: number;
  /** Above-the-fold poster: load eagerly for LCP. */
  priority?: boolean;
};

type NetworkInformationLike = { saveData?: boolean };

/** True when sources must not be attached (poster only). */
function sourcesBlocked(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  if (document.documentElement.dataset.reducedMotion === "true") return true;
  const connection = (navigator as Navigator & { connection?: NetworkInformationLike })
    .connection;
  return connection?.saveData === true;
}

/**
 * Silent decorative loop. Plays only while ≥ threshold visible AND `active`.
 * With reduced motion, the footer toggle, or Save-Data: poster only — no sources.
 */
export function LazyVideo({
  srcMp4,
  srcWebm,
  poster,
  alt = "",
  className = "",
  sizes = "(min-width: 1024px) 700px, 100vw",
  active = true,
  threshold = 0.5,
  priority = false,
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(true);
  const [playing, setPlaying] = useState(false);
  const hasSources = Boolean(srcMp4 || srcWebm);
  const blur = mediaBlur[poster];
  // Only the active card attaches sources — inactive cards stay on the poster (no bytes).
  const attach = hasSources && !blocked && active;

  useEffect(() => {
    const evaluate = () => setBlocked(sourcesBlocked());
    evaluate();
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", evaluate);
    window.addEventListener("izmeel:reduced-motion", evaluate);
    return () => {
      mq.removeEventListener("change", evaluate);
      window.removeEventListener("izmeel:reduced-motion", evaluate);
    };
  }, []);

  // Play at ≥ threshold visible; pause otherwise / on tab hide
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !attach) {
      setPlaying(false);
      return;
    }

    // iOS: muted must also be set as a property
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.playsInline = true;

    const tryPlay = () => {
      video.muted = true;
      // Force load once sources are in the DOM
      if (video.readyState === 0) video.load();
      video.play().catch(() => {
        /* autoplay refused — poster stays */
      });
    };

    const onVis = () => {
      if (document.hidden) {
        video.pause();
        setPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          tryPlay();
        } else {
          video.pause();
          setPlaying(false);
        }
      },
      { threshold: [0, threshold, 1] },
    );
    observer.observe(video);

    const onPlaying = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);

    return () => {
      observer.disconnect();
      video.pause();
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      document.removeEventListener("visibilitychange", onVis);
      setPlaying(false);
    };
  }, [attach, threshold]);

  // Reduced motion / Save-Data / inactive: poster only, never attach sources.
  // unoptimized: work posters/covers swap often; the optimizer can keep a stale decode in dev.
  if (!attach) {
    return (
      <div className={`relative overflow-hidden bg-[var(--marble)] ${className}`}>
        <Image
          src={poster}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
          unoptimized
          priority={priority}
          loading={priority ? "eager" : undefined}
          placeholder={blur ? "blur" : undefined}
          blurDataURL={blur}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[var(--marble)] ${className}`}>
      {/* Video fades in only once it is actually playing — never a black/empty frame */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-200"
        style={{ opacity: playing ? 1 : 0 }}
        muted
        playsInline
        loop
        preload="metadata"
        poster={poster}
        aria-label={alt}
      >
        {srcWebm ? <source src={srcWebm} type="video/webm" /> : null}
        {srcMp4 ? <source src={srcMp4} type="video/mp4" /> : null}
      </video>

      {/* Full-brightness poster stays until `playing`, then crossfades out */}
      <Image
        src={poster}
        alt=""
        fill
        sizes={sizes}
        unoptimized
        priority={priority}
        loading={priority ? "eager" : undefined}
        aria-hidden="true"
        className="object-cover transition-opacity duration-200"
        style={{ opacity: playing ? 0 : 1, pointerEvents: "none" }}
        placeholder={blur ? "blur" : undefined}
        blurDataURL={blur}
      />
    </div>
  );
}
