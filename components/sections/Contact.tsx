import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/Button";
import { siteConfig, whatsappUrl, isLiveValue } from "@/config/site";

type Props = { locale: string; preselectService?: string };

export async function Contact({ locale, preselectService }: Props) {
  const t = await getTranslations({ locale, namespace: "contact" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });

  const social = [
    { label: "LinkedIn", href: siteConfig.social.linkedin },
    { label: "Instagram", href: siteConfig.social.instagram },
    { label: "Facebook", href: siteConfig.social.facebook },
  ].filter((s) => isLiveValue(s.href));

  return (
    <section data-scene="contact" className="section" id="contact">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="h2 mb-4">{t("title")}</h2>
          <p className="body-l mb-8 max-w-[52ch] text-secondary">{t("intro")}</p>

          <div className="mb-8 lg:hidden">
            <Button
              href={whatsappUrl(locale as "en" | "ar")}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("preferWhatsApp")}
            </Button>
          </div>

          <ContactForm locale={locale} preselectService={preselectService} />
        </div>

        <aside className="flex flex-col gap-4 lg:col-span-5">
          <Button
            href={whatsappUrl(locale as "en" | "ar")}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start"
          >
            WhatsApp · {siteConfig.contact.phoneDisplay}
          </Button>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-edge-teal no-underline"
          >
            {siteConfig.contact.email}
          </a>
          {/* City once site-wide via footer.location. */}
          {social.length > 0 ? (
            <ul
              className="m-0 mt-4 flex list-none flex-wrap gap-x-6 gap-y-2 p-0"
              aria-label={tFooter("social")}
            >
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="label text-marble no-underline hover:text-edge-teal"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </aside>
      </div>
    </section>
  );
}
