"use client";

import { Suspense, useState, type FormEvent, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { ADMIN_NAV_ITEMS, SITE_CONFIG } from "@/config/site";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";
import { ThemeToggle } from "@/components/navigation/ThemeToggle";
import { Link, usePathname, useRouter } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  children: ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
  const tAdmin = useTranslations("admin");
  const pathname = usePathname();
  const router = useRouter();
  const [quickQuery, setQuickQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleQuickSearch = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = quickQuery.trim();
    router.push(
      trimmed
        ? `/admin/resources?q=${encodeURIComponent(trimmed)}`
        : "/admin/resources"
    );
  };

  const getHeaderTitle = () => {
    if (pathname.startsWith("/admin/resources/")) {
      return tAdmin("nav.resources");
    }
    const matched = ADMIN_NAV_ITEMS.find((item) => isActive(item.href));
    return matched ? tAdmin(`nav.${matched.key}`) : tAdmin("overview.title");
  };

  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      {/* Desktop Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-hairline bg-sidebar lg:flex">
        <div>
          <div className="flex h-16 items-center border-b border-hairline px-6">
            <Link href="/admin" className="font-mono text-sm font-bold tracking-[0.06em]">
              {SITE_CONFIG.brandFooter}{" "}
              <span className="font-normal text-ink-muted">
                {tAdmin("brandSuffix")}
              </span>
            </Link>
          </div>

          <nav aria-label="Admin navigation" className="mt-4 space-y-1 px-3">
            {ADMIN_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    "block px-3 py-2.5 text-xs transition-colors",
                    active
                      ? "border-l-2 border-accent-border bg-media font-medium text-accent-text"
                      : "text-ink-muted hover:bg-media hover:text-ink"
                  )}
                >
                  {tAdmin(`nav.${item.key}`)}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 p-4">
          <div className="border border-hairline bg-surface p-3 text-[11px] leading-relaxed text-ink-muted">
            {tAdmin("demoBanner")}
          </div>
          <Link
            href="/"
            className="block font-mono text-[11px] text-ink-muted transition-colors hover:text-accent-text"
          >
            {tAdmin("backToSite")}
          </Link>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="flex h-16 items-center justify-between gap-4 border-b border-hairline bg-canvas px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle admin menu"
              className="inline-flex h-8 w-8 items-center justify-center border border-hairline lg:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <h1 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
              {getHeaderTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <form onSubmit={handleQuickSearch} className="hidden sm:block">
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder={tAdmin("quickSearchPlaceholder")}
                aria-label={tAdmin("quickSearchPlaceholder")}
                className="w-52 border border-hairline bg-surface px-3 py-1.5 text-xs text-ink placeholder:text-ink-subtle focus:border-accent-border focus:outline-none"
              />
            </form>
            <Suspense fallback={null}>
              <LanguageSwitcher />
            </Suspense>
            <ThemeToggle />
          </div>
        </header>

        {/* Mobile Admin Drawer */}
        {mobileNavOpen ? (
          <div className="border-b border-hairline bg-sidebar px-4 py-3 lg:hidden">
            <nav className="grid grid-cols-2 gap-2">
              {ADMIN_NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setMobileNavOpen(false)}
                    className={cn(
                      "border px-3 py-2 text-xs",
                      active
                        ? "border-accent-border bg-accent-soft text-accent-text"
                        : "border-hairline text-ink-muted"
                    )}
                  >
                    {tAdmin(`nav.${item.key}`)}
                  </Link>
                );
              })}
            </nav>
            <Link
              href="/"
              className="mt-3 inline-block font-mono text-[11px] text-ink-muted"
            >
              {tAdmin("backToSite")}
            </Link>
          </div>
        ) : null}

        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
