"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

export function LangSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");

  const other = locale === "en" ? "ar" : "en";
  const segments = pathname.split("/");
  if (segments[1] === "en" || segments[1] === "ar") {
    segments[1] = other;
  } else {
    segments.splice(1, 0, other);
  }
  const href = segments.join("/") || `/${other}`;
  const label = t("switchLanguage");

  return (
    <Link
      href={href}
      className="label inline-flex min-h-11 min-w-11 items-center justify-center no-underline text-stone transition-colors hover:text-edge-teal"
      hrefLang={other}
      lang={other}
      aria-label={label}
    >
      {label}
    </Link>
  );
}
