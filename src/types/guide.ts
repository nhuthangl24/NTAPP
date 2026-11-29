import type { Locale, LocalizedText, MediaAsset, ResourceSection } from "./catalog";

export type GuideCategoryKey =
  | "getting-started"
  | "install-download"
  | "usage"
  | "configuration"
  | "tips-tricks"
  | "troubleshooting"
  | "games";

export type GuideBlock =
  | {
      type: "heading";
      id: string;
      level: 2 | 3;
      text: string;
    }
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "steps";
      items: {
        number: string;
        title?: string;
        text: string;
      }[];
    }
  | {
      type: "list";
      ordered?: boolean;
      items: string[];
    }
  | {
      type: "code";
      language: string;
      filename?: string;
      code: string;
    }
  | {
      type: "note";
      title?: string;
      text: string;
    }
  | {
      type: "warning";
      title?: string;
      text: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "relatedDownload";
      resourceSlug: string;
      section: ResourceSection;
    };

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface GuideRelatedItemRef {
  slug: string;
  section: ResourceSection;
}

export interface GuideTranslationFields {
  title: string;
  description: string;
  complete: boolean;
}

export interface GuideItem {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  thumbnail: MediaAsset;
  category: GuideCategoryKey;
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  featured: boolean;
  status: "published" | "draft";
  content: Record<Locale, GuideBlock[]>;
  tableOfContents: Record<Locale, TocHeading[]>;
  relatedItems: GuideRelatedItemRef[];
  relatedGuideSlugs: string[];
  prevGuideSlug?: string;
  nextGuideSlug?: string;
  translations: {
    vi: GuideTranslationFields;
    en: GuideTranslationFields;
  };
}

export interface GuideFilterParams {
  category?: GuideCategoryKey;
  tag?: string;
  includeDrafts?: boolean;
}
