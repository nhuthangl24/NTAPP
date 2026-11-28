"use client";

import { useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/catalog";

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryString = searchParams.toString();
  const targetHref = queryString ? `${pathname}?${queryString}` : pathname;

  return (
    <nav
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em]",
        className
      )}
    >
      <Link
        href={targetHref}
        locale="vi"
        aria-current={locale === "vi" ? "true" : undefined}
        className={cn(
          "px-1 py-0.5 transition-colors",
          locale === "vi"
            ? "font-semibold text-ink"
            : "text-ink-muted hover:text-ink"
        )}
      >
        VI
      </Link>
      <span className="text-ink-subtle" aria-hidden="true">
        /
      </span>
      <Link
        href={targetHref}
        locale="en"
        aria-current={locale === "en" ? "true" : undefined}
        className={cn(
          "px-1 py-0.5 transition-colors",
          locale === "en"
            ? "font-semibold text-ink"
            : "text-ink-muted hover:text-ink"
        )}
      >
        EN
      </Link>
    </nav>
  );
}
