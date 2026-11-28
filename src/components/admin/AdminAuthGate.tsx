"use client";

import { useState, type FormEvent } from "react";
import { Lock, LogIn, ShieldAlert } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import {
  ALLOWED_ADMIN_EMAIL,
  signInAdminWithEmail,
  signInAdminWithGoogle,
} from "@/lib/firebase/admin-auth";

interface AdminAuthGateProps {
  status: "loading" | "guest";
  configured: boolean;
  errorMessage: string | null;
  onError: (message: string | null) => void;
}

export function AdminAuthGate({
  status,
  configured,
  errorMessage,
  onError,
}: AdminAuthGateProps) {
  const t = useTranslations("admin");
  const locale = (useLocale() === "en" ? "en" : "vi") as "vi" | "en";

  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState(ALLOWED_ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const handleGoogleSignIn = async () => {
    onError(null);
    setBusy(true);
    try {
      await signInAdminWithGoogle(locale);
    } catch (err) {
      onError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSignIn = async (event: FormEvent) => {
    event.preventDefault();
    onError(null);
    setBusy(true);
    try {
      await signInAdminWithEmail(email, password, locale);
      setPassword("");
    } catch (err) {
      onError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="mx-auto my-12 max-w-md border border-hairline bg-surface p-8 text-center">
        <p className="font-mono text-xs text-ink-muted">{t("checkingSession")}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto my-8 max-w-md border border-hairline bg-surface p-6 sm:p-8">
      <div className="inline-flex items-center gap-2 border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
        <Lock className="h-3 w-3" aria-hidden="true" />
        <span>{t("restrictedBadge")}</span>
      </div>

      <h2 className="mt-4 text-xl font-bold tracking-tight text-ink">
        {t("restrictedTitle")}
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {t("restrictedDesc", { email: ALLOWED_ADMIN_EMAIL })}
      </p>

      <div className="mt-5 border border-hairline bg-canvas px-3.5 py-2.5">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
          {t("allowedEmailLabel")}
        </p>
        <p className="mt-1 font-mono text-xs font-medium text-accent-text">
          {ALLOWED_ADMIN_EMAIL}
        </p>
      </div>

      {!configured ? (
        <div className="mt-4 border border-amber-border bg-amber-bg p-3 text-xs text-amber-text">
          Firebase Auth environment variables are missing.
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          <button
            type="button"
            disabled={busy}
            onClick={handleGoogleSignIn}
            className="flex w-full items-center justify-center gap-2 bg-accent px-4 py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover disabled:opacity-60"
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{busy ? t("signingIn") : t("signInGoogle")}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowEmailForm((prev) => !prev)}
            className="w-full py-1 text-center font-mono text-[11px] text-ink-muted transition-colors hover:text-ink"
          >
            {t("signInEmailBtn")}
          </button>

          {showEmailForm ? (
            <form
              onSubmit={handleEmailSignIn}
              className="space-y-2.5 border-t border-hairline pt-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("emailPlaceholder")}
                className="w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink focus:border-accent-border focus:outline-none"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("passwordPlaceholder")}
                className="w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink focus:border-accent-border focus:outline-none"
              />
              <button
                type="submit"
                disabled={busy}
                className="w-full border border-hairline bg-media py-2 text-xs font-semibold text-ink transition-colors hover:border-accent-border hover:text-accent-text disabled:opacity-60"
              >
                {busy ? t("signingIn") : t("signInEmailBtn")}
              </button>
            </form>
          ) : null}
        </div>
      )}

      {errorMessage ? (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 border border-amber-border bg-amber-bg p-3 text-xs leading-relaxed text-amber-text"
        >
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <div className="mt-6 border-t border-hairline pt-4">
        <Link
          href="/"
          className="font-mono text-[11px] text-ink-muted transition-colors hover:text-accent-text"
        >
          {t("backToSite")}
        </Link>
      </div>
    </div>
  );
}
