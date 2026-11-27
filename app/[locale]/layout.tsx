import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Script from "next/script";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Space_Grotesk, Inter, IBM_Plex_Sans_Arabic } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { MotionProviders } from "@/components/motion/Providers";
import { isTeaserMode, siteConfig } from "@/config/site";
import { TeaserPage } from "@/components/teaser/TeaserPage";
import "@/styles/globals.css";

/** Strip antivirus/extension attrs (e.g. bis_skin_checked) before React hydrates. */
const STRIP_EXT_ATTRS = `(function(){try{var ATTR='bis_skin_checked';function wipe(n){if(!n||n.nodeType!==1)return;if(n.hasAttribute&&n.hasAttribute(ATTR))n.removeAttribute(ATTR);var all=n.querySelectorAll&&n.querySelectorAll('['+ATTR+']');if(all)for(var i=0;i<all.length;i++)all[i].removeAttribute(ATTR);}wipe(document.documentElement);new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='attributes'&&m.attributeName===ATTR&&m.target&&m.target.removeAttribute){m.target.removeAttribute(ATTR);}var nodes=m.addedNodes;for(var j=0;j<nodes.length;j++)wipe(nodes[j]);}}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:[ATTR]});}catch(e){}})();`;

// B7: preload Latin display weights + Inter; Arabic 500 preloaded on /ar
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: true,
});

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  // Server components still resolve location via getTranslations; omit from client payload.
  const clientMessages = structuredClone(messages) as {
    nav: { skipToContent: string };
    contact?: { riyadh?: string };
    footer?: { location?: string };
    [key: string]: unknown;
  };
  if (clientMessages.contact) delete clientMessages.contact.riyadh;
  if (clientMessages.footer) delete clientMessages.footer.location;
  const dir = locale === "ar" ? "rtl" : "ltr";
  const teaser = isTeaserMode();

  const fontVars = [
    spaceGrotesk.variable,
    inter.variable,
    locale === "ar" ? plexArabic.variable : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <html lang={locale} dir={dir} className={fontVars} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#161B21" />
        {teaser ? <meta name="robots" content="noindex, nofollow" /> : null}
        <Script id="strip-ext-attrs" strategy="beforeInteractive">
          {STRIP_EXT_ATTRS}
        </Script>
      </head>
      <body suppressHydrationWarning>
        <NextIntlClientProvider messages={clientMessages}>
          {teaser ? (
            <TeaserPage locale={locale} />
          ) : (
            <MotionProviders>
              <a href="#main" className="skip-link">
                {clientMessages.nav.skipToContent}
              </a>
              {/* B3: no global WebGL canvas — hero owns its visual in Phase B */}
              <Header />
              <main id="main" className="relative z-10">
                {children}
              </main>
              <Footer locale={locale} />
              <WhatsAppFab />
            </MotionProviders>
          )}
        </NextIntlClientProvider>
        {process.env.VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const teaser = isTeaserMode();
  const preview = process.env.VERCEL_ENV === "preview";
  // Canonical / hreflang / OG url are set per-page via buildPageMetadata —
  // never pin them to home here or every route inherits the home canonical.
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: t("homeTitle"),
      // messages use `{page}`; Next.js title templates need `%s`.
      // t.raw avoids ICU requiring `{page}` (t("titleTemplate") alone throws FORMATTING_ERROR).
      template: String(t.raw("titleTemplate")).replace("{page}", "%s"),
    },
    description: t("homeDescription"),
    applicationName: t("siteName"),
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "technology",
    keywords: [
      "Izmeel Studio",
      "إزميل ستوديو",
      "web design Saudi Arabia",
      "business systems Riyadh",
      "mobile apps Egypt",
      "SaaS Arabic English",
      "RTL websites",
    ],
    formatDetection: {
      telephone: false,
      email: false,
      address: false,
    },
    robots:
      teaser || preview
        ? { index: false, follow: false }
        : {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-image-preview": "large",
              "max-snippet": -1,
              "max-video-preview": -1,
            },
          },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      siteName: t("siteName"),
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}
