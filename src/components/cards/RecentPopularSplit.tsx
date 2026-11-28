"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { formatDayMonth, getResourceHref } from "@/lib/utils";
import type { Locale, ResourceItem, SortOption } from "@/types/catalog";

interface RecentPopularSplitProps {
  allItems: ResourceItem[];
  popularItems: ResourceItem[];
  locale: Locale;
}

export function RecentPopularSplit({
  allItems,
  popularItems,
  locale,
}: RecentPopularSplitProps) {
  const tHome = useTranslations("home");
  const tCatalog = useTranslations("catalog");
  const [sortMode, setSortMode] = useState<SortOption>("newest");

  const sortedRecent = useMemo(() => {
    const copy = [...allItems];
    if (sortMode === "newest") {
      copy.sort(
        (a, b) =>
          new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
      );
    } else if (sortMode === "popular") {
      copy.sort((a, b) => b.popularityScore - a.popularityScore);
    } else {
      copy.sort(
        (a, b) =>
          new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
      );
    }
    return copy.slice(0, 3);
  }, [allItems, sortMode]);

  return (
    <section className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-14">
      {/* Left: Recently Added / Sortable */}
      <div>
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-ink">
            {tHome("recentlyAdded")}
          </h2>
          <div className="relative">
            <select
              aria-label={tCatalog("sortHeading")}
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortOption)}
              className="appearance-none border border-hairline bg-surface py-1.5 pl-3 pr-7 font-mono text-[11px] text-ink transition-colors hover:border-strong focus:border-accent-border focus:outline-none"
            >
              <option value="newest">{tCatalog("sortNewest")}</option>
              <option value="updated">{tCatalog("sortUpdated")}</option>
              <option value="popular">{tCatalog("sortPopular")}</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
          </div>
        </div>
        <div className="divide-y divide-hairline border-t border-b border-hairline">
          {sortedRecent.map((item) => (
            <Link
              key={item.id}
              href={getResourceHref(item.section, item.slug)}
              className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-surface/70"
            >
              <span className="text-sm font-medium text-ink transition-colors group-hover:text-accent-text">
                {item.title}
              </span>
              <span className="shrink-0 font-mono text-xs text-ink-muted">
                v{item.version} · {formatDayMonth(item.lastUpdated)}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Right: Popular Picks */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-ink">
            {tHome("popularPicks")}
          </h2>
        </div>
        <div className="divide-y divide-hairline border-t border-b border-hairline">
          {popularItems.slice(0, 3).map((item, idx) => (
            <Link
              key={item.id}
              href={getResourceHref(item.section, item.slug)}
              className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-surface/70"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="font-mono text-xs text-ink-subtle">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="truncate text-sm font-medium text-ink transition-colors group-hover:text-accent-text">
                  {item.title}
                </span>
              </div>
              <span className="shrink-0 text-xs text-ink-muted">
                {item.editorialBadge
                  ? item.editorialBadge[locale]
                  : item.platformLabel[locale]}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
