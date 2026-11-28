import { GUIDE_ITEMS } from "@/data/guides";
import type {
  GuideCategoryKey,
  GuideFilterParams,
  GuideItem,
} from "@/types/guide";
import type { GuideRepository } from "./interfaces";

export class LocalGuideRepository implements GuideRepository {
  async list(params: GuideFilterParams = {}): Promise<GuideItem[]> {
    const { category, tag, includeDrafts = false } = params;

    let filtered = GUIDE_ITEMS.filter((guide) =>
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
    return (
      GUIDE_ITEMS.find(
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
