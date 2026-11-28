"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import {
  deleteResourceFromFirestore,
  recordAdminActivity,
  seedStarterResourceToFirestore,
  updateResourceStatusInFirestore,
} from "@/lib/firebase/firestore-ops";
import { Link, useRouter } from "@/lib/i18n/navigation";
import { cn, hasAnyActiveDownload } from "@/lib/utils";
import type { Locale, ResourceItem, ResourceSection } from "@/types/catalog";

interface AdminResourcesClientProps {
  resources: ResourceItem[];
  locale: Locale;
  initialQuery?: string;
}

type FilterTab = "all" | ResourceSection | "attention";

export function AdminResourcesClient({
  resources,
  locale,
  initialQuery = "",
}: AdminResourcesClientProps) {
  const t = useTranslations("admin.resources");
  const tCategories = useTranslations("categories");
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const attentionCount = useMemo(
    () =>
      resources.filter(
        (r) =>
          !hasAnyActiveDownload(r) ||
          !r.translations.en.complete ||
          r.status === "draft"
      ).length,
    [resources]
  );

  const filtered = useMemo(() => {
    const q = initialQuery.trim().toLowerCase();
    return resources.filter((item) => {
      if (q && !item.title.toLowerCase().includes(q) && !item.slug.includes(q)) {
        return false;
      }
      if (activeTab === "attention") {
        return (
          !hasAnyActiveDownload(item) ||
          !item.translations.en.complete ||
          item.status === "draft"
        );
      }
      if (activeTab !== "all") {
        return item.section === activeTab;
      }
      return true;
    });
  }, [resources, activeTab, initialQuery]);

  const toggleSelect = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const handleBulkStatus = async (status: "published" | "draft") => {
    if (selectedSlugs.length === 0) return;
    setBusy(true);
    setFeedback(null);
    try {
      await Promise.all(
        selectedSlugs.map((slug) => updateResourceStatusInFirestore(slug, status))
      );
      await recordAdminActivity(
        `Cập nhật trạng thái ${selectedSlugs.length} tài nguyên (${status})`,
        `Updated status for ${selectedSlugs.length} resource(s) (${status})`
      );
      setSelectedSlugs([]);
      router.refresh();
    } catch (err) {
      setFeedback((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedSlugs.length === 0) return;
    setBusy(true);
    setFeedback(null);
    try {
      await Promise.all(
        selectedSlugs.map((slug) => deleteResourceFromFirestore(slug))
      );
      await recordAdminActivity(
        `Xóa ${selectedSlugs.length} tài nguyên khỏi Firestore`,
        `Deleted ${selectedSlugs.length} resource(s) from Firestore`
      );
      setSelectedSlugs([]);
      router.refresh();
    } catch (err) {
      setFeedback((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const handleSeedStarter = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      await seedStarterResourceToFirestore();
      router.refresh();
    } catch (err) {
      setFeedback((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={cn(
              "px-3.5 py-2 text-xs transition-colors",
              activeTab === "all"
                ? "bg-accent font-semibold text-accent-ink"
                : "border border-hairline bg-surface text-ink-muted hover:text-ink"
            )}
          >
            {t("allCount", { count: resources.length })}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("software")}
            className={cn(
              "px-3.5 py-2 text-xs transition-colors",
              activeTab === "software"
                ? "bg-accent font-semibold text-accent-ink"
                : "border border-hairline bg-surface text-ink-muted hover:text-ink"
            )}
          >
            {t("software")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("tools")}
            className={cn(
              "px-3.5 py-2 text-xs transition-colors",
              activeTab === "tools"
                ? "bg-accent font-semibold text-accent-ink"
                : "border border-hairline bg-surface text-ink-muted hover:text-ink"
            )}
          >
            {t("tools")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("games")}
            className={cn(
              "px-3.5 py-2 text-xs transition-colors",
              activeTab === "games"
                ? "bg-accent font-semibold text-accent-ink"
                : "border border-hairline bg-surface text-ink-muted hover:text-ink"
            )}
          >
            {t("games")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("attention")}
            className={cn(
              "border px-3.5 py-2 text-xs transition-colors",
              activeTab === "attention"
                ? "border-accent-border bg-amber-bg font-semibold text-amber-text"
                : "border-amber-border bg-surface text-amber-text hover:bg-amber-bg"
            )}
          >
            {t("needsAttention", { count: attentionCount })}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {resources.length === 0 ? (
            <button
              type="button"
              disabled={busy}
              onClick={handleSeedStarter}
              className="border border-hairline bg-surface px-4 py-2 text-xs text-ink hover:border-accent-border"
            >
              {t("seedStarter")}
            </button>
          ) : null}
          <Link
            href="/admin/resources/new"
            className="bg-accent px-4 py-2 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            {t("addResource")}
          </Link>
        </div>
      </div>

      {feedback ? (
        <div className="border border-amber-border bg-amber-bg px-4 py-2.5 text-xs text-amber-text">
          {feedback}
        </div>
      ) : null}

      {/* Table */}
      <div className="overflow-x-auto border border-hairline bg-surface">
        <table className="w-full min-w-[780px] text-left text-xs">
          <thead>
            <tr className="border-b border-hairline font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              <th className="w-10 px-4 py-3.5">
                <span className="sr-only">Select</span>
              </th>
              <th className="px-4 py-3.5">{t("colName")}</th>
              <th className="px-4 py-3.5">{t("colCategory")}</th>
              <th className="px-4 py-3.5">{t("colPlatform")}</th>
              <th className="px-4 py-3.5">{t("colVersion")}</th>
              <th className="px-4 py-3.5">{t("colDownload")}</th>
              <th className="px-4 py-3.5">{t("colTranslation")}</th>
              <th className="px-4 py-3.5">{t("colStatus")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {filtered.map((item) => {
              const hasActive = hasAnyActiveDownload(item);
              const checked = selectedSlugs.includes(item.slug);
              return (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-media"
                >
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSelect(item.slug)}
                      aria-label={`Select ${item.title}`}
                      className="h-3.5 w-3.5 accent-accent-text"
                    />
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-ink">
                    <Link
                      href={`/admin/resources/${item.slug}`}
                      className="hover:text-accent-text"
                    >
                      {item.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 text-ink-muted">
                    {tCategories(item.category)}
                  </td>
                  <td className="px-4 py-3.5 text-ink-muted">
                    {item.platformLabel[locale]}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-ink-muted">
                    v{item.version}
                  </td>
                  <td className="px-4 py-3.5">
                    {hasActive ? (
                      <Badge variant="lime">{t("statusConfigured")}</Badge>
                    ) : (
                      <Badge variant="amber">{t("statusPlaceholder")}</Badge>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <Badge variant={item.translations.vi.complete ? "lime" : "amber"}>
                        VI
                      </Badge>
                      <Badge variant={item.translations.en.complete ? "lime" : "amber"}>
                        EN
                      </Badge>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    {item.status === "published" ? (
                      <Badge variant="lime">{t("statusPublished")}</Badge>
                    ) : (
                      <Badge>{t("statusDraft")}</Badge>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Bulk Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-2">
          <span>
            {t("selectedCount", { count: selectedSlugs.length })} · {t("bulkActions")}
          </span>
          <button
            type="button"
            disabled={busy || selectedSlugs.length === 0}
            onClick={() => handleBulkStatus("published")}
            className="border border-hairline bg-surface px-2.5 py-1 text-ink disabled:opacity-40 hover:border-accent-border"
          >
            {t("bulkPublish")}
          </button>
          <button
            type="button"
            disabled={busy || selectedSlugs.length === 0}
            onClick={() => handleBulkStatus("draft")}
            className="border border-hairline bg-surface px-2.5 py-1 text-ink disabled:opacity-40 hover:border-strong"
          >
            {t("bulkDraft")}
          </button>
          <button
            type="button"
            disabled={busy || selectedSlugs.length === 0}
            onClick={handleBulkDelete}
            className="border border-amber-border bg-amber-bg px-2.5 py-1 text-amber-text disabled:opacity-40"
          >
            {t("bulkDelete")}
          </button>
        </div>

        <p className="font-mono">
          {t("pageSummary", { shown: filtered.length, total: resources.length })}
        </p>
      </div>
    </div>
  );
}
