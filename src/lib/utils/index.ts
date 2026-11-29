import type {
  DownloadSource,
  Locale,
  LocalizedText,
  PlatformKey,
  ResourceItem,
  ResourceSection,
} from "@/types/catalog";
import { SITE_CONFIG } from "@/config/site";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function getLocalizedText(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.vi || text.en;
}

export function formatShortDate(isoDate: string, locale: Locale): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  const day = String(parsed.getUTCDate()).padStart(2, "0");
  const month = String(parsed.getUTCMonth() + 1).padStart(2, "0");
  const year = parsed.getUTCFullYear();
  return locale === "vi" ? `${day}/${month}/${year}` : `${day} ${MONTH_EN[parsed.getUTCMonth()]} ${year}`;
}

export function formatDayMonth(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  const day = String(parsed.getUTCDate()).padStart(2, "0");
  const month = String(parsed.getUTCMonth() + 1).padStart(2, "0");
  return `${day}/${month}`;
}

const MONTH_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/**
 * Validates whether a download link points to a genuine, configured distribution URL.
 * Returns false for demo placeholders, null URLs, example.com stubs, or unsafe schemes.
 */
export function isValidConfiguredDownloadUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  // Local public download route or safe relative path inside /downloads/
  if (trimmed.startsWith("/downloads/")) {
    return !trimmed.includes("..");
  }

  try {
    const parsed = new URL(trimmed);
    const allowedProtocol = parsed.protocol === "https:" || parsed.protocol === "http:";
    if (!allowedProtocol) return false;
    // Never treat example.com placeholders as live download sources
    if (
      parsed.hostname === "example.com" ||
      parsed.hostname.endsWith(".example.com") ||
      parsed.hostname === "example.org"
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function isDownloadSourceActive(source: DownloadSource): boolean {
  return (
    !source.isPlaceholder &&
    source.manualVerificationStatus === "verified" &&
    isValidConfiguredDownloadUrl(source.url)
  );
}

export function getPrimaryDownloadSource(item: ResourceItem): DownloadSource | null {
  const primary = item.downloadLinks.find((link) => link.isPrimary) ?? item.downloadLinks[0];
  return primary ?? null;
}

export function hasAnyActiveDownload(item: ResourceItem): boolean {
  return item.downloadLinks.some(isDownloadSourceActive);
}

export function getResourceHref(section: ResourceSection, slug: string): string {
  return `/${section}/${slug}`;
}

export function getPlatformDisplayList(
  platforms: PlatformKey[],
  locale: Locale
): string {
  const labels: Record<PlatformKey, LocalizedText> = {
    "stock-os": { vi: "Stock OS", en: "Stock OS" },
    "custom-os": { vi: "Custom OS", en: "Custom OS" },
    windows: { vi: "Windows", en: "Windows" },
    macos: { vi: "macOS", en: "macOS" },
    android: { vi: "Android", en: "Android" },
    ios: { vi: "iOS", en: "iOS" },
    linux: { vi: "Linux", en: "Linux" },
    web: { vi: "Web", en: "Web" },
    "cross-platform": { vi: "Đa nền tảng", en: "Cross-platform" },
  };
  return platforms.map((p) => labels[p][locale]).join(", ");
}

export function buildCanonicalUrl(locale: Locale, path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const cleanPath = normalizedPath === "/" ? "" : normalizedPath;
  return `${SITE_CONFIG.siteUrl}/${locale}${cleanPath}`;
}

export function shouldBypassImageOptimization(src: string): boolean {
  const normalized = src.trim().toLowerCase().split("?")[0] ?? "";
  return (
    normalized.endsWith(".svg") ||
    normalized.startsWith("http://") ||
    normalized.startsWith("https://") ||
    normalized.startsWith("data:")
  );
}
