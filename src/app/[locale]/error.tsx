"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("error");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[1200px] flex-col items-center justify-center px-4 py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
        ERROR
      </p>
      <h1 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
        {t("title")}
      </h1>
      <p className="mt-2 max-w-md text-sm text-ink-muted">
        {t("description")}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink"
      >
        {t("retry")}
      </button>
    </div>
  );
}
