"use client";

import { useState, type FormEvent } from "react";
import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import {
  deleteGuideFromFirestore,
  recordAdminActivity,
  saveGuideToFirestore,
} from "@/lib/firebase/firestore-ops";
import { Link, useRouter } from "@/lib/i18n/navigation";
import { formatShortDate } from "@/lib/utils";
import type { Locale } from "@/types/catalog";
import type { GuideCategoryKey, GuideItem } from "@/types/guide";

interface AdminGuidesClientProps {
  guides: GuideItem[];
  locale: Locale;
}

const GUIDE_CATEGORIES: GuideCategoryKey[] = [
  "getting-started",
  "install-download",
  "usage",
  "configuration",
  "tips-tricks",
  "troubleshooting",
  "games",
];

export function AdminGuidesClient({ guides, locale }: AdminGuidesClientProps) {
  const tAdmin = useTranslations("admin");
  const tGuides = useTranslations("guides");
  const router = useRouter();

  const [showCreate, setShowCreate] = useState(false);
  const [titleVi, setTitleVi] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [descVi, setDescVi] = useState("");
  const [descEn, setDescEn] = useState("");
  const [bodyVi, setBodyVi] = useState("");
  const [bodyEn, setBodyEn] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] =
    useState<GuideCategoryKey>("install-download");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleCreateGuide = async (e: FormEvent) => {
    e.preventDefault();
    const cleanSlug =
      slug.trim() ||
      titleVi
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    if (!cleanSlug || !titleVi.trim()) return;

    const today = new Date().toISOString().slice(0, 10);
    const guide: GuideItem = {
      id: `gd-${cleanSlug}`,
      slug: cleanSlug,
      title: {
        vi: titleVi.trim(),
        en: (titleEn || titleVi).trim(),
      },
      description: {
        vi: descVi.trim(),
        en: (descEn || descVi).trim(),
      },
      thumbnail: {
        id: `${cleanSlug}-thumb`,
        src: "/images/nt-theme/01-kho-theme.png",
        alt: { vi: titleVi.trim(), en: (titleEn || titleVi).trim() },
        accentVariant: "bar",
        accentSize: "lg",
      },
      category,
      tags: [category],
      author: "nhuthangl24",
      publishedAt: today,
      updatedAt: today,
      readingTime: 4,
      featured: true,
      status: "published",
      content: {
        vi: [
          { type: "heading", id: "tong-quan", level: 2, text: "1. Nội dung hướng dẫn" },
          { type: "paragraph", text: bodyVi.trim() || descVi.trim() },
        ],
        en: [
          { type: "heading", id: "overview", level: 2, text: "1. Guide details" },
          {
            type: "paragraph",
            text: bodyEn.trim() || descEn.trim() || bodyVi.trim() || descVi.trim(),
          },
        ],
      },
      tableOfContents: {
        vi: [{ id: "tong-quan", text: "1. Nội dung hướng dẫn", level: 2 }],
        en: [{ id: "overview", text: "1. Guide details", level: 2 }],
      },
      relatedItems: [],
      relatedGuideSlugs: [],
      translations: {
        vi: {
          title: titleVi.trim(),
          description: descVi.trim(),
          complete: Boolean(titleVi.trim() && descVi.trim()),
        },
        en: {
          title: (titleEn || titleVi).trim(),
          description: descEn.trim(),
          complete: Boolean(titleEn.trim() && descEn.trim()),
        },
      },
    };

    setBusy(true);
    setMessage(null);
    try {
      await saveGuideToFirestore(guide);
      await recordAdminActivity(
        `Xuất bản hướng dẫn: ${guide.title.vi}`,
        `Published guide: ${guide.title.en}`
      );
      setTitleVi("");
      setTitleEn("");
      setDescVi("");
      setDescEn("");
      setBodyVi("");
      setBodyEn("");
      setSlug("");
      setShowCreate(false);
      router.refresh();
    } catch (err) {
      setMessage((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (guideSlug: string) => {
    setBusy(true);
    try {
      await deleteGuideFromFirestore(guideSlug);
      await recordAdminActivity(
        `Xóa hướng dẫn ${guideSlug}`,
        `Deleted guide ${guideSlug}`
      );
      router.refresh();
    } catch (err) {
      setMessage((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-xs text-ink-muted">
          {tGuides("title")} ({guides.length})
        </p>
        <button
          type="button"
          onClick={() => setShowCreate((prev) => !prev)}
          className="bg-accent px-4 py-2 text-xs font-semibold text-accent-ink hover:bg-accent-hover"
        >
          + {tGuides("title")}
        </button>
      </div>

      {message ? (
        <div className="border border-amber-border bg-amber-bg p-3 text-xs text-amber-text">
          {message}
        </div>
      ) : null}

      {showCreate ? (
        <form
          onSubmit={handleCreateGuide}
          className="space-y-4 border border-hairline bg-surface p-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              value={titleVi}
              onChange={(e) => setTitleVi(e.target.value)}
              placeholder={tAdmin("edit.titleViLabel")}
              className="border border-hairline bg-canvas px-3 py-2 text-xs text-ink"
            />
            <input
              type="text"
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
              placeholder={tAdmin("edit.titleEnLabel")}
              className="border border-hairline bg-canvas px-3 py-2 text-xs text-ink"
            />
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="slug-bai-viet"
              className="border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GuideCategoryKey)}
              className="border border-hairline bg-canvas px-3 py-2 text-xs text-ink"
            >
              {GUIDE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {tGuides(`categories.${cat}`)}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              value={descVi}
              onChange={(e) => setDescVi(e.target.value)}
              placeholder={tAdmin("edit.descViLabel")}
              className="border border-hairline bg-canvas px-3 py-2 text-xs text-ink"
            />
            <input
              type="text"
              value={descEn}
              onChange={(e) => setDescEn(e.target.value)}
              placeholder={tAdmin("edit.descEnLabel")}
              className="border border-hairline bg-canvas px-3 py-2 text-xs text-ink"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <textarea
              rows={3}
              value={bodyVi}
              onChange={(e) => setBodyVi(e.target.value)}
              placeholder={tAdmin("edit.contentViLabel")}
              className="border border-hairline bg-canvas px-3 py-2 text-xs text-ink"
            />
            <textarea
              rows={3}
              value={bodyEn}
              onChange={(e) => setBodyEn(e.target.value)}
              placeholder={tAdmin("edit.contentEnLabel")}
              className="border border-hairline bg-canvas px-3 py-2 text-xs text-ink"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="bg-accent px-5 py-2 text-xs font-semibold text-accent-ink"
          >
            {busy ? tAdmin("edit.savingBtn") : tAdmin("edit.publishBtn")}
          </button>
        </form>
      ) : null}

      <div className="overflow-x-auto border border-hairline bg-surface">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead>
            <tr className="border-b border-hairline font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              <th className="px-4 py-3.5">{tAdmin("resources.colName")}</th>
              <th className="px-4 py-3.5">{tAdmin("resources.colCategory")}</th>
              <th className="px-4 py-3.5">{tGuides("published")}</th>
              <th className="px-4 py-3.5">{tAdmin("resources.colStatus")}</th>
              <th className="w-12 px-4 py-3.5">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {guides.map((guide) => (
              <tr key={guide.id} className="hover:bg-media">
                <td className="px-4 py-3.5 font-semibold text-ink">
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="hover:text-accent-text"
                  >
                    {guide.title[locale]}
                  </Link>
                </td>
                <td className="px-4 py-3.5 text-ink-muted">
                  {tGuides(`categories.${guide.category}`)}
                </td>
                <td className="px-4 py-3.5 font-mono text-ink-muted">
                  {formatShortDate(guide.publishedAt, locale)}
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={guide.status === "published" ? "lime" : "default"}>
                    {guide.status === "published"
                      ? tAdmin("resources.statusPublished")
                      : tAdmin("resources.statusDraft")}
                  </Badge>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleDelete(guide.slug)}
                    aria-label={`Delete ${guide.slug}`}
                    className="text-ink-muted hover:text-amber-text"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
