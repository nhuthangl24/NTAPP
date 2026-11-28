import { collection, getDocs } from "firebase/firestore/lite";
import { ADMIN_RECENT_ACTIVITIES } from "@/data/site";
import {
  getFirestoreDb,
  isFirebaseConfigured,
  NTAPP_COLLECTIONS,
} from "@/lib/firebase/config";
import { hasAnyActiveDownload } from "@/lib/utils";
import type {
  AdminActivityItem,
  AdminMaintenanceItem,
  AdminSummaryStats,
} from "@/types/admin";
import { FirestoreResourceRepository } from "./catalog-repository";
import { FirestoreGuideRepository } from "./guide-repository";
import type { AdminRepository } from "./interfaces";

class FirestoreAdminRepository implements AdminRepository {
  constructor(
    private readonly resources: FirestoreResourceRepository,
    private readonly guides: FirestoreGuideRepository
  ) {}

  async getSummaryStats(): Promise<AdminSummaryStats> {
    const [allResources, allGuides] = await Promise.all([
      this.resources.list({ includeDrafts: true }),
      this.guides.list({ includeDrafts: true }),
    ]);

    const missingEnTranslations =
      allResources.filter((r) => !r.translations.en.complete).length +
      allGuides.filter((g) => !g.translations.en.complete).length;

    const placeholderDownloadCount = allResources.filter(
      (r) => !hasAnyActiveDownload(r)
    ).length;

    return {
      totalResources: allResources.length,
      totalGuides: allGuides.length,
      draftGuides: allGuides.filter((g) => g.status === "draft").length,
      missingEnTranslations,
      placeholderDownloadCount,
    };
  }

  async getMaintenanceItems(): Promise<AdminMaintenanceItem[]> {
    const [allResources, allGuides] = await Promise.all([
      this.resources.list({ includeDrafts: true }),
      this.guides.list({ includeDrafts: true }),
    ]);

    const items: AdminMaintenanceItem[] = [];

    for (const resource of allResources) {
      if (!hasAnyActiveDownload(resource)) {
        items.push({
          id: `mnt-link-${resource.id}`,
          targetType: "resource",
          targetSlug: resource.slug,
          targetSection: resource.section,
          title: {
            vi: `${resource.title} — link tải còn là placeholder`,
            en: `${resource.title} — download link is still a placeholder`,
          },
          badge: { vi: "Link", en: "Link" },
          badgeTone: "amber",
        });
      }

      if (!resource.translations.en.complete) {
        items.push({
          id: `mnt-i18n-${resource.id}`,
          targetType: "resource",
          targetSlug: resource.slug,
          targetSection: resource.section,
          title: {
            vi: `${resource.title} — thiếu mô tả tiếng Anh đầy đủ`,
            en: `${resource.title} — EN translation needs completion`,
          },
          badge: { vi: "Dịch", en: "I18N" },
          badgeTone: "amber",
        });
      }

      if (resource.status === "draft") {
        items.push({
          id: `mnt-draft-${resource.id}`,
          targetType: "resource",
          targetSlug: resource.slug,
          targetSection: resource.section,
          title: {
            vi: `${resource.title} — bản nháp chưa xuất bản`,
            en: `${resource.title} — unpublished draft`,
          },
          badge: { vi: "Nháp", en: "Draft" },
          badgeTone: "neutral",
        });
      }
    }

    for (const guide of allGuides) {
      if (guide.status === "draft") {
        items.push({
          id: `mnt-gd-${guide.id}`,
          targetType: "guide",
          targetSlug: guide.slug,
          title: {
            vi: `${guide.title.vi} — bản nháp`,
            en: `${guide.title.en} — draft`,
          },
          badge: { vi: "Nháp", en: "Draft" },
          badgeTone: "neutral",
        });
      }
    }

    return items.slice(0, 6);
  }

  async getRecentActivities(): Promise<AdminActivityItem[]> {
    if (!isFirebaseConfigured()) {
      return ADMIN_RECENT_ACTIVITIES;
    }

    try {
      const db = getFirestoreDb();
      const snap = await getDocs(collection(db, NTAPP_COLLECTIONS.activities));
      if (snap.empty) {
        return ADMIN_RECENT_ACTIVITIES;
      }
      const docs = snap.docs
        .map((d) => d.data() as AdminActivityItem & { createdAtMs?: number })
        .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
      return docs.slice(0, 5);
    } catch {
      return ADMIN_RECENT_ACTIVITIES;
    }
  }
}

export const resourceRepository = new FirestoreResourceRepository();
export const guideRepository = new FirestoreGuideRepository();
export const adminRepository = new FirestoreAdminRepository(
  resourceRepository,
  guideRepository
);
