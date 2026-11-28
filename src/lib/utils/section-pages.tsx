import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ResourceDetailView } from "@/components/download/ResourceDetailView";
import { CatalogView } from "@/components/filters/CatalogView";
import { guideRepository, resourceRepository } from "@/lib/repositories";
import { createPageMetadata } from "@/lib/utils/metadata";
import type {
  Locale,
  PlatformKey,
  ResourceCategoryKey,
  ResourceSection,
  SortOption,
} from "@/types/catalog";

export interface CatalogSearchParams {
  platform?: string;
  category?: string;
  tag?: string;
  sort?: string;
}

export async function buildSectionListingMetadata(
  locale: Locale,
  section: ResourceSection
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "catalog" });

  const titleKey =
    section === "software"
      ? "softwareTitle"
      : section === "tools"
        ? "toolsTitle"
        : "gamesTitle";
  const subtitleKey =
    section === "software"
      ? "softwareSubtitle"
      : section === "tools"
        ? "toolsSubtitle"
        : "gamesSubtitle";

  return createPageMetadata({
    locale,
    path: `/${section}`,
    title: t(titleKey),
    description: t(subtitleKey),
  });
}

export async function renderSectionListingPage(
  locale: Locale,
  section: ResourceSection,
  searchParams: CatalogSearchParams
) {
  setRequestLocale(locale);

  const [items, availablePlatforms, availableCategories, availableTags] =
    await Promise.all([
      resourceRepository.list({ section, sort: "updated" }),
      resourceRepository.getAvailablePlatforms(section),
      resourceRepository.getAvailableCategories(section),
      resourceRepository.getAvailableTags(section),
    ]);

  const initialPlatform = availablePlatforms.includes(
    searchParams.platform as PlatformKey
  )
    ? (searchParams.platform as PlatformKey)
    : undefined;

  const initialCategory = availableCategories.includes(
    searchParams.category as ResourceCategoryKey
  )
    ? (searchParams.category as ResourceCategoryKey)
    : undefined;

  const initialSort = (
    ["newest", "updated", "popular"].includes(searchParams.sort ?? "")
      ? searchParams.sort
      : "updated"
  ) as SortOption;

  return (
    <CatalogView
      section={section}
      items={items}
      availablePlatforms={availablePlatforms}
      availableCategories={availableCategories}
      availableTags={availableTags}
      locale={locale}
      initialPlatform={initialPlatform}
      initialCategory={initialCategory}
      initialTag={searchParams.tag}
      initialSort={initialSort}
    />
  );
}

export async function buildSectionDetailMetadata(
  locale: Locale,
  section: ResourceSection,
  slug: string
): Promise<Metadata> {
  const item = await resourceRepository.getBySlug(section, slug);
  if (!item) {
    return { title: "404" };
  }

  return createPageMetadata({
    locale,
    path: `/${section}/${slug}`,
    title: `${item.title} v${item.version}`,
    description: item.description[locale],
    type: "article",
  });
}

export async function renderSectionDetailPage(
  locale: Locale,
  section: ResourceSection,
  slug: string
) {
  setRequestLocale(locale);

  const item = await resourceRepository.getBySlug(section, slug);
  if (!item) {
    notFound();
  }

  const [relatedResources, allGuides] = await Promise.all([
    resourceRepository.getRelated(item, 3),
    guideRepository.list(),
  ]);

  const relatedGuides = (item.relatedGuideSlugs ?? [])
    .map((guideSlug) => allGuides.find((g) => g.slug === guideSlug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <ResourceDetailView
      item={item}
      relatedResources={relatedResources}
      relatedGuides={relatedGuides}
      locale={locale}
    />
  );
}
