import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GuidesIndexView } from "@/components/guides/GuidesIndexView";
import { guideRepository } from "@/lib/repositories";
import { createPageMetadata } from "@/lib/utils/metadata";
import type { Locale } from "@/types/catalog";
import type { GuideCategoryKey } from "@/types/guide";

export const dynamic = "force-dynamic";

const VALID_CATEGORIES = new Set<GuideCategoryKey>([
  "getting-started",
  "install-download",
  "usage",
  "configuration",
  "tips-tricks",
  "troubleshooting",
  "games",
]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  const t = await getTranslations({ locale: loc, namespace: "guides" });

  return createPageMetadata({
    locale: loc,
    path: "/guides",
    title: t("title"),
    description: t("subtitle"),
  });
}

export default async function GuidesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; tag?: string }>;
}) {
  const [{ locale }, resolvedSearch] = await Promise.all([params, searchParams]);
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  const activeCategory = VALID_CATEGORIES.has(
    resolvedSearch.category as GuideCategoryKey
  )
    ? (resolvedSearch.category as GuideCategoryKey)
    : undefined;

  const [guides, categoryCounts] = await Promise.all([
    guideRepository.list({
      category: activeCategory,
      tag: resolvedSearch.tag,
    }),
    guideRepository.getCategoryCounts(),
  ]);

  return (
    <GuidesIndexView
      guides={guides}
      categoryCounts={categoryCounts}
      activeCategory={activeCategory}
      locale={loc}
    />
  );
}
