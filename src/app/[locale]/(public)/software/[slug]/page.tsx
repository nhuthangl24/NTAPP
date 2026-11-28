import type { Metadata } from "next";
import { routing } from "@/lib/i18n/routing";
import { resourceRepository } from "@/lib/repositories";
import {
  buildSectionDetailMetadata,
  renderSectionDetailPage,
} from "@/lib/utils/section-pages";
import type { Locale } from "@/types/catalog";

export async function generateStaticParams() {
  const items = await resourceRepository.list({ section: "software" });
  return routing.locales.flatMap((locale) =>
    items.map((item) => ({ locale, slug: item.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  return buildSectionDetailMetadata(
    (locale === "en" ? "en" : "vi") as Locale,
    "software",
    slug
  );
}

export default async function SoftwareDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  return renderSectionDetailPage(
    (locale === "en" ? "en" : "vi") as Locale,
    "software",
    slug
  );
}
