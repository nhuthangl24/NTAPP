import { ExternalLink, Heart, MessageSquare, Star } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { VietQrDonatePanel } from "@/components/download/VietQrDonatePanel";
import { SITE_CONFIG } from "@/config/site";

interface SupportAuthorCardProps {
  authorName?: string;
  repositoryUrl?: string;
  variant?: "compact" | "banner";
}

export async function SupportAuthorCard({
  authorName = SITE_CONFIG.authorName,
  repositoryUrl = SITE_CONFIG.githubProfileUrl,
  variant = "compact",
}: SupportAuthorCardProps) {
  const t = await getTranslations("support");
  const issuesUrl = repositoryUrl.includes("github.com")
    ? `${repositoryUrl.replace(/\/$/, "")}/issues`
    : null;

  if (variant === "banner") {
    return (
      <section className="border border-hairline bg-surface p-6 sm:p-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
              {t("eyebrow")}
            </p>
            <h2 className="mt-2.5 flex items-center gap-2 text-2xl font-bold tracking-tight text-ink">
              <Heart className="h-5 w-5 text-accent-text" aria-hidden="true" />
              <span>{t("title")}</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
              {t("description")}
            </p>
            <p className="mt-3 font-mono text-xs text-ink-muted">
              {t("authorLabel")}: <span className="text-ink">{authorName}</span>
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                <Star className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t("starGithub")}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>

              {issuesUrl ? (
                <a
                  href={issuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-hairline bg-canvas px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-strong"
                >
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t("reportIssue")}</span>
                </a>
              ) : null}
            </div>
          </div>

          <VietQrDonatePanel />
        </div>
      </section>
    );
  }

  return (
    <section className="border border-hairline bg-surface p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
        {t("eyebrow")}
      </p>
      <h2 className="mt-2 flex items-center gap-2 text-base font-bold text-ink">
        <Heart className="h-4 w-4 text-accent-text" aria-hidden="true" />
        <span>{t("title")}</span>
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {t("description")}
      </p>

      <div className="mt-4">
        <VietQrDonatePanel compact />
      </div>

      <div className="mt-4 space-y-2">
        <a
          href={repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 bg-accent px-4 py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
        >
          <Star className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t("starGithub")}</span>
        </a>

        {issuesUrl ? (
          <a
            href={issuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 border border-hairline bg-sidebar px-4 py-2 text-xs text-ink transition-colors hover:border-strong"
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("reportIssue")}</span>
          </a>
        ) : null}
      </div>
    </section>
  );
}
