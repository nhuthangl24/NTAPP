import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SearchResultsView } from "@/components/search/SearchResultsView";
import { searchService } from "@/lib/search/search-service";
import { createPageMetadata } from "@/lib/utils/metadata";
import { searchQuerySchema } from "@/lib/validation/schemas";
import type { Locale } from "@/types/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  const t = await getTranslations({ locale: loc, namespace: "search" });

  return createPageMetadata({
    locale: loc,
    path: "/search",
    title: t("pageTitle"),
    description: t("pageSubtitle"),
  });
}

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; type?: string }>;
}) {
  const [{ locale }, resolvedSearch] = await Promise.all([params, searchParams]);
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  const parsed = searchQuerySchema.safeParse({
    q: resolvedSearch.q ?? "",
    type: resolvedSearch.type ?? "all",
  });

  const query = parsed.success ? parsed.data.q : "";
  const activeType = parsed.success ? parsed.data.type : "all";

  const bundle = await searchService.search(query, loc, { type: activeType });

  return (
    <SearchResultsView
      initialBundle={bundle}
      initialType={activeType}
      locale={loc}
    />
  );
}
