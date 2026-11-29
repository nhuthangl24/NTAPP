import { cache } from "react";
import { collection, getDocs } from "firebase/firestore/lite";
import { GAMES_ITEMS } from "@/data/games";
import { SOFTWARE_ITEMS } from "@/data/software";
import { TOOLS_ITEMS } from "@/data/tools";
import {
  getFirestoreDb,
  isFirebaseConfigured,
  NTAPP_COLLECTIONS,
} from "@/lib/firebase/config";
import type {
  PlatformKey,
  ResourceCategoryKey,
  ResourceFilterParams,
  ResourceItem,
  ResourceSection,
} from "@/types/catalog";
import type { ResourceRepository } from "./interfaces";

const LOCAL_FALLBACK_RESOURCES: ResourceItem[] = [
  ...SOFTWARE_ITEMS,
  ...TOOLS_ITEMS,
  ...GAMES_ITEMS,
];

function normalizeResourceDoc(id: string, raw: Record<string, unknown>): ResourceItem {
  const slug = typeof raw.slug === "string" && raw.slug ? raw.slug : id;
  const title = typeof raw.title === "string" && raw.title ? raw.title : slug;
  const descObj = (raw.description ?? {}) as Partial<ResourceItem["description"]>;
  const contentObj = (raw.content ?? {}) as Partial<ResourceItem["content"]>;
  const platLabelObj = (raw.platformLabel ?? {}) as Partial<ResourceItem["platformLabel"]>;
  const thumbObj = (raw.thumbnail ?? {}) as Partial<ResourceItem["thumbnail"]>;

  return {
    id: typeof raw.id === "string" ? raw.id : id,
    slug,
    section:
      raw.section === "tools" || raw.section === "games"
        ? raw.section
        : "software",
    title,
    description: {
      vi: descObj.vi ?? descObj.en ?? "",
      en: descObj.en ?? descObj.vi ?? "",
    },
    content: {
      vi: contentObj.vi ?? contentObj.en ?? descObj.vi ?? "",
      en: contentObj.en ?? contentObj.vi ?? descObj.en ?? "",
    },
    category: (typeof raw.category === "string"
      ? raw.category
      : "utilities") as ResourceCategoryKey,
    tags: Array.isArray(raw.tags)
      ? raw.tags.filter((t): t is string => typeof t === "string")
      : [],
    thumbnail: {
      id: thumbObj.id ?? `${slug}-thumb`,
      src:
        typeof thumbObj.src === "string" && thumbObj.src
          ? thumbObj.src
          : "/images/nt-theme/01-kho-theme.png",
      alt: thumbObj.alt ?? { vi: title, en: title },
      accentVariant: thumbObj.accentVariant ?? "square",
      accentSize: thumbObj.accentSize ?? "md",
    },
    screenshots: Array.isArray(raw.screenshots)
      ? (raw.screenshots as ResourceItem["screenshots"])
      : [],
    platform: Array.isArray(raw.platform)
      ? (raw.platform as PlatformKey[])
      : ["stock-os"],
    platformLabel: {
      vi: platLabelObj.vi ?? platLabelObj.en ?? "Stock OS",
      en: platLabelObj.en ?? platLabelObj.vi ?? "Stock OS",
    },
    version: typeof raw.version === "string" ? raw.version : "1.0.0",
    fileSize: typeof raw.fileSize === "string" ? raw.fileSize : "—",
    developer: typeof raw.developer === "string" ? raw.developer : "nhuthangl24",
    releaseDate:
      typeof raw.releaseDate === "string" ? raw.releaseDate : "2026-11-28",
    lastUpdated:
      typeof raw.lastUpdated === "string" ? raw.lastUpdated : "2026-11-28",
    downloadLinks: Array.isArray(raw.downloadLinks)
      ? (raw.downloadLinks as ResourceItem["downloadLinks"])
      : [],
    installationInstructions: Array.isArray(raw.installationInstructions)
      ? (raw.installationInstructions as ResourceItem["installationInstructions"])
      : [],
    installationNote: raw.installationNote as ResourceItem["installationNote"],
    features: Array.isArray(raw.features)
      ? (raw.features as ResourceItem["features"])
      : [],
    systemRequirements: (raw.systemRequirements ?? {
      minimum: {
        os: { vi: "Đa nền tảng", en: "Cross-platform" },
        processor: "—",
        memory: "—",
        storage: "—",
      },
    }) as ResourceItem["systemRequirements"],
    faq: Array.isArray(raw.faq) ? (raw.faq as ResourceItem["faq"]) : [],
    featured: Boolean(raw.featured),
    popular: Boolean(raw.popular),
    popularityScore:
      typeof raw.popularityScore === "number" ? raw.popularityScore : 50,
    editorialBadge: raw.editorialBadge as ResourceItem["editorialBadge"],
    status: raw.status === "draft" ? "draft" : "published",
    relatedGuideSlugs: Array.isArray(raw.relatedGuideSlugs)
      ? (raw.relatedGuideSlugs as string[])
      : [],
    relatedResourceSlugs: Array.isArray(raw.relatedResourceSlugs)
      ? (raw.relatedResourceSlugs as string[])
      : [],
    translations: (raw.translations as ResourceItem["translations"]) ?? {
      vi: {
        title,
        description: descObj.vi ?? "",
        content: contentObj.vi ?? "",
        complete: Boolean(title && descObj.vi),
      },
      en: {
        title,
        description: descObj.en ?? "",
        content: contentObj.en ?? "",
        complete: Boolean(title && descObj.en),
      },
    },
  };
}

