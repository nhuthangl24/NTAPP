import { AlertCircle, CheckCircle2, Download, ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import {
  formatShortDate,
  getPrimaryDownloadSource,
  isDownloadSourceActive,
} from "@/lib/utils";
import type { Locale, ResourceItem } from "@/types/catalog";

interface DownloadSidebarProps {
  item: ResourceItem;
  locale: Locale;
}

export function DownloadSidebar({ item, locale }: DownloadSidebarProps) {
  const t = useTranslations("detail");
  const primary = getPrimaryDownloadSource(item);
  const hasActivePrimary = primary ? isDownloadSourceActive(primary) : false;
  const mirrors = item.downloadLinks.filter((link) => !link.isPrimary);

  return (
    <aside className="border border-hairline bg-surface p-5">
      {/* Primary Download CTA — Strictly validated */}
      {hasActivePrimary && primary?.url ? (
        <div className="space-y-2">
          <a
            href={primary.url}
            download={!primary.url.startsWith("http") ? (primary.fileName ?? true) : undefined}
            target={primary.url.startsWith("http") ? "_blank" : undefined}
            rel={
              primary.url.startsWith("http") ? "noopener noreferrer" : undefined
            }
            className="flex w-full items-center justify-center gap-2 bg-accent px-4 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t("downloadFree")}</span>
          </a>
          <p className="flex items-center justify-center gap-1.5 text-center font-mono text-[11px] text-accent-text">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{primary.fileName ?? t("verifiedDownloadReady")}</span>
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <button
            type="button"
            disabled
            aria-disabled="true"
            title={t("placeholderNotice")}
            className="flex w-full cursor-not-allowed items-center justify-center gap-2 bg-accent/75 px-4 py-3 text-sm font-semibold text-accent-ink opacity-80"
          >
            <span>{t("downloadFree")}</span>
          </button>
          <p className="flex items-center justify-center gap-1.5 text-center font-mono text-[11px] text-ink-muted">
            <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{t("placeholderNotice")}</span>
          </p>
        </div>
      )}

      {/* Metadata Key/Value Table */}
      <dl className="mt-5 divide-y divide-hairline border-t border-hairline text-xs">
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-ink-muted">{t("version")}</dt>
          <dd className="font-mono font-medium text-ink">{item.version}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-ink-muted">{t("fileSize")}</dt>
          <dd className="font-mono font-medium text-ink">{item.fileSize}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-ink-muted">{t("updated")}</dt>
          <dd className="font-mono font-medium text-ink">
            {formatShortDate(item.lastUpdated, locale)}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-ink-muted">{t("platform")}</dt>
          <dd className="font-medium text-ink">
            {item.platformLabel[locale]}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-ink-muted">{t("source")}</dt>
          <dd className="text-right font-mono text-ink">
            {primary ? `[${primary.label[locale]}]` : t("placeholderTag")}
          </dd>
        </div>
      </dl>

      {/* Mirrors / Download verification page */}
      <div className="mt-4 border-t border-hairline pt-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
          {t("mirrors")}
        </p>
        {mirrors.length > 0 ? (
          <div className="mt-2 flex flex-col gap-1.5 font-mono text-xs">
            {mirrors.map((mirror) => {
              const active = isDownloadSourceActive(mirror);
              return (
                <div key={mirror.id}>
                  {active && mirror.url ? (
                    <a
                      href={mirror.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-accent-text hover:underline"
                    >
                      <span>[{mirror.label[locale]}]</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-ink-muted">
                      [{mirror.label[locale]}]
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="mt-2 font-mono text-xs text-ink-muted">
            [{t("placeholderTag")}]
          </p>
        )}

        <Link
          href={`/download/${item.slug}`}
          className="mt-4 block border border-hairline bg-sidebar px-3 py-2 text-center font-mono text-[11px] text-ink-muted transition-colors hover:border-strong hover:text-ink"
        >
          {t("verifyMirrorPage")} →
        </Link>
      </div>
    </aside>
  );
}
