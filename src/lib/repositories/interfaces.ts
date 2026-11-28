import type {
  AdminActivityItem,
  AdminMaintenanceItem,
  AdminSummaryStats,
} from "@/types/admin";
import type {
  Locale,
  PlatformKey,
  ResourceCategoryKey,
  ResourceFilterParams,
  ResourceItem,
  ResourceSection,
} from "@/types/catalog";
import type { GuideCategoryKey, GuideFilterParams, GuideItem } from "@/types/guide";

export interface ResourceRepository {
  list(params?: ResourceFilterParams): Promise<ResourceItem[]>;
  getBySlug(section: ResourceSection, slug: string): Promise<ResourceItem | null>;
  getAnyBySlug(slug: string): Promise<ResourceItem | null>;
  listFeatured(limit?: number): Promise<ResourceItem[]>;
  listRecent(limit?: number): Promise<ResourceItem[]>;
  listPopular(limit?: number): Promise<ResourceItem[]>;
  getSectionCounts(): Promise<Record<ResourceSection, number>>;
  getAvailablePlatforms(section?: ResourceSection): Promise<PlatformKey[]>;
  getAvailableCategories(section?: ResourceSection): Promise<ResourceCategoryKey[]>;
  getAvailableTags(section?: ResourceSection): Promise<string[]>;
  getRelated(item: ResourceItem, limit?: number): Promise<ResourceItem[]>;
}

export interface GuideRepository {
  list(params?: GuideFilterParams): Promise<GuideItem[]>;
  getBySlug(slug: string): Promise<GuideItem | null>;
  listLatest(limit?: number): Promise<GuideItem[]>;
  getCategoryCounts(): Promise<Record<GuideCategoryKey, number>>;
  getTotalPublishedCount(): Promise<number>;
  getRelated(guide: GuideItem, limit?: number): Promise<GuideItem[]>;
}

export interface SearchGroupResult<T> {
  items: T[];
  total: number;
}

export interface SearchResultBundle {
  query: string;
  locale: Locale;
  software: SearchGroupResult<ResourceItem>;
  tools: SearchGroupResult<ResourceItem>;
  games: SearchGroupResult<ResourceItem>;
  guides: SearchGroupResult<GuideItem>;
  totalCount: number;
}

export interface SearchFilterOptions {
  type?: "all" | "software" | "tools" | "games" | "guides";
  platform?: PlatformKey;
  tag?: string;
  limitPerGroup?: number;
}

export interface SearchRepository {
  search(
    query: string,
    locale: Locale,
    options?: SearchFilterOptions
  ): Promise<SearchResultBundle>;
}

export interface AdminRepository {
  getSummaryStats(): Promise<AdminSummaryStats>;
  getMaintenanceItems(): Promise<AdminMaintenanceItem[]>;
  getRecentActivities(): Promise<AdminActivityItem[]>;
}
