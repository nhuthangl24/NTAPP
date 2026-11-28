import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { buildCanonicalUrl } from "@/lib/utils";
import type { Locale } from "@/types/catalog";

interface PageMetadataOptions {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
}

export function createPageMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
}: PageMetadataOptions): Metadata {
  const canonical = buildCanonicalUrl(locale, path);
  const viUrl = buildCanonicalUrl("vi", path);
  const enUrl = buildCanonicalUrl("en", path);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        vi: viUrl,
        en: enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_CONFIG.brandHeader,
      locale: locale === "vi" ? "vi_VN" : "en_US",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
