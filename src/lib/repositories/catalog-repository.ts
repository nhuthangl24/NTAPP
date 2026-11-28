import { GAMES_ITEMS } from "@/data/games";
import { SOFTWARE_ITEMS } from "@/data/software";
import { TOOLS_ITEMS } from "@/data/tools";
import type {
  PlatformKey,
  ResourceCategoryKey,
  ResourceFilterParams,
  ResourceItem,
  ResourceSection,
} from "@/types/catalog";
import type { ResourceRepository } from "./interfaces";

const ALL_RESOURCES: ResourceItem[] = [
  ...SOFTWARE_ITEMS,
  ...TOOLS_ITEMS,
  ...GAMES_ITEMS,
];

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

export class LocalResourceRepository implements ResourceRepository {
  async list(params: ResourceFilterParams = {}): Promise<ResourceItem[]> {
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

    let filtered = ALL_RESOURCES.filter((item) =>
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
    return (
      ALL_RESOURCES.find(
        (item) =>
          item.section === section &&
          item.slug === slug &&
          item.status === "published"
      ) ?? null
    );
  }

  async getAnyBySlug(slug: string): Promise<ResourceItem | null> {
    return ALL_RESOURCES.find((item) => item.slug === slug) ?? null;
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
