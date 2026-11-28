"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Link } from "@/lib/i18n/navigation";
import { cn, getResourceHref } from "@/lib/utils";
import type {
  Locale,
  PlatformKey,
  ResourceCategoryKey,
  ResourceItem,
  ResourceSection,
  SortOption,
} from "@/types/catalog";

interface CatalogViewProps {
  section: ResourceSection;
  items: ResourceItem[];
  availablePlatforms: PlatformKey[];
  availableCategories: ResourceCategoryKey[];
  availableTags: string[];
  locale: Locale;
  initialPlatform?: PlatformKey;
  initialCategory?: ResourceCategoryKey;
  initialTag?: string;
  initialSort?: SortOption;
}

const PAGE_SIZE = 6;

export function CatalogView({
  section,
  items,
  availablePlatforms,
  availableCategories,
  availableTags,
  locale,
  initialPlatform,
  initialCategory,
  initialTag,
  initialSort = "updated",
}: CatalogViewProps) {
  const tCatalog = useTranslations("catalog");
  const tPlatforms = useTranslations("platforms");
  const tCategories = useTranslations("categories");

  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformKey[]>(
    initialPlatform ? [initialPlatform] : []
  );
  const [selectedCategory, setSelectedCategory] = useState<
    ResourceCategoryKey | undefined
  >(initialCategory);
  const [selectedTag, setSelectedTag] = useState<string | undefined>(
    initialTag
  );
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [updatedOnly, setUpdatedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [page, setPage] = useState(1);
  const [extraVisibleCount, setExtraVisibleCount] = useState(0);

  const togglePlatform = (platform: PlatformKey) => {
    setPage(1);
    setExtraVisibleCount(0);
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  const clearFilters = () => {
    setSelectedPlatforms([]);
    setSelectedCategory(undefined);
    setSelectedTag(undefined);
    setFeaturedOnly(false);
    setUpdatedOnly(false);
    setSortBy("updated");
    setPage(1);
    setExtraVisibleCount(0);
  };

  const hasActiveFilters =
    selectedPlatforms.length > 0 ||
    Boolean(selectedCategory) ||
    Boolean(selectedTag) ||
    featuredOnly ||
    updatedOnly;

  const filteredItems = useMemo(() => {
    let result = [...items];

    if (selectedPlatforms.length > 0) {
      result = result.filter((item) =>
        selectedPlatforms.some((p) => item.platform.includes(p))
      );
    }

    if (selectedCategory) {
      result = result.filter((item) => item.category === selectedCategory);
    }

    if (selectedTag) {
      const normalized = selectedTag.toLowerCase();
      result = result.filter((item) =>
        item.tags.some((t) => t.toLowerCase() === normalized)
      );
    }

    if (featuredOnly) {
      result = result.filter((item) => item.featured);
    }

    if (updatedOnly) {
      const cutoff = new Date("2026-11-18").getTime();
      result = result.filter(
        (item) => new Date(item.lastUpdated).getTime() >= cutoff
      );
    }

    if (sortBy === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
      );
    } else if (sortBy === "popular") {
      result.sort((a, b) => b.popularityScore - a.popularityScore);
    } else {
      result.sort(
        (a, b) =>
          new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
      );
    }

    return result;
  }, [
    items,
    selectedPlatforms,
    selectedCategory,
    selectedTag,
    featuredOnly,
    updatedOnly,
    sortBy,
  ]);

  const spotlightItem = useMemo(() => {
    if (hasActiveFilters) return null;
    return items.find((i) => i.featured) ?? items[0] ?? null;
  }, [items, hasActiveFilters]);

  const gridSource = useMemo(() => {
    if (!spotlightItem) return filteredItems;
    return filteredItems.filter((item) => item.id !== spotlightItem.id);
  }, [filteredItems, spotlightItem]);

  const totalPages = Math.max(1, Math.ceil(gridSource.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visibleCount = PAGE_SIZE + extraVisibleCount;
  const paginatedItems = gridSource.slice(startIndex, startIndex + visibleCount);
  const canLoadMore = startIndex + visibleCount < gridSource.length;

  const sectionHeading =
    section === "software"
      ? tCatalog("softwareTitle")
      : section === "tools"
        ? tCatalog("toolsTitle")
        : tCatalog("gamesTitle");

  const sectionSubtitle =
    section === "software"
      ? tCatalog("softwareSubtitle")
      : section === "tools"
        ? tCatalog("toolsSubtitle")
        : tCatalog("gamesSubtitle");

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Header Row */}
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
        /{locale.toUpperCase()}/{section.toUpperCase()} · {items.length}
      </p>
      <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h1 className="text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
          {sectionHeading}
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-ink-muted">
          {sectionSubtitle}
        </p>
      </div>

      {/* Horizontal Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-hairline pb-6">
        <button
          type="button"
          onClick={clearFilters}
          className={cn(
            "px-3.5 py-1.5 text-xs transition-colors",
            !hasActiveFilters
              ? "bg-accent font-semibold text-accent-ink"
              : "border border-hairline bg-surface text-ink-muted hover:border-strong hover:text-ink"
          )}
        >
          {tCatalog("all")}
        </button>

        {availablePlatforms.map((platform) => {
          const active = selectedPlatforms.includes(platform);
          return (
            <button
              key={platform}
              type="button"
              onClick={() => togglePlatform(platform)}
              className={cn(
                "px-3.5 py-1.5 text-xs transition-colors",
                active
                  ? "bg-accent font-semibold text-accent-ink"
                  : "border border-hairline bg-surface text-ink-muted hover:border-strong hover:text-ink"
              )}
            >
              {tPlatforms(platform)}
            </button>
          );
        })}

        {availableCategories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setPage(1);
                setExtraVisibleCount(0);
                setSelectedCategory((prev) => (prev === cat ? undefined : cat));
              }}
              className={cn(
                "px-3.5 py-1.5 text-xs transition-colors",
                active
                  ? "bg-accent font-semibold text-accent-ink"
                  : "border border-hairline bg-surface text-ink-muted hover:border-strong hover:text-ink"
              )}
            >
              {tCategories(cat)}
            </button>
          );
        })}
      </div>

      {/* Sidebar + Main Catalog */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[200px_1fr] lg:gap-10">
        {/* Left Filter Sidebar */}
        <aside className="space-y-6">
          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {tCatalog("filtersHeading")}
            </h2>
            <div className="mt-3 space-y-2.5 text-xs">
              <label className="flex cursor-pointer items-center gap-2.5 text-ink">
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(e) => {
                    setPage(1);
                    setFeaturedOnly(e.target.checked);
                  }}
                  className="h-3.5 w-3.5 accent-accent-text"
                />
                <span>{tCatalog("featuredFilter")}</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2.5 text-ink">
                <input
                  type="checkbox"
                  checked={updatedOnly}
                  onChange={(e) => {
                    setPage(1);
                    setUpdatedOnly(e.target.checked);
                  }}
                  className="h-3.5 w-3.5 accent-accent-text"
                />
                <span>{tCatalog("updatedFilter")}</span>
              </label>

              {availablePlatforms.slice(0, 4).map((platform) => (
                <label
                  key={`chk-${platform}`}
                  className="flex cursor-pointer items-center gap-2.5 text-ink"
                >
                  <input
                    type="checkbox"
                    checked={selectedPlatforms.includes(platform)}
                    onChange={() => togglePlatform(platform)}
                    className="h-3.5 w-3.5 accent-accent-text"
                  />
                  <span>{tPlatforms(platform)}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {tCatalog("sortHeading")}
            </h2>
            <div className="relative mt-2.5">
              <select
                aria-label={tCatalog("sortHeading")}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full appearance-none border border-hairline bg-surface py-2 pl-3 pr-8 text-xs text-ink focus:border-accent-border focus:outline-none"
              >
                <option value="updated">{tCatalog("sortUpdated")}</option>
                <option value="newest">{tCatalog("sortNewest")}</option>
                <option value="popular">{tCatalog("sortPopular")}</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
            </div>
          </div>

          {availableTags.length > 0 ? (
            <div>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                {tCatalog("tagsHeading")}
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {availableTags.slice(0, 8).map((tag) => {
                  const active = selectedTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setPage(1);
                        setSelectedTag((prev) => (prev === tag ? undefined : tag));
                      }}
                      className={cn(
                        "border px-2 py-0.5 font-mono text-[10px] transition-colors",
                        active
                          ? "border-accent-border bg-accent-soft text-accent-text"
                          : "border-hairline bg-surface text-ink-muted hover:text-ink"
                      )}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="w-full border border-hairline bg-surface px-3 py-2 font-mono text-[11px] text-ink transition-colors hover:border-accent-border hover:text-accent-text"
            >
              {tCatalog("clearFilters")}
            </button>
          ) : null}
        </aside>

        {/* Main Content */}
        <div>
          {/* Featured Spotlight Box */}
          {spotlightItem ? (
            <div className="mb-8 border border-hairline bg-sidebar p-5 sm:p-6">
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1.35fr_1fr]">
                <Link
                  href={getResourceHref(spotlightItem.section, spotlightItem.slug)}
                  className="group block"
                >
                  <MediaFrame
                    src={spotlightItem.thumbnail.src}
                    alt={spotlightItem.thumbnail.alt[locale]}
                    aspectClassName="aspect-[4/3]"
                    priority
                    sizes="(max-width: 768px) 100vw, 480px"
                  />
                </Link>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
                    {tCatalog("featuredBadge")}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">
                    {spotlightItem.title}
                  </h2>
                  <p className="mt-2 text-sm text-ink-muted">
                    {spotlightItem.description[locale]}
                  </p>
                  <Link
                    href={getResourceHref(spotlightItem.section, spotlightItem.slug)}
                    className="mt-5 inline-flex bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                  >
                    {tCatalog("viewDetails")}
                  </Link>
                </div>
              </div>
            </div>
          ) : null}

          {/* Grid */}
          {paginatedItems.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {paginatedItems.map((item) => (
                  <ResourceCard key={item.id} item={item} locale={locale} />
                ))}
              </div>

              {/* Pagination + Load More */}
              {(totalPages > 1 || canLoadMore) ? (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, index) => {
                    const pageNumber = index + 1;
                    const active = pageNumber === safePage;
                    return (
                      <button
                        key={pageNumber}
                        type="button"
                        onClick={() => {
                          setPage(pageNumber);
                          setExtraVisibleCount(0);
                        }}
                        className={cn(
                          "h-9 min-w-9 border px-3 font-mono text-xs transition-colors",
                          active
                            ? "border-accent-border bg-accent-soft text-accent-text"
                            : "border-hairline bg-surface text-ink-muted hover:border-strong hover:text-ink"
                        )}
                      >
                        {pageNumber}
                      </button>
                    );
                  })}
                  {canLoadMore ? (
                    <button
                      type="button"
                      onClick={() => setExtraVisibleCount((prev) => prev + PAGE_SIZE)}
                      className="h-9 border border-hairline bg-surface px-4 font-mono text-xs text-ink transition-colors hover:border-accent-border hover:text-accent-text"
                    >
                      {tCatalog("loadMore")}
                    </button>
                  ) : null}
                </div>
              ) : null}
            </>
          ) : !spotlightItem ? (
            <EmptyState
              title={tCatalog("emptyTitle")}
              description={tCatalog("emptyDescription")}
              action={
                <button
                  type="button"
                  onClick={clearFilters}
                  className="bg-accent px-4 py-2 text-xs font-semibold text-accent-ink"
                >
                  {tCatalog("clearFilters")}
                </button>
              }
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
