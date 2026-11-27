import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { MarkIcon } from "@/components/brand/Logo";

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "notFound" });

  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center px-5 pt-24 text-center">
      <div className="relative mb-10" aria-hidden="true">
        <MarkIcon className="h-20 w-20 text-marble opacity-40" />
        <span className="absolute -end-6 top-4 h-0.5 w-16 -rotate-[25deg] bg-edge-teal" />
      </div>
      <h1 className="h1 mb-4">{t("title")}</h1>
      <p className="body-l mb-8 max-w-[40ch] text-secondary">{t("body")}</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button href={`/${locale}`}>{t("home")}</Button>
        <Button href={`/${locale}/work`} variant="secondary">
          {t("work")}
        </Button>
      </div>
      <Link href={`/${locale}`} className="sr-only">
        Home
      </Link>
    </section>
  );
}
