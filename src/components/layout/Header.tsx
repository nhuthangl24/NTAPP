"use client";

import { Suspense, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { MAIN_NAV_ITEMS, SITE_CONFIG } from "@/config/site";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";
import { ThemeToggle } from "@/components/navigation/ThemeToggle";
import { useSearchModal } from "@/components/search/SearchProvider";
import { Badge } from "@/components/ui/Badge";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { openSearch } = useSearchModal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isNavActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Brand */}
        <Link
          href="/"
          className="font-mono text-sm font-bold tracking-[0.06em] text-ink transition-colors hover:text-accent-text"
        >
          {SITE_CONFIG.brandHeader}
        </Link>

        {/* Center Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {MAIN_NAV_ITEMS.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                  active
                    ? "font-semibold text-accent-text"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => openSearch("")}
            aria-label={t("searchTrigger")}
            title={t("searchTrigger")}
            className="inline-flex h-8 w-8 items-center justify-center text-ink-muted transition-colors hover:text-ink"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <Suspense fallback={<span className="font-mono text-[11px] text-ink-muted">VI / EN</span>}>
            <LanguageSwitcher />
          </Suspense>

          <ThemeToggle />

          <Badge variant="pill" className="hidden sm:inline-flex">
            {t("freeBadge")}
          </Badge>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t("menuClose") : t("menuOpen")}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 items-center justify-center border border-hairline text-ink md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen ? (
        <div className="border-t border-hairline bg-sidebar px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "border-b border-hairline pb-2 font-mono text-xs uppercase tracking-[0.12em]",
                    active ? "font-semibold text-accent-text" : "text-ink-muted"
                  )}
                >
                  {t(item.key)}
                </Link>
              );
            })}
            <div className="pt-1">
              <Badge variant="pill">{t("freeBadge")}</Badge>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
