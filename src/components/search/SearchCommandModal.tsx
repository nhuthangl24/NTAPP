"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/lib/i18n/navigation";
import type { SearchResultBundle } from "@/lib/repositories/interfaces";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/catalog";

interface SearchCommandModalProps {
  initialQuery: string;
  onClose: () => void;
}

interface FlatResultEntry {
  href: string;
  key: string;
}

export function SearchCommandModal({
  initialQuery,
  onClose,
}: SearchCommandModalProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("search");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState(initialQuery);
  const [bundle, setBundle] = useState<SearchResultBundle | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams({
          q: query,
          locale,
          limit: "4",
        });
        const response = await fetch(`/api/search?${params.toString()}`, {
          signal: controller.signal,
        });
        if (response.ok) {
          const data = (await response.json()) as SearchResultBundle;
          setBundle(data);
          setActiveIndex(0);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setBundle(null);
        }
      } finally {
        setIsLoading(false);
      }
    }, 100);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query, locale]);

  const { flatEntries, indexByKey } = useMemo(() => {
    const entries: FlatResultEntry[] = [];
    if (bundle) {
      for (const item of bundle.software.items) {
        entries.push({ key: `sw-${item.id}`, href: `/software/${item.slug}` });
      }
      for (const item of bundle.tools.items) {
        entries.push({ key: `tl-${item.id}`, href: `/tools/${item.slug}` });
      }
      for (const guide of bundle.guides.items) {
        entries.push({ key: `gd-${guide.id}`, href: `/guides/${guide.slug}` });
      }
      for (const item of bundle.games.items) {
        entries.push({ key: `gm-${item.id}`, href: `/games/${item.slug}` });
      }
    }
    const map = new Map<string, number>();
    entries.forEach((entry, index) => map.set(entry.key, index));
    return { flatEntries: entries, indexByKey: map };
  }, [bundle]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowDown" && flatEntries.length > 0) {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % flatEntries.length);
        return;
      }
      if (event.key === "ArrowUp" && flatEntries.length > 0) {
        event.preventDefault();
        setActiveIndex(
          (prev) => (prev - 1 + flatEntries.length) % flatEntries.length
        );
        return;
      }
      if (event.key === "Enter") {
        const selected = flatEntries[activeIndex];
        if (selected) {
          event.preventDefault();
          onClose();
          router.push(selected.href);
        } else if (query.trim()) {
          event.preventDefault();
          onClose();
          router.push(`/search?q=${encodeURIComponent(query.trim())}`);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [flatEntries, activeIndex, onClose, router, query]);

  const navigateTo = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t("pageTitle")}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.14 }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-backdrop px-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.16 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl border border-hairline bg-surface shadow-2xl"
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-hairline px-5 py-4">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("placeholder")}
            aria-label={t("pageTitle")}
            className="w-full bg-transparent text-base font-medium text-ink placeholder:text-ink-subtle focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="shrink-0 border border-hairline bg-media px-2.5 py-1 font-mono text-[11px] text-ink-muted transition-colors hover:border-strong hover:text-ink"
            >
              {t("clear")}
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 border border-hairline bg-media px-2.5 py-1 font-mono text-[11px] text-ink-muted transition-colors hover:border-strong hover:text-ink"
          >
            {t("esc")}
          </button>
        </div>

        {/* Grouped Live Results */}
        <div className="max-h-[60vh] overflow-y-auto px-5 py-4">
          {isLoading && !bundle ? (
            <p className="py-6 text-sm text-ink-muted">...</p>
          ) : bundle ? (
            <div className="space-y-5">
              {/* Software group */}
              <section>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text">
                  {t("groups.software")} · {bundle.software.total}
                </p>
                {bundle.software.items.length > 0 ? (
                  <div className="space-y-1">
                    {bundle.software.items.map((item) => {
                      const idx = indexByKey.get(`sw-${item.id}`) ?? -1;
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(`/software/${item.slug}`)}
                          className={cn(
                            "flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors",
                            active
                              ? "bg-elevated text-ink"
                              : "text-ink hover:bg-media"
                          )}
                        >
                          <span className="text-sm font-medium">{item.title}</span>
                          <span className="font-mono text-xs text-ink-muted">
                            {item.platformLabel[locale]} · v{item.version}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="px-1 py-1 text-xs text-ink-muted">
                    {t("noMatchesGroup")}
                  </p>
                )}
              </section>

              {/* Tools group */}
              {(bundle.tools.total > 0 || query.trim() !== "") && (
                <section>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text">
                    {t("groups.tools")} · {bundle.tools.total}
                  </p>
                  {bundle.tools.items.length > 0 ? (
                    <div className="space-y-1">
                      {bundle.tools.items.map((item) => {
                        const idx = indexByKey.get(`tl-${item.id}`) ?? -1;
                        const active = idx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => navigateTo(`/tools/${item.slug}`)}
                            className={cn(
                              "flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors",
                              active
                                ? "bg-elevated text-ink"
                                : "text-ink hover:bg-media"
                            )}
                          >
                            <span className="text-sm font-medium">
                              {item.title}
                            </span>
                            <span className="font-mono text-xs text-ink-muted">
                              {item.platformLabel[locale]} · v{item.version}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="px-1 py-1 text-xs text-ink-muted">
                      {t("noMatchesGroup")}
                    </p>
                  )}
                </section>
              )}

              {/* Guides group */}
              <section>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text">
                  {t("groups.guides")} · {bundle.guides.total}
                </p>
                {bundle.guides.items.length > 0 ? (
                  <div className="space-y-1">
                    {bundle.guides.items.map((guide) => {
                      const idx = indexByKey.get(`gd-${guide.id}`) ?? -1;
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={guide.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(`/guides/${guide.slug}`)}
                          className={cn(
                            "flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors",
                            active
                              ? "bg-elevated text-ink"
                              : "text-ink hover:bg-media"
                          )}
                        >
                          <span className="text-sm font-medium">
                            {guide.title[locale]}
                          </span>
                          <span className="font-mono text-xs text-ink-muted">
                            {guide.readingTime}{" "}
                            {locale === "vi" ? "phút" : "min"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="px-1 py-1 text-xs text-ink-muted">
                    {t("noMatchesGroup")}
                  </p>
                )}
              </section>

              {/* Games group */}
              <section>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text">
                  {t("groups.games")} · {bundle.games.total}
                </p>
                {bundle.games.items.length > 0 ? (
                  <div className="space-y-1">
                    {bundle.games.items.map((item) => {
                      const idx = indexByKey.get(`gm-${item.id}`) ?? -1;
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(`/games/${item.slug}`)}
                          className={cn(
                            "flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors",
                            active
                              ? "bg-elevated text-ink"
                              : "text-ink hover:bg-media"
                          )}
                        >
                          <span className="text-sm font-medium">{item.title}</span>
                          <span className="font-mono text-xs text-ink-muted">
                            {item.platformLabel[locale]} · v{item.version}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="px-1 py-1 text-xs text-ink-muted">
                    {t("noMatchesGroup")}
                  </p>
                )}
              </section>
            </div>
          ) : null}
        </div>

        {/* Footer Hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline px-5 py-3 text-[11px] text-ink-muted">
          <span className="font-mono">{t("keyboardHint")}</span>
          <button
            type="button"
            onClick={() =>
              navigateTo(
                query.trim()
                  ? `/search?q=${encodeURIComponent(query.trim())}`
                  : "/search"
              )
            }
            className="font-mono text-accent-text hover:underline"
          >
            {t("viewAllResults")}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
