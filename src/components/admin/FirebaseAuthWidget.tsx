"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { Database, LogIn, LogOut, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { getFirebaseClientAuth, isFirebaseConfigured } from "@/lib/firebase/config";

export function FirebaseAuthWidget() {
  const t = useTranslations("admin");
  const [user, setUser] = useState<User | null>(null);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const configured = isFirebaseConfigured();

  useEffect(() => {
    if (!configured) return undefined;
    try {
      const auth = getFirebaseClientAuth();
      return onAuthStateChanged(auth, (nextUser) => {
        setUser(nextUser);
      });
    } catch {
      return undefined;
    }
  }, [configured]);

  const handleGoogleSignIn = async () => {
    setError(null);
    setBusy(true);
    try {
      const auth = getFirebaseClientAuth();
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSignIn = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const auth = getFirebaseClientAuth();
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setShowEmailForm(false);
      setPassword("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setError(null);
    try {
      const auth = getFirebaseClientAuth();
      await signOut(auth);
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

      {user ? (
        <div className="space-y-2 border-t border-hairline pt-2.5">
          <div className="flex items-center gap-1.5 text-ink">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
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
      ) : (
        <div className="space-y-2 border-t border-hairline pt-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={handleGoogleSignIn}
            className="flex w-full items-center justify-center gap-1.5 border border-hairline bg-canvas px-2.5 py-1.5 text-[11px] text-ink transition-colors hover:border-accent-border hover:text-accent-text"
          >
            <LogIn className="h-3 w-3" aria-hidden="true" />
            <span>{t("signInGoogle")}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowEmailForm((prev) => !prev)}
            className="w-full text-center font-mono text-[10px] text-ink-muted hover:text-ink"
          >
            {t("signInEmailBtn")}
          </button>

          {showEmailForm ? (
            <form onSubmit={handleEmailSignIn} className="space-y-2 pt-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("emailPlaceholder")}
                className="w-full border border-hairline bg-canvas px-2 py-1 text-[11px] text-ink focus:border-accent-border focus:outline-none"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("passwordPlaceholder")}
                className="w-full border border-hairline bg-canvas px-2 py-1 text-[11px] text-ink focus:border-accent-border focus:outline-none"
              />
              <button
                type="submit"
                disabled={busy}
                className="w-full bg-accent py-1.5 text-[11px] font-semibold text-accent-ink"
              >
                {t("signInEmailBtn")}
              </button>
            </form>
          ) : null}
        </div>
      )}

      {error ? (
        <p className="border border-amber-border bg-amber-bg p-2 text-[10px] text-amber-text">
          {error}
        </p>
      ) : null}
    </div>
  );
}
