"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { MarkIcon } from "@/components/brand/Logo";
import { siteConfig, whatsappUrl } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { LangSwitch } from "@/components/ui/LangSwitch";

type Props = { locale: string };

export function TeaserPage({ locale }: Props) {
  const t = useTranslations("teaser");
  const tWa = useTranslations("whatsapp");
  const [remaining, setRemaining] = useState({
    d: 0,
    h: 0,
    m: 0,
    s: 0,
  });
  const [live, setLive] = useState(false);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const target = Date.parse(siteConfig.launchAt);

    function tick() {
      const diff = Math.max(0, target - Date.now());
      if (diff === 0) {
        setLive(true);
        setRemaining({ d: 0, h: 0, m: 0, s: 0 });
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setRemaining({ d, h, m, s });
    }

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  async function onNotify(e: React.FormEvent) {
    e.preventDefault();
    try {
      await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale }),
      });
      setDone(true);
    } catch {
      setDone(true);
    }
  }

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center px-5 py-16 text-center">
      <div className="absolute end-5 top-5">
        <LangSwitch />
      </div>

      <MarkIcon className="mb-10 h-16 w-16 text-marble" />

      <h1 className="display mb-4 max-w-[18ch]">{t("headline")}</h1>
      <p className="label mb-2 text-stone">{t("sub")}</p>
      <p className="mb-12 max-w-[40ch] text-sm text-secondary">{t("launchLine")}</p>

      {live ? (
        <p className="mb-12 text-edge-teal" role="status">
          {t("live")}
        </p>
      ) : (
        <div
          className="mb-12 grid grid-cols-4 gap-4 font-[family-name:var(--font-display)] text-3xl font-bold tabular-nums md:text-5xl"
          aria-live="polite"
        >
          {[
            [remaining.d, t("units.days")],
            [remaining.h, t("units.hours")],
            [remaining.m, t("units.minutes")],
            [remaining.s, t("units.seconds")],
          ].map(([v, label]) => (
            <div key={String(label)} className="flex flex-col items-center">
              <span>{pad(Number(v))}</span>
              <span className="label mt-2">{label}</span>
            </div>
          ))}
        </div>
      )}

      {done ? (
        <p className="text-edge-teal" role="status">
          {t("submitted")}
        </p>
      ) : (
        <form onSubmit={onNotify} className="mb-10 flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="notify-email">
            {t("emailPlaceholder")}
          </label>
          <input
            id="notify-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("emailPlaceholder")}
            className="h-12 flex-1 border border-stone bg-obsidian px-4 text-marble"
          />
          <Button type="submit">{t("notify")}</Button>
        </form>
      )}

      <div className="flex flex-wrap items-center justify-center gap-6">
        <a
          href={whatsappUrl(locale as "en" | "ar")}
          className="text-edge-teal no-underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {tWa("label")}
        </a>
        <a
          href={siteConfig.social.instagram}
          className="text-stone no-underline hover:text-edge-teal"
          target="_blank"
          rel="noopener noreferrer"
        >
          {siteConfig.handle}
        </a>
      </div>
    </div>
  );
}
