import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { LEGAL_DOCUMENTS } from "@/data/site";
import { routing } from "@/lib/i18n/routing";
import { formatShortDate } from "@/lib/utils";
import { createPageMetadata } from "@/lib/utils/metadata";
import type { Locale } from "@/types/catalog";

type LegalSlug = keyof typeof LEGAL_DOCUMENTS;

export function generateStaticParams() {
  const docs = Object.keys(LEGAL_DOCUMENTS);
  return routing.locales.flatMap((locale) =>
    docs.map((doc) => ({ locale, doc }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; doc: string }>;
}): Promise<Metadata> {
  const { locale, doc } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  const entry = LEGAL_DOCUMENTS[doc as LegalSlug];
  if (!entry) return { title: "404" };

  return createPageMetadata({
    locale: loc,
    path: `/legal/${doc}`,
    title: entry.title[loc],
    description: entry.sections[0]?.body[loc] ?? entry.title[loc],
  });
}

export default async function LegalDocPage({
  params,
}: {
  params: Promise<{ locale: string; doc: string }>;
}) {
  const { locale, doc } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  const entry = LEGAL_DOCUMENTS[doc as LegalSlug];
  if (!entry) {
    notFound();
  }

  const tDetail = await getTranslations("detail");
  const tGuides = await getTranslations("guides");

  return (
    <div className="mx-auto max-w-[900px] px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: tDetail("home"), href: "/" },
          { label: entry.title[loc] },
        ]}
      />
      <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {entry.title[loc]}
      </h1>
      <p className="mt-2 font-mono text-xs text-ink-muted">
        {tGuides("updated")}: {formatShortDate(entry.updatedAt, loc)}
      </p>

      <div className="mt-8 space-y-6 border-t border-hairline pt-8">
        {entry.sections.map((section) => (
          <section key={section.heading[loc]}>
            <h2 className="text-base font-bold text-ink">
              {section.heading[loc]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {section.body[loc]}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
