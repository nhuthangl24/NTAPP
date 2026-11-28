"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/lib/i18n/navigation";

export function HeroSearchBar() {
  const t = useTranslations("home");
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label={t("searchButton")}
      className="mt-6 flex w-full max-w-lg items-stretch"
    >
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("searchPlaceholder")}
        aria-label={t("searchPlaceholder")}
        className="min-w-0 flex-1 border border-r-0 border-hairline bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-accent-border focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
      >
        {t("searchButton")}
      </button>
    </form>
  );
}
