import { cache } from "react";
import { collection, getDocs } from "firebase/firestore/lite";
import { GUIDE_ITEMS } from "@/data/guides";
import {
  getFirestoreDb,
  isFirebaseConfigured,
  NTAPP_COLLECTIONS,
} from "@/lib/firebase/config";
import type {
  GuideCategoryKey,
  GuideFilterParams,
  GuideItem,
} from "@/types/guide";
import type { GuideRepository } from "./interfaces";

function normalizeGuideDoc(id: string, raw: Record<string, unknown>): GuideItem {
  const slug = typeof raw.slug === "string" && raw.slug ? raw.slug : id;
  const titleObj = (raw.title ?? {}) as Partial<GuideItem["title"]>;
  const descObj = (raw.description ?? {}) as Partial<GuideItem["description"]>;
  const thumbObj = (raw.thumbnail ?? {}) as Partial<GuideItem["thumbnail"]>;
  const contentObj = (raw.content ?? {}) as Partial<GuideItem["content"]>;
  const tocObj = (raw.tableOfContents ?? {}) as Partial<
    GuideItem["tableOfContents"]
  >;

  return {
    id: typeof raw.id === "string" ? raw.id : id,
    slug,
    title: {
      vi: titleObj.vi ?? titleObj.en ?? slug,
      en: titleObj.en ?? titleObj.vi ?? slug,
    },
    description: {
      vi: descObj.vi ?? descObj.en ?? "",
      en: descObj.en ?? descObj.vi ?? "",
    },
    thumbnail: {
      id: thumbObj.id ?? `${slug}-thumb`,
      src:
        typeof thumbObj.src === "string" && thumbObj.src
          ? thumbObj.src
          : "/images/nt-theme/01-kho-theme.png",
      alt: thumbObj.alt ?? {
        vi: titleObj.vi ?? slug,
        en: titleObj.en ?? slug,
      },
      accentVariant: thumbObj.accentVariant ?? "bar",
      accentSize: thumbObj.accentSize ?? "md",
    },
    category: (typeof raw.category === "string"
      ? raw.category
      : "getting-started") as GuideCategoryKey,
    tags: Array.isArray(raw.tags)
      ? raw.tags.filter((t): t is string => typeof t === "string")
      : [],
    author: typeof raw.author === "string" ? raw.author : "nhuthangl24",
    publishedAt:
      typeof raw.publishedAt === "string" ? raw.publishedAt : "2026-11-28",
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : "2026-11-28",
    readingTime: typeof raw.readingTime === "number" ? raw.readingTime : 3,
    featured: Boolean(raw.featured),
    status: raw.status === "draft" ? "draft" : "published",
    content: {
      vi: Array.isArray(contentObj.vi) ? contentObj.vi : [],
      en: Array.isArray(contentObj.en) ? contentObj.en : [],
    },
    tableOfContents: {
      vi: Array.isArray(tocObj.vi) ? tocObj.vi : [],
      en: Array.isArray(tocObj.en) ? tocObj.en : [],
    },
    relatedItems: Array.isArray(raw.relatedItems)
      ? (raw.relatedItems as GuideItem["relatedItems"])
      : [],
    relatedGuideSlugs: Array.isArray(raw.relatedGuideSlugs)
      ? (raw.relatedGuideSlugs as string[])
      : [],
    prevGuideSlug:
      typeof raw.prevGuideSlug === "string" ? raw.prevGuideSlug : undefined,
    nextGuideSlug:
      typeof raw.nextGuideSlug === "string" ? raw.nextGuideSlug : undefined,
    translations: (raw.translations as GuideItem["translations"]) ?? {
      vi: {
        title: titleObj.vi ?? "",
        description: descObj.vi ?? "",
        complete: Boolean(titleObj.vi && descObj.vi),
      },
      en: {
        title: titleObj.en ?? "",
        description: descObj.en ?? "",
        complete: Boolean(titleObj.en && descObj.en),
      },
    },
  };
}

const LOCAL_GUIDE_BY_SLUG = new Map(GUIDE_ITEMS.map((g) => [g.slug, g]));

function overlayNewerBundledGuide(remote: GuideItem): GuideItem {
  const bundled = LOCAL_GUIDE_BY_SLUG.get(remote.slug);
  if (!bundled) return remote;
  if (new Date(bundled.updatedAt).getTime() <= new Date(remote.updatedAt).getTime()) {
    return remote;
  }
  return bundled;
}

const fetchAllGuides = cache(async (): Promise<GuideItem[]> => {
  if (!isFirebaseConfigured()) {
    return GUIDE_ITEMS;
  }

  try {
    const db = getFirestoreDb();
    const snapshot = await getDocs(collection(db, NTAPP_COLLECTIONS.guides));
    return snapshot.docs.map((d) =>
      overlayNewerBundledGuide(
        normalizeGuideDoc(d.id, d.data() as Record<string, unknown>)
      )
    );
  } catch (err) {
    console.error("[FirestoreGuideRepository] Failed to read Firestore:", err);
    return GUIDE_ITEMS;
  }
});

export class FirestoreGuideRepository implements GuideRepository {
  async list(params: GuideFilterParams = {}): Promise<GuideItem[]> {
    const allGuides = await fetchAllGuides();
    const { category, tag, includeDrafts = false } = params;

    let filtered = allGuides.filter((guide) =>
      includeDrafts ? true : guide.status === "published"
    );

    if (category) {
      filtered = filtered.filter((guide) => guide.category === category);
    }

    if (tag) {
      const normalized = tag.toLowerCase();
      filtered = filtered.filter((guide) =>
        guide.tags.some((t) => t.toLowerCase() === normalized)
      );
    }

    return [...filtered].sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }

  async getBySlug(slug: string): Promise<GuideItem | null> {
    const allGuides = await fetchAllGuides();
    return (
      allGuides.find(
        (guide) => guide.slug === slug && guide.status === "published"
      ) ?? null
    );
  }

  async listLatest(limit = 3): Promise<GuideItem[]> {
    const guides = await this.list();
    return guides.slice(0, limit);
  }

  async getCategoryCounts(): Promise<Record<GuideCategoryKey, number>> {
    const guides = await this.list();
    const counts: Record<GuideCategoryKey, number> = {
      "getting-started": 0,
      "install-download": 0,
      usage: 0,
      configuration: 0,
      "tips-tricks": 0,
      troubleshooting: 0,
      games: 0,
    };

    for (const guide of guides) {
      counts[guide.category] += 1;
    }
    return counts;
  }

  async getTotalPublishedCount(): Promise<number> {
    const guides = await this.list();
    return guides.length;
  }

  async getRelated(guide: GuideItem, limit = 2): Promise<GuideItem[]> {
    const all = await this.list();
    const explicit = guide.relatedGuideSlugs
      .map((slug) => all.find((candidate) => candidate.slug === slug))
      .filter((candidate): candidate is GuideItem => Boolean(candidate));

    if (explicit.length >= limit) {
      return explicit.slice(0, limit);
    }

    const fallback = all.filter(
      (candidate) =>
        candidate.id !== guide.id &&
        !explicit.some((e) => e.id === candidate.id)
    );

    return [...explicit, ...fallback].slice(0, limit);
  }
}
