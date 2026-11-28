"use client";

import { useState } from "react";
import { AlertCircle, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { hasAnyActiveDownload, cn } from "@/lib/utils";
import { adminResourceDraftSchema } from "@/lib/validation/schemas";
import type { Locale, ResourceItem } from "@/types/catalog";

interface AdminEditClientProps {
  resource: ResourceItem;
  locale: Locale;
}

export function AdminEditClient({ resource, locale }: AdminEditClientProps) {
  const t = useTranslations("admin.edit");
  const tResources = useTranslations("admin.resources");

  const [activeLang, setActiveLang] = useState<"vi" | "en">("vi");
  const [titleVi, setTitleVi] = useState(resource.translations.vi.title);
  const [descVi, setDescVi] = useState(resource.translations.vi.description);
  const [titleEn, setTitleEn] = useState(resource.translations.en.title);
  const [descEn, setDescEn] = useState(resource.translations.en.description);
  const [slug, setSlug] = useState(resource.slug);
  const [categoryText, setCategoryText] = useState(
    `${resource.section} › ${resource.category}`
  );
  const [platformText, setPlatformText] = useState(
    resource.platformLabel[locale]
  );
  const [version, setVersion] = useState(resource.version);
  const [status, setStatus] = useState<"published" | "draft">(resource.status);
  const [validationMessage, setValidationMessage] = useState<string | null>(
    null
  );
  const [validationSuccess, setValidationSuccess] = useState(false);

  const missingEnCount =
    (titleEn.trim() ? 0 : 1) +
    (descEn.trim() ? 0 : 1) +
    (resource.translations.en.complete ? 0 : 1);

  const hasLiveDownload = hasAnyActiveDownload(resource);
  const hasScreenshots = resource.screenshots.length > 0;

  const handleSavePreview = (nextStatus: "published" | "draft") => {
    const parsed = adminResourceDraftSchema.safeParse({
      titleVi,
      descriptionVi: descVi,
      titleEn,
      descriptionEn: descEn,
      slug,
      category: categoryText,
      platformText,
      version,
      status: nextStatus,
    });

    if (!parsed.success) {
      setValidationSuccess(false);
      setValidationMessage(
        parsed.error.issues[0]?.message ?? "Invalid form input"
      );
      return;
    }

    setStatus(nextStatus);
    setValidationSuccess(true);
    setValidationMessage(t("sessionPreviewNotice"));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          {t("headingPrefix")} {titleVi || resource.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_280px]">
        {/* Left Main Form Column */}
        <div className="space-y-6">
          <div className="border border-hairline bg-surface p-5">
            {/* Language Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveLang("vi")}
                className={cn(
                  "px-3.5 py-1.5 text-xs transition-colors",
                  activeLang === "vi"
                    ? "bg-accent font-semibold text-accent-ink"
                    : "border border-hairline bg-canvas text-ink-muted"
                )}
              >
                {t("tabVi")}
              </button>
              <button
                type="button"
                onClick={() => setActiveLang("en")}
                className={cn(
                  "px-3.5 py-1.5 text-xs transition-colors",
                  activeLang === "en"
                    ? "bg-accent font-semibold text-accent-ink"
                    : "border border-hairline bg-canvas text-ink-muted"
                )}
              >
                {t("tabEn")}
              </button>
              {missingEnCount > 0 ? (
                <Badge variant="amber">
                  {t("missingFieldsBadge", { count: missingEnCount })}
                </Badge>
              ) : (
                <Badge variant="lime">{t("allFieldsCompleteBadge")}</Badge>
              )}
            </div>

            {/* Active Language Fields */}
            <div className="mt-5 space-y-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  {activeLang === "vi" ? t("titleViLabel") : t("titleEnLabel")}
                </label>
                <input
                  type="text"
                  value={activeLang === "vi" ? titleVi : titleEn}
                  onChange={(e) =>
                    activeLang === "vi"
                      ? setTitleVi(e.target.value)
                      : setTitleEn(e.target.value)
                  }
                  className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-accent-border focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  {activeLang === "vi" ? t("descViLabel") : t("descEnLabel")}
                </label>
                <textarea
                  rows={3}
                  value={activeLang === "vi" ? descVi : descEn}
                  onChange={(e) =>
                    activeLang === "vi"
                      ? setDescVi(e.target.value)
                      : setDescEn(e.target.value)
                  }
                  className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-accent-border focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  {t("slugLabel")}
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink focus:border-accent-border focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {t("categoryLabel")}
                  </label>
                  <input
                    type="text"
                    value={categoryText}
                    onChange={(e) => setCategoryText(e.target.value)}
                    className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink focus:border-accent-border focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {t("platformLabel")}
                  </label>
                  <input
                    type="text"
                    value={platformText}
                    onChange={(e) => setPlatformText(e.target.value)}
                    className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink focus:border-accent-border focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {t("versionLabel")}
                  </label>
                  <input
                    type="text"
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink focus:border-accent-border focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Download Sources */}
          <div className="border border-hairline bg-surface p-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-base font-bold text-ink">
                {t("sourcesHeading")}
              </h3>
              <span className="border border-hairline bg-media px-3 py-1.5 text-xs text-ink">
                {t("addSource")}
              </span>
            </div>

            <div className="mt-4 divide-y divide-hairline border-t border-b border-hairline">
              {resource.downloadLinks.map((source) => (
                <div
                  key={source.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-3 text-xs"
                >
                  <span className="font-medium text-ink">
                    {source.label[locale]}
                  </span>
                  <span className="font-mono text-ink-muted">
                    {source.url ? source.url : t("sourceEmpty")}
                  </span>
                  {source.manualVerificationStatus === "verified" ? (
                    <Badge variant="lime">{t("sourceVerifiedTag")}</Badge>
                  ) : source.manualVerificationStatus === "placeholder" ? (
                    <Badge variant="amber">{t("sourcePlaceholderTag")}</Badge>
                  ) : (
                    <Badge>{t("sourceEmptyTag")}</Badge>
                  )}
                </div>
              ))}
            </div>

            <p className="mt-3 text-[11px] text-ink-muted">
              {t("manualCheckNote")}
            </p>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Publish Box */}
          <div className="border border-hairline bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {t("publishBoxHeading")}
            </p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-ink-muted">{t("statusLabel")}</span>
              <Badge variant={status === "published" ? "lime" : "default"}>
                {status === "published"
                  ? tResources("statusPublished")
                  : tResources("statusDraft")}
              </Badge>
            </div>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() => handleSavePreview("published")}
                className="w-full bg-accent py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                {t("publishBtn")}
              </button>
              <button
                type="button"
                onClick={() => handleSavePreview("draft")}
                className="w-full border border-hairline bg-canvas py-2.5 text-xs text-ink transition-colors hover:border-strong"
              >
                {t("saveDraftBtn")}
              </button>
            </div>

            {validationMessage ? (
              <p
                className={cn(
                  "mt-3 border p-2.5 text-[11px] leading-relaxed",
                  validationSuccess
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-amber-border bg-amber-bg text-amber-text"
                )}
              >
                {validationMessage}
              </p>
            ) : null}
          </div>

          {/* Checklist Box */}
          <div className="border border-hairline bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {t("checklistHeading")}
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li className="flex items-center gap-2 text-accent-text">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t("titleViLabel")}</span>
              </li>
              <li className="flex items-center gap-2 text-accent-text">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t("descViLabel")}</span>
              </li>
              <li
                className={cn(
                  "flex items-center gap-2",
                  missingEnCount === 0 ? "text-accent-text" : "text-amber-text"
                )}
              >
                {missingEnCount === 0 ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{t("descEnLabel")}</span>
              </li>
              <li
                className={cn(
                  "flex items-center gap-2",
                  hasLiveDownload ? "text-accent-text" : "text-amber-text"
                )}
              >
                {hasLiveDownload ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{t("sourcesHeading")}</span>
              </li>
              <li
                className={cn(
                  "flex items-center gap-2",
                  hasScreenshots ? "text-accent-text" : "text-amber-text"
                )}
              >
                {hasScreenshots ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{t("thumbnailHeading")}</span>
              </li>
            </ul>
          </div>

          {/* Thumbnail Preview Box */}
          <div className="border border-hairline bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {t("thumbnailHeading")}
            </p>
            <div className="mt-3 border border-dashed border-strong p-2">
              <MediaFrame
                src={resource.thumbnail.src}
                alt={resource.thumbnail.alt[locale]}
                aspectClassName="aspect-[16/10]"
                sizes="240px"
              />
              <p className="mt-2 text-center font-mono text-[10px] text-ink-muted">
                {t("dropzoneText")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
