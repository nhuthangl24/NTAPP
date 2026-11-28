import type { LocalizedText, ResourceSection } from "./catalog";

export interface AdminMaintenanceItem {
  id: string;
  targetType: "resource" | "guide";
  targetSlug: string;
  targetSection?: ResourceSection;
  title: LocalizedText;
  badge: LocalizedText;
  badgeTone: "amber" | "neutral";
}

export interface AdminActivityItem {
  id: string;
  title: LocalizedText;
  dateLabel: string;
}

export interface AdminSummaryStats {
  totalResources: number;
  totalGuides: number;
  draftGuides: number;
  missingEnTranslations: number;
  placeholderDownloadCount: number;
}
