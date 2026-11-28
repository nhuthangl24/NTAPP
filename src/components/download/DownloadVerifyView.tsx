import { AlertTriangle, CheckCircle2, Download, ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/lib/i18n/navigation";
import {
  formatShortDate,
  getResourceHref,
  isDownloadSourceActive,
} from "@/lib/utils";
import type { Locale, ResourceItem } from "@/types/catalog";

interface DownloadVerifyViewProps {
  item: ResourceItem;
  locale: Locale;
}

export async function DownloadVerifyView({
  item,
  locale,
}: DownloadVerifyViewProps) {
  const t = await getTranslations("detail");
  const activeSources = item.downloadLinks.filter(isDownloadSourceActive);

  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: t("home"), href: "/" },
          { label: t(item.section), href: `/${item.section}` },
          { label: item.title, href: getResourceHref(item.section, item.slug) },
          { label: t("downloadPageTitle") },
        ]}
      />

      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
        {t("downloadPageTitle")}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {item.title} · v{item.version}
      </h1>
      <p className="mt-2 text-sm text-ink-muted">{t("downloadSafetyNote")}</p>

      {/* Package Metadata Summary */}
      <div className="mt-8 grid grid-cols-2 gap-4 border border-hairline bg-surface p-5 sm:grid-cols-4">
        <div>
          <p className="font-mono text-[10px] uppercase text-ink-muted">
            {t("version")}
          </p>
          <p className="mt-1 font-mono text-sm text-ink">{item.version}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase text-ink-muted">
            {t("fileSize")}
          </p>
          <p className="mt-1 font-mono text-sm text-ink">{item.fileSize}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase text-ink-muted">
            {t("platform")}
          </p>
          <p className="mt-1 text-sm text-ink">
            {item.platformLabel[locale]}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase text-ink-muted">
            {t("updated")}
          </p>
          <p className="mt-1 font-mono text-sm text-ink">
            {formatShortDate(item.lastUpdated, locale)}
          </p>
        </div>
      </div>

      {/* Sources List */}
      <div className="mt-8 space-y-3">
        {item.downloadLinks.map((source) => {
          const active = isDownloadSourceActive(source);
          return (
            <div
              key={source.id}
              className="flex flex-col justify-between gap-4 border border-hairline bg-surface p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-semibold text-ink">
                    {source.label[locale]}
                  </span>
                  {active ? (
                    <Badge variant="lime">{t("verifiedDownloadReady")}</Badge>
                  ) : (
                    <Badge variant="amber">{t("placeholderTag")}</Badge>
                  )}
                </div>
                {source.fileName ? (
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    {source.fileName}
                  </p>
                ) : null}
              </div>

              {active && source.url ? (
                <a
                  href={source.url}
                  download={source.fileName ?? true}
                  target={source.url.startsWith("http") ? "_blank" : undefined}
                  rel={
                    source.url.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex shrink-0 items-center justify-center gap-2 bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  {source.url.startsWith("http") ? (
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{t("downloadFree")}</span>
                </a>
              ) : (
                <span className="font-mono text-xs text-ink-muted">
                  {t("downloadUnavailable")}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {activeSources.length === 0 ? (
        <div className="mt-6 flex items-start gap-3 border border-amber-border bg-amber-bg p-4 text-xs text-amber-text">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">{t("noActiveMirrorTitle")}</p>
            <p className="mt-1 opacity-90">{t("noActiveMirrorBody")}</p>
          </div>
        </div>
      ) : (
        <div className="mt-6 flex items-center gap-2 border border-accent-border bg-accent-soft p-4 text-xs text-accent-text">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t("verifiedDownloadReady")}</span>
        </div>
      )}

      <div className="mt-8">
        <Link
          href={getResourceHref(item.section, item.slug)}
          className="font-mono text-xs text-ink-muted transition-colors hover:text-ink"
        >
          {t("downloadBackToDetail")}
        </Link>
      </div>
    </div>
  );
}
