import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FeaturedBentoGrid } from "@/components/cards/FeaturedBentoGrid";
import { GuideCard } from "@/components/cards/GuideCard";
import { RecentPopularSplit } from "@/components/cards/RecentPopularSplit";
import { SupportAuthorCard } from "@/components/download/SupportAuthorCard";
import { HeroSearchBar } from "@/components/search/HeroSearchBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { MONTHLY_PICKS } from "@/data/site";
import { Link } from "@/lib/i18n/navigation";
import { guideRepository, resourceRepository } from "@/lib/repositories";
import { getResourceHref } from "@/lib/utils";
import { createPageMetadata } from "@/lib/utils/metadata";
import type { Locale } from "@/types/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  const t = await getTranslations({ locale: loc, namespace: "metadata" });

  return createPageMetadata({
    locale: loc,
    path: "/",
    title: t("defaultTitle"),
    description: t("defaultDescription"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  const tHome = await getTranslations("home");
  const tGuides = await getTranslations("guides");

  const [
    sectionCounts,
    guideCount,
    featuredItems,
    allResources,
    popularItems,
    latestGuides,
  ] = await Promise.all([
    resourceRepository.getSectionCounts(),
    guideRepository.getTotalPublishedCount(),
    resourceRepository.listFeatured(3),
    resourceRepository.list({ sort: "updated" }),
    resourceRepository.listPopular(3),
    guideRepository.listLatest(3),
  ]);

  const indexRows = [
    { num: "01", label: "SOFTWARE", href: "/software", active: true },
    { num: "02", label: "TOOLS", href: "/tools", active: false },
    { num: "03", label: "GAMES", href: "/games", active: false },
    { num: "04", label: "GUIDES", href: "/guides", active: false },
  ] as const;

  const stripItems = [
    {
      eyebrow: tHome("stripSoftwareLabel"),
      title: tHome("stripSoftwareTitle"),
      desc: tHome("stripSoftwareDesc"),
      countLabel: `${tHome("resourceCount", { count: sectionCounts.software })} →`,
      href: "/software",
    },
    {
      eyebrow: tHome("stripToolsLabel"),
      title: tHome("stripToolsTitle"),
      desc: tHome("stripToolsDesc"),
      countLabel: `${tHome("resourceCount", { count: sectionCounts.tools })} →`,
      href: "/tools",
    },
    {
      eyebrow: tHome("stripGamesLabel"),
      title: tHome("stripGamesTitle"),
      desc: tHome("stripGamesDesc"),
      countLabel: `${tHome("resourceCount", { count: sectionCounts.games })} →`,
      href: "/games",
    },
    {
      eyebrow: tHome("stripGuidesLabel"),
      title: tHome("stripGuidesTitle"),
      desc: tHome("stripGuidesDesc"),
      countLabel: `${tHome("articleCount", { count: guideCount })} →`,
      href: "/guides",
    },
  ] as const;

  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          {/* Hero Left */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
              {tHome("eyebrow")}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[54px]">
              {tHome("heroTitle")}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
              {tHome("heroSubtitle")}
            </p>

            <HeroSearchBar />

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/software"
                className="bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                {tHome("ctaPrimary")}
              </Link>
              <Link
                href="/guides"
                className="border border-hairline bg-surface px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-strong"
              >
                {tHome("ctaSecondary")}
              </Link>
            </div>
          </div>

          {/* Hero Right Index Card */}
          <div className="divide-y divide-hairline border border-hairline bg-canvas">
            {indexRows.map((row) => (
              <Link
                key={row.num}
                href={row.href}
                className="group flex items-center justify-between px-6 py-5 transition-colors hover:bg-surface"
              >
                <span
                  className={
                    row.active
                      ? "font-sans text-3xl font-bold tracking-tight text-accent-text sm:text-4xl"
                      : "font-sans text-3xl font-bold tracking-tight text-ink-subtle/60 transition-colors group-hover:text-accent-text sm:text-4xl"
                  }
                >
                  {row.num}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors group-hover:text-ink">
                  {row.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Category Strip */}
      <section className="border-y border-hairline">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {stripItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between px-6 py-7 transition-colors hover:bg-surface"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
                  {item.eyebrow}
                </p>
                <h2 className="mt-3 text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent-text">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {item.desc}
                </p>
              </div>
              <p className="mt-5 font-mono text-xs text-ink transition-colors group-hover:text-accent-text">
                {item.countLabel}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="mx-auto max-w-[1200px] space-y-16 px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Featured Downloads Bento */}
        <FeaturedBentoGrid items={featuredItems} locale={loc} />

        {/* Recently Added + Popular Picks */}
        <RecentPopularSplit
          allItems={allResources}
          popularItems={popularItems}
          locale={loc}
        />

        {/* Latest Guides */}
        <section>
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-ink">
              {tHome("latestGuides")}
            </h2>
            <Link
              href="/guides"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text transition-colors hover:underline"
            >
              {tHome("viewAll")}
            </Link>
          </div>
          {latestGuides.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {latestGuides.map((guide) => (
                <GuideCard key={guide.id} guide={guide} locale={loc} />
              ))}
            </div>
          ) : (
            <EmptyState
              title={tGuides("emptyTitle")}
              description={tGuides("emptyDescription")}
            />
          )}
        </section>

        {/* Editor's Pick Highlight Box */}
        <section className="border border-accent-border bg-accent-soft p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
                {tHome("editorsPickEyebrow")}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {tHome("editorsPickTitle")}
              </h2>
            </div>

            <div className="space-y-3">
              {MONTHLY_PICKS.map((pick) => (
                <Link
                  key={pick.slug}
                  href={getResourceHref(pick.section, pick.slug)}
                  className="group flex flex-wrap items-baseline gap-2 text-sm transition-colors"
                >
                  <span className="font-mono text-xs text-accent-text">
                    {pick.index} ·
                  </span>
                  <span className="font-semibold text-ink transition-colors group-hover:text-accent-text">
                    {pick.title}
                  </span>
                  <span className="text-ink-muted">— {pick.note[loc]}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* About Strip */}
        <section className="border-t border-hairline pt-10">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_1fr]">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
              {tHome("aboutEyebrow")}
            </p>
            <div>
              <p className="text-lg font-medium leading-relaxed text-ink sm:text-xl">
                {tHome("aboutStatement")}
              </p>
              <Link
                href="/about"
                className="mt-4 inline-block font-mono text-xs text-accent-text hover:underline"
              >
                {tHome("aboutMore")}
              </Link>
            </div>
          </div>
        </section>

        {/* Support Author */}
        <SupportAuthorCard variant="banner" />
      </div>
    </div>
  );
}
