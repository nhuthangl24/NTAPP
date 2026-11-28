"use client";

import {
  Suspense,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { AdminAuthGate } from "@/components/admin/AdminAuthGate";
import { FirebaseAuthWidget } from "@/components/admin/FirebaseAuthWidget";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";
import { ThemeToggle } from "@/components/navigation/ThemeToggle";
import { ADMIN_NAV_ITEMS, SITE_CONFIG } from "@/config/site";
import {
  ALLOWED_ADMIN_EMAIL,
  formatAdminUnauthorizedMessage,
  isAuthorizedAdminUser,
  signOutAdmin,
} from "@/lib/firebase/admin-auth";
import { getFirebaseClientAuth, isFirebaseConfigured } from "@/lib/firebase/config";
import { Link, usePathname, useRouter } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  children: ReactNode;
}

type AuthGateState =
  | { status: "loading"; user: null }
  | { status: "guest"; user: null }
  | { status: "authorized"; user: User };

export function AdminShell({ children }: AdminShellProps) {
  const tAdmin = useTranslations("admin");
  const locale = (useLocale() === "en" ? "en" : "vi") as "vi" | "en";
  const pathname = usePathname();
  const router = useRouter();
  const configured = isFirebaseConfigured();

  const [quickQuery, setQuickQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authState, setAuthState] = useState<AuthGateState>(() =>
    configured ? { status: "loading", user: null } : { status: "guest", user: null }
  );

  useEffect(() => {
    if (!configured) {
      return undefined;
    }

    let active = true;
    try {
      const auth = getFirebaseClientAuth();
      const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
        if (!active) return;
        if (!nextUser) {
          setAuthState({ status: "guest", user: null });
          return;
        }

        if (isAuthorizedAdminUser(nextUser)) {
          setAuthError(null);
          setAuthState({ status: "authorized", user: nextUser });
          return;
        }

        const matchesEmail =
          nextUser.email?.trim().toLowerCase() === ALLOWED_ADMIN_EMAIL;
        setAuthError(
          formatAdminUnauthorizedMessage(
            locale,
            nextUser.email,
            matchesEmail && !nextUser.emailVerified
          )
        );
        setAuthState({ status: "guest", user: null });
        void signOutAdmin();
      });
      return () => {
        active = false;
        unsubscribe();
      };
    } catch (err) {
      queueMicrotask(() => {
        if (!active) return;
        setAuthError((err as Error).message);
        setAuthState({ status: "guest", user: null });
      });
      return () => {
        active = false;
      };
    }
  }, [configured, locale]);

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
    if (authState.status !== "authorized") {
      return tAdmin("restrictedTitle");
    }
    if (pathname.startsWith("/admin/resources/")) {
      return tAdmin("nav.resources");
    }
    const matched = ADMIN_NAV_ITEMS.find((item) => isActive(item.href));
    return matched ? tAdmin(`nav.${matched.key}`) : tAdmin("overview.title");
  };

  if (authState.status !== "authorized") {
    return (
      <div className="flex min-h-screen flex-col bg-canvas text-ink">
        <header className="flex h-16 items-center justify-between gap-4 border-b border-hairline bg-canvas px-4 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="font-mono text-sm font-bold tracking-[0.06em]"
            >
              {SITE_CONFIG.brandFooter}{" "}
              <span className="font-normal text-ink-muted">
                {tAdmin("brandSuffix")}
              </span>
            </Link>
            <span className="hidden text-xs text-ink-muted sm:inline">
              · {getHeaderTitle()}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Suspense fallback={null}>
              <LanguageSwitcher />
            </Suspense>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center p-4 sm:p-8">
          <AdminAuthGate
            status={authState.status}
            configured={configured}
            errorMessage={authError}
            onError={setAuthError}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      {/* Desktop Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-hairline bg-sidebar lg:flex">
        <div>
          <div className="flex h-16 items-center border-b border-hairline px-6">
            <Link
              href="/admin"
              className="font-mono text-sm font-bold tracking-[0.06em]"
            >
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
          <FirebaseAuthWidget
            user={authState.user}
            onSignedOut={() => setAuthError(null)}
          />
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
          <div className="space-y-4 border-b border-hairline bg-sidebar px-4 py-3 lg:hidden">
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
            <FirebaseAuthWidget
              user={authState.user}
              onSignedOut={() => setAuthError(null)}
            />
            <Link
              href="/"
              className="inline-block font-mono text-[11px] text-ink-muted"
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
