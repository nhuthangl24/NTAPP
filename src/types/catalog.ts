export type Locale = "vi" | "en";

export type ResourceSection = "software" | "tools" | "games";

export type PlatformKey =
  | "stock-os"
  | "custom-os"
  | "windows"
  | "macos"
  | "android"
  | "ios"
  | "linux"
  | "web"
  | "cross-platform";

export type ResourceCategoryKey =
  | "productivity"
  | "media"
  | "developer"
  | "utilities"
  | "security"
  | "ai"
  | "file-tools"
  | "web"
  | "system"
  | "indie"
  | "retro"
  | "emulator"
  | "puzzle";

export interface LocalizedText {
  vi: string;
  en: string;
}

export type PreviewAccentVariant =
  | "square"
  | "circle"
  | "bar"
  | "grid"
  | "corner"
  | "bars";

export interface MediaAsset {
  id: string;
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
  accentVariant: PreviewAccentVariant;
  accentSize?: "sm" | "md" | "lg";
}

export type DownloadVerificationStatus =
  | "verified"
  | "placeholder"
  | "unconfigured";

export interface DownloadSource {
  id: string;
  label: LocalizedText;
  url: string | null;
  isPlaceholder: boolean;
  isPrimary: boolean;
  fileName?: string;
  checksumSha256?: string;
  manualVerificationStatus: DownloadVerificationStatus;
}

export interface InstallationStep {
  stepNumber: string;
  title?: LocalizedText;
  description: LocalizedText;
}

export interface FeatureItem {
  title: LocalizedText;
  description: LocalizedText;
}

export interface SystemRequirementSpec {
  os: LocalizedText;
  processor: string;
  memory: string;
  storage: string;
  notes?: LocalizedText;
}

export interface SystemRequirements {
  minimum: SystemRequirementSpec;
  recommended?: SystemRequirementSpec;
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ResourceTranslationFields {
  title: string;
  description: string;
  content: string;
  complete: boolean;
}

export interface ResourceItem {
  id: string;
  slug: string;
  section: ResourceSection;
  title: string;
  description: LocalizedText;
  content: LocalizedText;
  category: ResourceCategoryKey;
  tags: string[];
  thumbnail: MediaAsset;
  screenshots: MediaAsset[];
  platform: PlatformKey[];
  platformLabel: LocalizedText;
  version: string;
  fileSize: string;
  developer: string;
  releaseDate: string;
  lastUpdated: string;
  downloadLinks: DownloadSource[];
  installationInstructions: InstallationStep[];
  installationNote?: LocalizedText;
  features: FeatureItem[];
  systemRequirements: SystemRequirements;
  faq: FaqItem[];
  featured: boolean;
  popular: boolean;
  popularityScore: number;
  editorialBadge?: LocalizedText;
  status: "published" | "draft";
  relatedGuideSlugs?: string[];
  relatedResourceSlugs?: string[];
  translations: {
    vi: ResourceTranslationFields;
    en: ResourceTranslationFields;
  };
}

export type SortOption = "newest" | "updated" | "popular";

export interface ResourceFilterParams {
  section?: ResourceSection;
  category?: ResourceCategoryKey;
  platform?: PlatformKey;
  tag?: string;
  featuredOnly?: boolean;
  recentlyUpdatedOnly?: boolean;
  sort?: SortOption;
  includeDrafts?: boolean;
}
