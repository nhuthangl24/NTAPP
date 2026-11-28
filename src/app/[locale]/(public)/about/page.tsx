import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SupportAuthorCard } from "@/components/download/SupportAuthorCard";
import { Link } from "@/lib/i18n/navigation";
import { createPageMetadata } from "@/lib/utils/metadata";
import type { Locale } from "@/types/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  const t = await getTranslations({ locale: loc, namespace: "about" });

  return createPageMetadata({
    locale: loc,
    path: "/about",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  const t = await getTranslations("about");
  const tNav = await getTranslations("nav");

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
        {t("eyebrow")}
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
        {t("subtitle")}
      </p>

      {/* Principles */}
      <section className="mt-14">
        <h2 className="text-xl font-bold tracking-tight text-ink">
          {t("principlesTitle")}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="border border-hairline bg-surface p-6">
            <p className="font-mono text-xs text-accent-text">01</p>
            <h3 className="mt-3 text-base font-bold text-ink">
              {t("principle1Title")}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {t("principle1Body")}
            </p>
          </div>
          <div className="border border-hairline bg-surface p-6">
            <p className="font-mono text-xs text-accent-text">02</p>
            <h3 className="mt-3 text-base font-bold text-ink">
              {t("principle2Title")}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {t("principle2Body")}
            </p>
          </div>
          <div className="border border-hairline bg-surface p-6">
            <p className="font-mono text-xs text-accent-text">03</p>
            <h3 className="mt-3 text-base font-bold text-ink">
              {t("principle3Title")}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {t("principle3Body")}
            </p>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="mt-14 border border-hairline bg-surface p-6 sm:p-8">
        <h2 className="text-lg font-bold text-ink">{t("stackTitle")}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
          {t("stackBody")}
        </p>

        <div className="mt-6 border border-amber-border bg-amber-bg px-4 py-3 text-xs text-amber-text">
          {t("disclaimerNotice")}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/software"
            className="bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink"
          >
            {tNav("software")}
          </Link>
          <Link
            href="/guides"
            className="border border-hairline bg-canvas px-5 py-2.5 text-xs text-ink hover:border-strong"
          >
            {tNav("guides")}
          </Link>
        </div>
      </section>

      <div className="mt-10">
        <SupportAuthorCard variant="banner" />
      </div>
    </div>
  );
}
