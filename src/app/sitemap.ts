import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { guideRepository, resourceRepository } from "@/lib/repositories";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [resources, guides] = await Promise.all([
    resourceRepository.list(),
    guideRepository.list(),
  ]);

  const staticPaths = [
    "",
    "/software",
    "/tools",
    "/games",
    "/guides",
    "/about",
    "/search",
    "/legal/terms",
    "/legal/privacy",
    "/legal/disclaimer",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of SITE_CONFIG.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${SITE_CONFIG.siteUrl}/${locale}${path}`,
        lastModified: new Date("2026-11-28"),
        changeFrequency: path === "" ? "daily" : "weekly",
        priority: path === "" ? 1 : 0.8,
      });
    }

    for (const item of resources) {
      entries.push({
        url: `${SITE_CONFIG.siteUrl}/${locale}/${item.section}/${item.slug}`,
        lastModified: new Date(item.lastUpdated),
        changeFrequency: "weekly",
        priority: item.featured ? 0.9 : 0.7,
      });
    }

    for (const guide of guides) {
      entries.push({
        url: `${SITE_CONFIG.siteUrl}/${locale}/guides/${guide.slug}`,
        lastModified: new Date(guide.updatedAt),
        changeFrequency: "monthly",
        priority: guide.featured ? 0.85 : 0.7,
      });
    }
  }

  return entries;
}
