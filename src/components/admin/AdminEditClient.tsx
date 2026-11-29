"use client";

import { useState } from "react";
import { AlertCircle, Check, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import { MediaFrame } from "@/components/ui/MediaFrame";
import {
  recordAdminActivity,
  saveResourceToFirestore,
} from "@/lib/firebase/firestore-ops";
import { Link, useRouter } from "@/lib/i18n/navigation";
import { cn, hasAnyActiveDownload, isValidConfiguredDownloadUrl } from "@/lib/utils";
import { adminResourceDraftSchema } from "@/lib/validation/schemas";
import type {
  DownloadSource,
  Locale,
  PlatformKey,
  ResourceCategoryKey,
  ResourceItem,
  ResourceSection,
} from "@/types/catalog";

interface AdminEditClientProps {
  resource?: ResourceItem;
  locale: Locale;
  mode?: "create" | "edit";
}

const ALL_PLATFORMS: PlatformKey[] = [
  "stock-os",
  "custom-os",
  "windows",
  "macos",
  "android",
  "ios",
  "linux",
  "web",
  "cross-platform",
];

const ALL_CATEGORIES: ResourceCategoryKey[] = [
  "utilities",
  "productivity",
  "media",
  "developer",
  "security",
  "ai",
  "file-tools",
  "web",
  "system",
  "indie",
  "retro",
  "emulator",
  "puzzle",
];

export function AdminEditClient({
  resource,
  locale,
  mode = "edit",
}: AdminEditClientProps) {
  const t = useTranslations("admin.edit");
  const tResources = useTranslations("admin.resources");
  const tPlatforms = useTranslations("platforms");
  const tCategories = useTranslations("categories");
  const router = useRouter();

  const [activeLang, setActiveLang] = useState<"vi" | "en">("vi");
  const [titleVi, setTitleVi] = useState(resource?.title ?? "");
  const [descVi, setDescVi] = useState(resource?.description.vi ?? "");
  const [contentVi, setContentVi] = useState(resource?.content.vi ?? "");
  const [titleEn, setTitleEn] = useState(resource?.translations.en.title ?? "");
  const [descEn, setDescEn] = useState(resource?.description.en ?? "");
  const [contentEn, setContentEn] = useState(resource?.content.en ?? "");
  const [slug, setSlug] = useState(resource?.slug ?? "");
  const [section, setSection] = useState<ResourceSection>(
    resource?.section ?? "software"
  );
  const [category, setCategory] = useState<ResourceCategoryKey>(
    resource?.category ?? "utilities"
  );
  const [platforms, setPlatforms] = useState<PlatformKey[]>(
    resource?.platform ?? ["stock-os"]
  );
  const [platformDisplay, setPlatformDisplay] = useState(
    resource?.platformLabel[locale] ?? "TrimUI Brick Pro (Stock OS)"
  );
  const [version, setVersion] = useState(resource?.version ?? "1.0.0");
  const [fileSize, setFileSize] = useState(resource?.fileSize ?? "1.0 MB");
  const [developer, setDeveloper] = useState(
    resource?.developer ?? "nhuthangl24"
  );
  const [tagsText, setTagsText] = useState((resource?.tags ?? []).join(", "));
  const [thumbnailSrc, setThumbnailSrc] = useState(
    resource?.thumbnail.src ?? "/images/nt-theme/01-kho-theme.png"
  );
  const [featured, setFeatured] = useState(resource?.featured ?? false);
  const [status, setStatus] = useState<"published" | "draft">(
    resource?.status ?? "published"
  );
  const [downloadLinks, setDownloadLinks] = useState<DownloadSource[]>(
    resource?.downloadLinks ?? [
      {
        id: "primary-source",
        label: { vi: "GitHub Release", en: "GitHub Release" },
        url: null,
        isPlaceholder: true,
        isPrimary: true,
        manualVerificationStatus: "placeholder",
      },
    ]
  );

  const [saving, setSaving] = useState(false);
  const [validationMessage, setValidationMessage] = useState<string | null>(
    null
  );
  const [validationSuccess, setValidationSuccess] = useState(false);
  const [savedPath, setSavedPath] = useState<string | null>(
    resource ? `/${resource.section}/${resource.slug}` : null
  );

  const missingEnCount =
    (titleEn.trim() ? 0 : 1) + (descEn.trim() ? 0 : 1);

  const togglePlatform = (p: PlatformKey) => {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p]
    );
  };

  const addSourceRow = () => {
    setDownloadLinks((prev) => [
      ...prev,
      {
        id: `src-${Date.now()}`,
        label: { vi: "Mirror", en: "Mirror" },
        url: null,
        isPlaceholder: true,
        isPrimary: prev.length === 0,
        manualVerificationStatus: "unconfigured",
      },
    ]);
  };

  const updateSource = (
    idx: number,
    patch: { label?: string; url?: string }
  ) => {
    setDownloadLinks((prev) =>
      prev.map((src, i) => {
        if (i !== idx) return src;
        const nextUrl =
          patch.url !== undefined ? patch.url.trim() || null : src.url;
        const valid = isValidConfiguredDownloadUrl(nextUrl);
        return {
          ...src,
          label:
            patch.label !== undefined
              ? { vi: patch.label, en: patch.label }
              : src.label,
          url: nextUrl,
          isPlaceholder: !valid,
          manualVerificationStatus: valid
            ? "verified"
            : nextUrl
              ? "placeholder"
              : "unconfigured",
        };
      })
    );
  };

  const removeSource = (idx: number) => {
    setDownloadLinks((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = async (nextStatus: "published" | "draft") => {
    const cleanSlug =
      slug.trim() ||
      titleVi
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const parsed = adminResourceDraftSchema.safeParse({
      titleVi,
      descriptionVi: descVi,
      titleEn: titleEn || titleVi,
      descriptionEn: descEn || descVi,
      slug: cleanSlug,
      category,
      platformText: platformDisplay || "Stock OS",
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

    const today = new Date().toISOString().slice(0, 10);
    const parsedTags = tagsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: ResourceItem = {
      id: resource?.id ?? `res-${cleanSlug}`,
      slug: cleanSlug,
      section,
      title: titleVi.trim(),
      description: {
        vi: descVi.trim(),
        en: (descEn || descVi).trim(),
      },
      content: {
        vi: (contentVi || descVi).trim(),
        en: (contentEn || descEn || contentVi || descVi).trim(),
      },
      category,
      tags: parsedTags,
      thumbnail: {
        id: `${cleanSlug}-thumb`,
        src: thumbnailSrc.trim() || "/images/nt-theme/01-kho-theme.png",
        alt: { vi: titleVi.trim(), en: (titleEn || titleVi).trim() },
        accentVariant: resource?.thumbnail.accentVariant ?? "square",
        accentSize: resource?.thumbnail.accentSize ?? "lg",
      },
      screenshots:
        resource?.screenshots && resource.screenshots.length > 0
          ? resource.screenshots
          : [
              {
                id: `${cleanSlug}-shot-1`,
                src: thumbnailSrc.trim() || "/images/nt-theme/01-kho-theme.png",
                alt: { vi: titleVi.trim(), en: (titleEn || titleVi).trim() },
                accentVariant: "square",
                accentSize: "lg",
              },
            ],
      platform: platforms.length > 0 ? platforms : ["stock-os"],
      platformLabel: {
        vi: platformDisplay.trim() || "Stock OS",
        en: platformDisplay.trim() || "Stock OS",
      },
      version: version.trim(),
      fileSize: fileSize.trim() || "—",
      developer: developer.trim() || "nhuthangl24",
      releaseDate: resource?.releaseDate ?? today,
      lastUpdated: today,
      downloadLinks,
      installationInstructions: resource?.installationInstructions ?? [],
      installationNote: resource?.installationNote,
      features: resource?.features ?? [],
      systemRequirements: resource?.systemRequirements ?? {
        minimum: {
          os: {
            vi: platformDisplay.trim() || "Stock OS",
            en: platformDisplay.trim() || "Stock OS",
          },
          processor: "—",
          memory: "—",
          storage: fileSize.trim() || "—",
        },
      },
      faq: resource?.faq ?? [],
      featured,
      popular: resource?.popular ?? true,
      popularityScore: resource?.popularityScore ?? 90,
      editorialBadge: resource?.editorialBadge,
      status: nextStatus,
      relatedGuideSlugs: resource?.relatedGuideSlugs ?? [],
      relatedResourceSlugs: resource?.relatedResourceSlugs ?? [],
      translations: {
        vi: {
          title: titleVi.trim(),
          description: descVi.trim(),
          content: (contentVi || descVi).trim(),
          complete: Boolean(titleVi.trim() && descVi.trim()),
        },
        en: {
          title: (titleEn || titleVi).trim(),
          description: descEn.trim(),
          content: contentEn.trim(),
          complete: Boolean(titleEn.trim() && descEn.trim()),
        },
      },
    };

    setSaving(true);
    setValidationMessage(null);
    try {
      await saveResourceToFirestore(payload);
      await recordAdminActivity(
        `${mode === "create" ? "Tạo mới" : "Cập nhật"} ${payload.title} v${payload.version}`,
        `${mode === "create" ? "Created" : "Updated"} ${payload.title} v${payload.version}`
      );
      setStatus(nextStatus);
      setSlug(cleanSlug);
      setValidationSuccess(true);
      setValidationMessage(t("sessionPreviewNotice"));
      setSavedPath(`/${section}/${cleanSlug}`);
      router.refresh();
      if (mode === "create") {
        router.push(`/admin/resources/${cleanSlug}`);
      }
    } catch (err) {
      setValidationSuccess(false);
      setValidationMessage((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const previewResourceForCheck: ResourceItem = {
    ...(resource ?? ({} as ResourceItem)),
    downloadLinks,
  };
  const hasLiveDownload =
    downloadLinks.length > 0 && hasAnyActiveDownload(previewResourceForCheck);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          {mode === "create"
            ? t("createHeading")
            : `${t("headingPrefix")} ${titleVi || resource?.title}`}
        </h2>
        {savedPath && status === "published" ? (
          <Link
            href={savedPath}
            className="font-mono text-xs text-accent-text hover:underline"
          >
            {t("viewLiveLink")}
          </Link>
        ) : null}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_290px]">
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
                  rows={2}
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
                  {activeLang === "vi"
                    ? t("contentViLabel")
                    : t("contentEnLabel")}
                </label>
                <textarea
                  rows={4}
                  value={activeLang === "vi" ? contentVi : contentEn}
                  onChange={(e) =>
                    activeLang === "vi"
                      ? setContentVi(e.target.value)
                      : setContentEn(e.target.value)
                  }
                  className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-accent-border focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {t("slugLabel")}
                  </label>
                  <input
                    type="text"
                    value={slug}
                    disabled={mode === "edit"}
                    onChange={(e) => setSlug(e.target.value)}
                    className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink disabled:opacity-60 focus:border-accent-border focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {t("sectionLabel")}
                  </label>
                  <select
                    value={section}
                    onChange={(e) =>
                      setSection(e.target.value as ResourceSection)
                    }
                    className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink focus:border-accent-border focus:outline-none"
                  >
                    <option value="software">{tResources("software")}</option>
                    <option value="tools">{tResources("tools")}</option>
                    <option value="games">{tResources("games")}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {t("categoryLabel")}
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ResourceCategoryKey)
                    }
                    className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink focus:border-accent-border focus:outline-none"
                  >
                    {ALL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {tCategories(cat)}
                      </option>
                    ))}
                  </select>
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
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {t("fileSizeLabel")}
                  </label>
                  <input
                    type="text"
                    value={fileSize}
                    onChange={(e) => setFileSize(e.target.value)}
                    className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink focus:border-accent-border focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {t("platformDisplayLabel")}
                  </label>
                  <input
                    type="text"
                    value={platformDisplay}
                    onChange={(e) => setPlatformDisplay(e.target.value)}
                    className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink focus:border-accent-border focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {t("developerLabel")}
                  </label>
                  <input
                    type="text"
                    value={developer}
                    onChange={(e) => setDeveloper(e.target.value)}
                    className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink focus:border-accent-border focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  {t("platformLabel")}
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ALL_PLATFORMS.map((p) => {
                    const active = platforms.includes(p);
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => togglePlatform(p)}
                        className={cn(
                          "border px-2.5 py-1 text-xs transition-colors",
                          active
                            ? "border-accent-border bg-accent-soft text-accent-text"
                            : "border-hairline bg-canvas text-ink-muted"
                        )}
                      >
                        {tPlatforms(p)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  {t("tagsLabel")}
                </label>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  className="mt-1.5 w-full border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink focus:border-accent-border focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-xs text-ink">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-3.5 w-3.5 accent-accent-text"
                />
                <span>{t("featuredToggle")}</span>
              </label>
            </div>
          </div>

          {/* Download Sources */}
          <div className="border border-hairline bg-surface p-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-base font-bold text-ink">
                {t("sourcesHeading")}
              </h3>
              <button
                type="button"
                onClick={addSourceRow}
                className="inline-flex items-center gap-1 border border-hairline bg-media px-3 py-1.5 text-xs text-ink hover:border-accent-border"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t("addSource")}</span>
              </button>
            </div>

            <div className="mt-4 space-y-3 border-t border-b border-hairline py-4">
              {downloadLinks.map((source, idx) => (
                <div
                  key={source.id}
                  className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_1.6fr_auto_auto]"
                >
                  <input
                    type="text"
                    value={source.label[locale]}
                    placeholder={t("sourceLabelPlaceholder")}
                    onChange={(e) => updateSource(idx, { label: e.target.value })}
                    className="border border-hairline bg-canvas px-2.5 py-1.5 text-xs text-ink focus:border-accent-border focus:outline-none"
                  />
                  <input
                    type="url"
                    value={source.url ?? ""}
                    placeholder={t("sourceUrlPlaceholder")}
                    onChange={(e) => updateSource(idx, { url: e.target.value })}
                    className="border border-hairline bg-canvas px-2.5 py-1.5 font-mono text-xs text-ink focus:border-accent-border focus:outline-none"
                  />
                  {source.manualVerificationStatus === "verified" ? (
                    <Badge variant="lime">{t("sourceVerifiedTag")}</Badge>
                  ) : source.manualVerificationStatus === "placeholder" ? (
                    <Badge variant="amber">{t("sourcePlaceholderTag")}</Badge>
                  ) : (
                    <Badge>{t("sourceEmptyTag")}</Badge>
                  )}
                  <button
                    type="button"
                    aria-label={t("removeSource")}
                    onClick={() => removeSource(idx)}
                    className="inline-flex items-center justify-center border border-hairline bg-canvas p-1.5 text-ink-muted hover:text-amber-text"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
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
                disabled={saving}
                onClick={() => handleSave("published")}
                className="w-full bg-accent py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover disabled:opacity-60"
              >
                {saving ? t("savingBtn") : t("publishBtn")}
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave("draft")}
                className="w-full border border-hairline bg-canvas py-2.5 text-xs text-ink transition-colors hover:border-strong disabled:opacity-60"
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
              <li
                className={cn(
                  "flex items-center gap-2",
                  titleVi.trim() ? "text-accent-text" : "text-amber-text"
                )}
              >
                {titleVi.trim() ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{t("titleViLabel")}</span>
              </li>
              <li
                className={cn(
                  "flex items-center gap-2",
                  descVi.trim() ? "text-accent-text" : "text-amber-text"
                )}
              >
                {descVi.trim() ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                )}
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
            </ul>
          </div>

          {/* Thumbnail Preview Box */}
          <div className="border border-hairline bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {t("thumbnailHeading")}
            </p>
            <div className="mt-3 space-y-2 border border-dashed border-strong p-2">
              <MediaFrame
                src={thumbnailSrc || "/images/nt-theme/01-kho-theme.png"}
                alt={titleVi || "Thumbnail preview"}
                aspectClassName="aspect-[4/3]"
                sizes="240px"
              />
              <input
                type="text"
                value={thumbnailSrc}
                onChange={(e) => setThumbnailSrc(e.target.value)}
                aria-label={t("thumbnailUrlLabel")}
                className="w-full border border-hairline bg-canvas px-2 py-1.5 font-mono text-[10px] text-ink focus:border-accent-border focus:outline-none"
              />
              <p className="text-center font-mono text-[10px] text-ink-muted">
                {t("dropzoneText")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
