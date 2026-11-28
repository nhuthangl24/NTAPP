import { getTranslations } from "next-intl/server";
import { GuideCard } from "@/components/cards/GuideCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/catalog";
import type { GuideCategoryKey, GuideItem } from "@/types/guide";

const ORDERED_GUIDE_CATEGORIES: GuideCategoryKey[] = [
  "getting-started",
  "install-download",
  "usage",
  "configuration",
  "tips-tricks",
  "troubleshooting",
  "games",
];

interface GuidesIndexViewProps {
  guides: GuideItem[];
  categoryCounts: Record<GuideCategoryKey, number>;
  activeCategory?: GuideCategoryKey;
  locale: Locale;
}

export async function GuidesIndexView({
  guides,
  categoryCounts,
  activeCategory,
  locale,
}: GuidesIndexViewProps) {
  const tGuides = await getTranslations("guides");

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
        /{locale.toUpperCase()}/GUIDES · {guides.length}
      </p>
      <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h1 className="text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
          {tGuides("title")}
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-ink-muted">
          {tGuides("subtitle")}
        </p>
      </div>

      {/* Category Filter Strip */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-hairline pb-6">
        <Link
          href="/guides"
          className={cn(
            "px-3.5 py-1.5 text-xs transition-colors",
            !activeCategory
              ? "bg-accent font-semibold text-accent-ink"
              : "border border-hairline bg-surface text-ink-muted hover:border-strong hover:text-ink"
          )}
        >
          {tGuides("allCategories")}
        </Link>
        {ORDERED_GUIDE_CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <Link
              key={category}
              href={`/guides?category=${category}`}
              className={cn(
                "px-3.5 py-1.5 text-xs transition-colors",
                active
                  ? "bg-accent font-semibold text-accent-ink"
                  : "border border-hairline bg-surface text-ink-muted hover:border-strong hover:text-ink"
              )}
            >
              {tGuides(`categories.${category}`)} ({categoryCounts[category]})
            </Link>
          );
        })}
      </div>

      {/* Guides Grid */}
      <div className="mt-8">
        {guides.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <GuideCard key={guide.id} guide={guide} locale={locale} />
            ))}
          </div>
        ) : (
          <EmptyState
            title={tGuides("emptyTitle")}
            description={tGuides("emptyDescription")}
            action={
              <Link
                href="/guides"
                className="bg-accent px-4 py-2 text-xs font-semibold text-accent-ink"
              >
                {tGuides("allCategories")}
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}
