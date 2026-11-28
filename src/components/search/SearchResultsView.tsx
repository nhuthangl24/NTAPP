"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { GuideCard } from "@/components/cards/GuideCard";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { useRouter } from "@/lib/i18n/navigation";
import type { SearchResultBundle } from "@/lib/repositories/interfaces";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/catalog";

interface SearchResultsViewProps {
  initialBundle: SearchResultBundle;
  initialType: "all" | "software" | "tools" | "games" | "guides";
  locale: Locale;
}

export function SearchResultsView({
  initialBundle,
  initialType,
  locale,
}: SearchResultsViewProps) {
  const t = useTranslations("search");
  const router = useRouter();
  const [queryInput, setQueryInput] = useState(initialBundle.query);
  const [activeType, setActiveType] = useState(initialType);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (queryInput.trim()) params.set("q", queryInput.trim());
    if (activeType !== "all") params.set("type", activeType);
    const qs = params.toString();
    router.push(qs ? `/search?${qs}` : "/search");
  };

  const handleTypeChange = (
    nextType: "all" | "software" | "tools" | "games" | "guides"
  ) => {
    setActiveType(nextType);
    const params = new URLSearchParams();
    if (queryInput.trim()) params.set("q", queryInput.trim());
    if (nextType !== "all") params.set("type", nextType);
    const qs = params.toString();
    router.push(qs ? `/search?${qs}` : "/search");
  };

  const showSoftware =
    (activeType === "all" || activeType === "software") &&
    initialBundle.software.items.length > 0;
  const showTools =
    (activeType === "all" || activeType === "tools") &&
    initialBundle.tools.items.length > 0;
  const showGames =
    (activeType === "all" || activeType === "games") &&
    initialBundle.games.items.length > 0;
  const showGuides =
    (activeType === "all" || activeType === "guides") &&
    initialBundle.guides.items.length > 0;

  const hasAnyResults = showSoftware || showTools || showGames || showGuides;

  const typeTabs: Array<{
    key: "all" | "software" | "tools" | "games" | "guides";
    count: number;
  }> = [
    { key: "all", count: initialBundle.totalCount },
    { key: "software", count: initialBundle.software.total },
    { key: "tools", count: initialBundle.tools.total },
    { key: "games", count: initialBundle.games.total },
    { key: "guides", count: initialBundle.guides.total },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
        /{locale.toUpperCase()}/SEARCH ·{" "}
        {t("resultCount", { count: initialBundle.totalCount })}
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
        {t("pageTitle")}
      </h1>
      <p className="mt-2 max-w-xl text-sm text-ink-muted">{t("pageSubtitle")}</p>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="mt-6 flex max-w-2xl items-stretch">
        <input
          type="search"
          value={queryInput}
          onChange={(e) => setQueryInput(e.target.value)}
          placeholder={t("placeholder")}
          aria-label={t("pageTitle")}
          className="min-w-0 flex-1 border border-r-0 border-hairline bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-accent-border focus:outline-none"
        />
        {queryInput ? (
          <button
            type="button"
            onClick={() => {
              setQueryInput("");
              router.push("/search");
            }}
            className="border-y border-hairline bg-surface px-3 font-mono text-xs text-ink-muted hover:text-ink"
          >
            {t("clear")}
          </button>
        ) : null}
        <button
          type="submit"
          className="bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
        >
          {t("pageTitle")}
        </button>
      </form>

      {/* Type Filter Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-hairline pb-6">
        {typeTabs.map((tab) => {
          const active = activeType === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleTypeChange(tab.key)}
              className={cn(
                "px-3.5 py-1.5 font-mono text-xs transition-colors",
                active
                  ? "bg-accent font-semibold text-accent-ink"
                  : "border border-hairline bg-surface text-ink-muted hover:border-strong hover:text-ink"
              )}
            >
              {t(`groups.${tab.key}`)} · {tab.count}
            </button>
          );
        })}
      </div>

      {/* Results Body */}
      <div className="mt-8 space-y-12">
        {hasAnyResults ? (
          <>
            {showSoftware ? (
              <section>
                <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.12em] text-accent-text">
                  {t("groups.software")} · {initialBundle.software.total}
                </h2>
                <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {initialBundle.software.items.map((item) => (
                    <ResourceCard key={item.id} item={item} locale={locale} />
                  ))}
                </div>
              </section>
            ) : null}

            {showTools ? (
              <section>
                <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.12em] text-accent-text">
                  {t("groups.tools")} · {initialBundle.tools.total}
                </h2>
                <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {initialBundle.tools.items.map((item) => (
                    <ResourceCard key={item.id} item={item} locale={locale} />
                  ))}
                </div>
              </section>
            ) : null}

            {showGames ? (
              <section>
                <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.12em] text-accent-text">
                  {t("groups.games")} · {initialBundle.games.total}
                </h2>
                <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {initialBundle.games.items.map((item) => (
                    <ResourceCard key={item.id} item={item} locale={locale} />
                  ))}
                </div>
              </section>
            ) : null}

            {showGuides ? (
              <section>
                <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.12em] text-accent-text">
                  {t("groups.guides")} · {initialBundle.guides.total}
                </h2>
                <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {initialBundle.guides.items.map((guide) => (
                    <GuideCard key={guide.id} guide={guide} locale={locale} />
                  ))}
                </div>
              </section>
            ) : null}
          </>
        ) : (
          <EmptyState
            title={t("emptyAllTitle")}
            description={t("emptyAllDescription", {
              query: initialBundle.query || "—",
            })}
            action={
              <button
                type="button"
                onClick={() => {
                  setQueryInput("");
                  setActiveType("all");
                  router.push("/search");
                }}
                className="bg-accent px-4 py-2 text-xs font-semibold text-accent-ink"
              >
                {t("clear")}
              </button>
            }
          />
        )}
      </div>
    </div>
  );
}
