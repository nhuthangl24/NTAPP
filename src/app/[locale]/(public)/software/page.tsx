import type { Metadata } from "next";
import {
  buildSectionListingMetadata,
  renderSectionListingPage,
  type CatalogSearchParams,
} from "@/lib/utils/section-pages";
import type { Locale } from "@/types/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildSectionListingMetadata(
    (locale === "en" ? "en" : "vi") as Locale,
    "software"
  );
}

export default async function SoftwarePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<CatalogSearchParams>;
}) {
  const [{ locale }, resolvedSearch] = await Promise.all([params, searchParams]);
  return renderSectionListingPage(
    (locale === "en" ? "en" : "vi") as Locale,
    "software",
    resolvedSearch
  );
}
