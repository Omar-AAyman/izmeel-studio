"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

type LogoProps = {
  locale: string;
  variant?: "mark" | "horizontal" | "stacked";
  className?: string;
};

export function Logo({
  locale,
  variant = "horizontal",
  className = "",
}: LogoProps) {
  const t = useTranslations("a11y");
  const href = `/${locale}`;
  const label = t("logo");

  if (variant === "mark") {
    return (
      <Link
        href={href}
        className={`inline-flex no-underline ${className}`}
        aria-label={label}
      >
        <MarkIcon />
      </Link>
    );
  }

  if (variant === "stacked") {
    return (
      <Link
        href={href}
        className={`inline-flex no-underline ${className}`}
        aria-label={label}
      >
        <Image
          src="/brand/lockup/izmeel-lockup-stacked-dark-transparent.svg"
          alt={label}
          width={120}
          height={120}
          priority
          className="h-12 w-auto"
        />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`inline-flex items-center no-underline ${className}`}
      aria-label={label}
    >
      <Image
        src="/brand/lockup/izmeel-lockup-horizontal-dark-transparent.svg"
        alt={label}
        width={180}
        height={40}
        priority
        className="h-8 w-auto md:h-9"
      />
    </Link>
  );
}

/** Official First Strike mark geometry from brand pack */
export function MarkIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="4 4 92 92"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        fill="#F6F4EF"
        points="35,23.99 65,10 65,71.51 35,85.5"
      />
      <polygon fill="#3CC8BC" points="35,90 65,90 65,76.01" />
    </svg>
  );
}
