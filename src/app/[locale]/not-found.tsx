import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Link } from "@/lib/i18n/navigation";

export default async function LocalizedNotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Header />
      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
          {t("code")}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-3 max-w-md text-sm text-ink-muted">
          {t("description")}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            {t("backHome")}
          </Link>
          <Link
            href="/software"
            className="border border-hairline bg-surface px-5 py-2.5 text-xs text-ink transition-colors hover:border-strong"
          >
            {t("browseSoftware")}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
