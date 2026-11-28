import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { SearchProvider } from "@/components/search/SearchProvider";
import { SITE_CONFIG } from "@/config/site";
import { routing } from "@/lib/i18n/routing";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({
    locale: resolvedLocale,
    namespace: "metadata",
  });

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    title: {
      default: t("defaultTitle"),
      template: `%s · ${SITE_CONFIG.brandHeader}`,
    },
    description: t("defaultDescription"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <Script id="ntapp-theme-init" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem('ntapp-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}}catch(e){}`}
        </Script>
        <NextIntlClientProvider messages={messages}>
          <SearchProvider>{children}</SearchProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
