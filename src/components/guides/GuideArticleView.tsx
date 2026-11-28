import { getTranslations } from "next-intl/server";
import { GuideCard } from "@/components/cards/GuideCard";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Link } from "@/lib/i18n/navigation";
import { cn, formatShortDate } from "@/lib/utils";
import type { Locale } from "@/types/catalog";
import type { GuideCategoryKey, GuideItem } from "@/types/guide";
import { GuideContentRenderer } from "./GuideContentRenderer";

const ORDERED_GUIDE_CATEGORIES: GuideCategoryKey[] = [
  "getting-started",
  "install-download",
  "usage",
  "configuration",
  "tips-tricks",
  "troubleshooting",
  "games",
];

interface GuideArticleViewProps {
  guide: GuideItem;
  prevGuide: GuideItem | null;
  nextGuide: GuideItem | null;
  relatedGuides: GuideItem[];
  locale: Locale;
}

export async function GuideArticleView({
  guide,
  prevGuide,
  nextGuide,
  relatedGuides,
  locale,
}: GuideArticleViewProps) {
  const tGuides = await getTranslations("guides");
  const tDetail = await getTranslations("detail");

  const toc = guide.tableOfContents[locale];
  const blocks = guide.content[locale];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[190px_1fr_190px] lg:gap-10">
        {/* Left Sidebar: Guide Categories */}
        <aside className="hidden lg:block lg:sticky lg:top-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            {tGuides("sidebarHeading")}
          </p>
          <nav aria-label={tGuides("sidebarHeading")} className="mt-4 space-y-2.5 text-xs">
            {ORDERED_GUIDE_CATEGORIES.map((category) => {
              const active = guide.category === category;
              return (
                <Link
                  key={category}
                  href={`/guides?category=${category}`}
                  className={cn(
                    "block py-0.5 transition-colors",
                    active
                      ? "border-l-2 border-accent-border pl-2.5 font-medium text-ink"
                      : "pl-3 text-ink-muted hover:text-ink"
                  )}
                >
                  {tGuides(`categories.${category}`)}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Center Main Article */}
        <article className="min-w-0">
          <Breadcrumb
            items={[
              { label: tDetail("home"), href: "/" },
              { label: tGuides("title"), href: "/guides" },
              {
                label: tGuides(`categories.${guide.category}`),
                href: `/guides?category=${guide.category}`,
              },
            ]}
          />

          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
            {tGuides(`categories.${guide.category}`)}
          </p>

          <h1 className="mt-2 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[42px]">
            {guide.title[locale]}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {guide.description[locale]}
          </p>

          <p className="mt-3 font-mono text-xs text-ink-muted">
            {guide.author} · {tGuides("published")}{" "}
            {formatShortDate(guide.publishedAt, locale)} · {tGuides("updated")}{" "}
            {formatShortDate(guide.updatedAt, locale)} ·{" "}
            {tGuides("minRead", { minutes: guide.readingTime })}
          </p>

          <div className="mt-6 border border-hairline bg-media">
            <MediaFrame
              src={guide.thumbnail.src}
              alt={guide.thumbnail.alt[locale]}
              aspectClassName="aspect-[16/9]"
              priority
              sizes="(max-width: 1024px) 100vw, 680px"
            />
          </div>

          <div className="mt-8">
            <GuideContentRenderer blocks={blocks} locale={locale} />
          </div>

          {/* Prev / Next Cards */}
          {(prevGuide || nextGuide) ? (
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-hairline pt-8 sm:grid-cols-2">
              {prevGuide ? (
                <Link
                  href={`/guides/${prevGuide.slug}`}
                  className="border border-hairline bg-surface p-4 transition-colors hover:border-strong"
                >
                  <p className="font-mono text-[11px] text-ink-muted">
                    {tGuides("prevArticle")}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-ink">
                    {prevGuide.title[locale]}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {nextGuide ? (
                <Link
                  href={`/guides/${nextGuide.slug}`}
                  className="border border-hairline bg-surface p-4 text-left transition-colors hover:border-strong sm:text-right"
                >
                  <p className="font-mono text-[11px] text-ink-muted">
                    {tGuides("nextArticle")}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-ink">
                    {nextGuide.title[locale]}
                  </p>
                </Link>
              ) : null}
            </div>
          ) : null}

          {/* Related Guides */}
          {relatedGuides.length > 0 ? (
            <section className="mt-12 border-t border-hairline pt-8">
              <h2 className="mb-5 text-lg font-bold tracking-tight text-ink">
                {tGuides("relatedGuidesHeading")}
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {relatedGuides.map((rel) => (
                  <GuideCard key={rel.id} guide={rel} locale={locale} />
                ))}
              </div>
            </section>
          ) : null}
        </article>

        {/* Right Sidebar: Table of Contents */}
        <aside className="hidden lg:block lg:sticky lg:top-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            {tGuides("tocHeading")}
          </p>
          <nav aria-label={tGuides("tocHeading")} className="mt-4 space-y-2 text-xs">
            {toc.map((entry) => (
              <a
                key={entry.id}
                href={`#${entry.id}`}
                className={cn(
                  "block text-ink-muted transition-colors hover:text-accent-text",
                  entry.level === 3 && "pl-3 text-[11px]"
                )}
              >
                {entry.text}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </div>
  );
}
