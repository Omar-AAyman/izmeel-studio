import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { CtaBandFrame } from "@/components/sections/CtaBandFrame";
import { whatsappUrl } from "@/config/site";

type Props = { locale: string };

export async function CtaBand({ locale }: Props) {
  const t = await getTranslations({ locale, namespace: "cta" });

  return (
    <section className="relative z-10 overflow-hidden">
      <CtaBandFrame rtl={locale === "ar"}>
        <div className="container py-16 md:py-24">
          <SplitReveal as="h2" className="h2 mb-4 text-obsidian">
            {t("title")}
          </SplitReveal>
          <p className="body-l mb-8 max-w-[52ch] text-secondary">{t("body")}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.35} radius={80}>
              <Button href={`/${locale}/contact`} variant="primary-light" data-cursor="Start">
                {t("primary")}
              </Button>
            </Magnetic>
            <Button
              href={whatsappUrl(locale as "en" | "ar")}
              variant="secondary"
              className="!text-obsidian !shadow-[inset_0_0_0_1px_var(--slate)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("whatsapp")}
            </Button>
          </div>
        </div>
      </CtaBandFrame>
    </section>
  );
}