const LOCAL_RELEASE_BY_SLUG = new Map(
  LOCAL_FALLBACK_RESOURCES.map((item) => [item.slug, item])
);

function parseVersionSegments(version: string): number[] {
  return version
    .split(/[^0-9]+/)
    .filter(Boolean)
    .map((part) => Number.parseInt(part, 10) || 0);
}

function compareReleaseVersions(a: string, b: string): number {
  const segA = parseVersionSegments(a);
  const segB = parseVersionSegments(b);
  const maxLen = Math.max(segA.length, segB.length);
  for (let i = 0; i < maxLen; i += 1) {
    const diff = (segA[i] ?? 0) - (segB[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function overlayNewerBundledRelease(remote: ResourceItem): ResourceItem {
  const bundled = LOCAL_RELEASE_BY_SLUG.get(remote.slug);
  if (!bundled) return remote;
  if (compareReleaseVersions(bundled.version, remote.version) <= 0) {
    return remote;
  }
  return {
    ...remote,
    version: bundled.version,
    fileSize: bundled.fileSize,
    releaseDate: bundled.releaseDate,
    lastUpdated: bundled.lastUpdated,
    downloadLinks: bundled.downloadLinks,
    editorialBadge: bundled.editorialBadge,
    installationInstructions: bundled.installationInstructions,
    description: bundled.description,
    content: bundled.content,
    features: bundled.features,
  };
}

const fetchAllResources = cache(async (): Promise<ResourceItem[]> => {
  if (!isFirebaseConfigured()) {
    return LOCAL_FALLBACK_RESOURCES;
  }

  try {
    const db = getFirestoreDb();
    const snapshot = await getDocs(collection(db, NTAPP_COLLECTIONS.resources));
    return snapshot.docs.map((d) =>
      overlayNewerBundledRelease(
        normalizeResourceDoc(d.id, d.data() as Record<string, unknown>)
      )
    );
  } catch (err) {
    console.error("[FirestoreResourceRepository] Failed to read Firestore:", err);
    return LOCAL_FALLBACK_RESOURCES;
  }
});

function sortResources(
  items: ResourceItem[],
  sort: ResourceFilterParams["sort"] = "updated"
): ResourceItem[] {
  const copy = [...items];
  switch (sort) {
    case "newest":
      return copy.sort(
        (a, b) =>
          new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
      );
    case "popular":
      return copy.sort((a, b) => b.popularityScore - a.popularityScore);
    case "updated":
    default:
      return copy.sort(
        (a, b) =>
          new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
      );
  }
}

export class FirestoreResourceRepository implements ResourceRepository {
  async list(params: ResourceFilterParams = {}): Promise<ResourceItem[]> {
    const allResources = await fetchAllResources();
    const {
      section,
      category,
      platform,
      tag,
      featuredOnly,
      recentlyUpdatedOnly,
      sort = "updated",
      includeDrafts = false,
    } = params;

    let filtered = allResources.filter((item) =>
      includeDrafts ? true : item.status === "published"
    );

    if (section) {
      filtered = filtered.filter((item) => item.section === section);
    }

    if (category) {
      filtered = filtered.filter((item) => item.category === category);
    }

    if (platform) {
      filtered = filtered.filter((item) => item.platform.includes(platform));
    }

    if (tag) {
      const normalizedTag = tag.toLowerCase();
      filtered = filtered.filter((item) =>
        item.tags.some((t) => t.toLowerCase() === normalizedTag)
      );
    }

    if (featuredOnly) {
      filtered = filtered.filter((item) => item.featured);
    }

    if (recentlyUpdatedOnly) {
      const cutoff = new Date("2026-11-18").getTime();
      filtered = filtered.filter(
        (item) => new Date(item.lastUpdated).getTime() >= cutoff
      );
    }

    return sortResources(filtered, sort);
  }

  async getBySlug(
    section: ResourceSection,
    slug: string
  ): Promise<ResourceItem | null> {
    const all = await fetchAllResources();
    return (
      all.find(
        (item) =>
          item.section === section &&
          item.slug === slug &&
          item.status === "published"
      ) ?? null
    );
  }

  async getAnyBySlug(slug: string): Promise<ResourceItem | null> {
    const all = await fetchAllResources();
    return all.find((item) => item.slug === slug) ?? null;
  }

  async listFeatured(limit = 3): Promise<ResourceItem[]> {
    const items = await this.list({ featuredOnly: true, sort: "popular" });
    return items.slice(0, limit);
  }

  async listRecent(limit = 3): Promise<ResourceItem[]> {
    const items = await this.list({ sort: "updated" });
    return items.slice(0, limit);
  }

  async listPopular(limit = 3): Promise<ResourceItem[]> {
    const items = await this.list({ sort: "popular" });
    return items.slice(0, limit);
  }

  async getSectionCounts(): Promise<Record<ResourceSection, number>> {
    const published = await this.list();
    return {
      software: published.filter((i) => i.section === "software").length,
      tools: published.filter((i) => i.section === "tools").length,
      games: published.filter((i) => i.section === "games").length,
    };
  }

  async getAvailablePlatforms(
    section?: ResourceSection
  ): Promise<PlatformKey[]> {
    const items = await this.list({ section });
    const set = new Set<PlatformKey>();
    for (const item of items) {
      for (const p of item.platform) {
        set.add(p);
      }
    }
    return Array.from(set);
  }

  async getAvailableCategories(
    section?: ResourceSection
  ): Promise<ResourceCategoryKey[]> {
    const items = await this.list({ section });
    const set = new Set<ResourceCategoryKey>();
    for (const item of items) {
      set.add(item.category);
    }
    return Array.from(set);
  }

  async getAvailableTags(section?: ResourceSection): Promise<string[]> {
    const items = await this.list({ section });
    const set = new Set<string>();
    for (const item of items) {
      for (const t of item.tags) {
        set.add(t);
      }
    }
    return Array.from(set).sort();
  }

  async getRelated(item: ResourceItem, limit = 3): Promise<ResourceItem[]> {
    const all = await this.list();
    const explicit = (item.relatedResourceSlugs ?? [])
      .map((slug) => all.find((candidate) => candidate.slug === slug))
      .filter((candidate): candidate is ResourceItem => Boolean(candidate));

    if (explicit.length >= limit) {
      return explicit.slice(0, limit);
    }

    const fallback = all.filter(
      (candidate) =>
        candidate.id !== item.id &&
        !explicit.some((e) => e.id === candidate.id) &&
        (candidate.section === item.section ||
          candidate.category === item.category)
    );

    return [...explicit, ...fallback].slice(0, limit);
  }
}
