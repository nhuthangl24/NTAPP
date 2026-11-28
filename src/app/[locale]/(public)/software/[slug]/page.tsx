import type { Metadata } from "next";
import {
  buildSectionDetailMetadata,
  renderSectionDetailPage,
} from "@/lib/utils/section-pages";
import type { Locale } from "@/types/catalog";

export const dynamic = "force-dynamic";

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
