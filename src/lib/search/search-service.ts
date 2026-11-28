import { guideRepository, resourceRepository } from "@/lib/repositories";
import type {
  SearchFilterOptions,
  SearchRepository,
  SearchResultBundle,
} from "@/lib/repositories/interfaces";
import type { Locale, ResourceItem } from "@/types/catalog";
import type { GuideItem } from "@/types/guide";

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function scoreResource(item: ResourceItem, query: string, locale: Locale): number {
  const q = normalizeText(query);
  if (!q) return 1;

  const title = normalizeText(item.title);
  const desc = normalizeText(item.description[locale]);
  const category = normalizeText(item.category);
  const tags = item.tags.map(normalizeText);
  const platforms = item.platform.map(normalizeText);

  let score = 0;
  if (title === q) score += 100;
  else if (title.startsWith(q)) score += 60;
  else if (title.includes(q)) score += 40;

  if (tags.some((t) => t === q)) score += 35;
  else if (tags.some((t) => t.includes(q))) score += 20;

  if (category.includes(q)) score += 20;
  if (platforms.some((p) => p.includes(q))) score += 18;
  if (desc.includes(q)) score += 12;

  return score;
}

function scoreGuide(guide: GuideItem, query: string, locale: Locale): number {
  const q = normalizeText(query);
  if (!q) return 1;

  const title = normalizeText(guide.title[locale]);
  const desc = normalizeText(guide.description[locale]);
  const category = normalizeText(guide.category);
  const tags = guide.tags.map(normalizeText);

  let score = 0;
  if (title.startsWith(q)) score += 60;
  else if (title.includes(q)) score += 40;

  if (tags.some((t) => t.includes(q))) score += 22;
  if (category.includes(q)) score += 18;
  if (desc.includes(q)) score += 12;

  return score;
}

class LocalSearchService implements SearchRepository {
  async search(
    rawQuery: string,
    locale: Locale,
    options: SearchFilterOptions = {}
  ): Promise<SearchResultBundle> {
    const query = rawQuery.trim();
    const { type = "all", platform, tag, limitPerGroup } = options;

    const [allResources, allGuides] = await Promise.all([
      resourceRepository.list({ platform, tag }),
      guideRepository.list({ tag }),
    ]);

    const matchResources = (section: "software" | "tools" | "games") => {
      if (type !== "all" && type !== section) {
        return { items: [], total: 0 };
      }
      const candidates = allResources.filter((r) => r.section === section);
      const ranked = query
        ? candidates
            .map((item) => ({ item, score: scoreResource(item, query, locale) }))
            .filter((entry) => entry.score > 0)
            .sort((a, b) => b.score - a.score || b.item.popularityScore - a.item.popularityScore)
            .map((entry) => entry.item)
        : candidates;

      return {
        items: limitPerGroup ? ranked.slice(0, limitPerGroup) : ranked,
        total: ranked.length,
      };
    };

    const matchGuides = () => {
      if (type !== "all" && type !== "guides") {
        return { items: [], total: 0 };
      }
      const ranked = query
        ? allGuides
            .map((guide) => ({ guide, score: scoreGuide(guide, query, locale) }))
            .filter((entry) => entry.score > 0)
            .sort((a, b) => b.score - a.score)
            .map((entry) => entry.guide)
        : allGuides;

      return {
        items: limitPerGroup ? ranked.slice(0, limitPerGroup) : ranked,
        total: ranked.length,
      };
    };

    const software = matchResources("software");
    const tools = matchResources("tools");
    const games = matchResources("games");
    const guides = matchGuides();

    return {
      query,
      locale,
      software,
      tools,
      games,
      guides,
      totalCount: software.total + tools.total + games.total + guides.total,
    };
  }
}

export const searchService = new LocalSearchService();
