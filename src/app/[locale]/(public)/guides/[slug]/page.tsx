import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { GuideArticleView } from "@/components/guides/GuideArticleView";
import { routing } from "@/lib/i18n/routing";
import { guideRepository } from "@/lib/repositories";
import { createPageMetadata } from "@/lib/utils/metadata";
import type { Locale } from "@/types/catalog";

export async function generateStaticParams() {
  const guides = await guideRepository.list();
  return routing.locales.flatMap((locale) =>
    guides.map((guide) => ({ locale, slug: guide.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  const guide = await guideRepository.getBySlug(slug);
  if (!guide) return { title: "404" };

  return createPageMetadata({
    locale: loc,
    path: `/guides/${slug}`,
    title: guide.title[loc],
    description: guide.description[loc],
    type: "article",
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  const guide = await guideRepository.getBySlug(slug);
  if (!guide) {
    notFound();
  }

  const [prevGuide, nextGuide, relatedGuides] = await Promise.all([
    guide.prevGuideSlug
      ? guideRepository.getBySlug(guide.prevGuideSlug)
      : Promise.resolve(null),
    guide.nextGuideSlug
      ? guideRepository.getBySlug(guide.nextGuideSlug)
      : Promise.resolve(null),
    guideRepository.getRelated(guide, 2),
  ]);

  return (
    <GuideArticleView
      guide={guide}
      prevGuide={prevGuide}
      nextGuide={nextGuide}
      relatedGuides={relatedGuides}
      locale={loc}
    />
  );
}
