"use client";

import { useState } from "react";
import type { User } from "firebase/auth";
import { Database, LogOut, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { signOutAdmin } from "@/lib/firebase/admin-auth";

interface FirebaseAuthWidgetProps {
  user: User;
  onSignedOut?: () => void;
}

export function FirebaseAuthWidget({
  user,
  onSignedOut,
}: FirebaseAuthWidgetProps) {
  const t = useTranslations("admin");
  const [error, setError] = useState<string | null>(null);

  const handleSignOut = async () => {
    setError(null);
    try {
      await signOutAdmin();
      onSignedOut?.();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="space-y-3 border border-hairline bg-surface p-3 text-[11px]">
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-accent-text">
        <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{t("firebaseStatus")}</span>
      </div>
      <p className="leading-relaxed text-ink-muted">{t("demoBanner")}</p>

      <div className="space-y-2 border-t border-hairline pt-2.5">
        <div className="flex items-center gap-1.5 text-ink">
          <ShieldCheck
            className="h-3.5 w-3.5 shrink-0 text-accent-text"
            aria-hidden="true"
          />
          <span className="truncate font-mono text-[10px]">
            {user.email ?? user.uid}
          </span>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center justify-center gap-1.5 border border-hairline bg-canvas px-2.5 py-1.5 text-[11px] text-ink-muted transition-colors hover:border-strong hover:text-ink"
        >
          <LogOut className="h-3 w-3" aria-hidden="true" />
          <span>{t("signOut")}</span>
        </button>
      </div>

      {error ? (
        <p className="border border-amber-border bg-amber-bg p-2 text-[10px] text-amber-text">
          {error}
        </p>
      ) : null}
    </div>
  );
}
