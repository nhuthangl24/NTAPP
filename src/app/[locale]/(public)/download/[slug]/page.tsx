import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DownloadVerifyView } from "@/components/download/DownloadVerifyView";
import { routing } from "@/lib/i18n/routing";
import { resourceRepository } from "@/lib/repositories";
import { createPageMetadata } from "@/lib/utils/metadata";
import type { Locale } from "@/types/catalog";

export async function generateStaticParams() {
  const items = await resourceRepository.list();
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
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  const item = await resourceRepository.getAnyBySlug(slug);
  if (!item || item.status !== "published") return { title: "404" };

  const t = await getTranslations({ locale: loc, namespace: "detail" });

  return createPageMetadata({
    locale: loc,
    path: `/download/${slug}`,
    title: `${t("downloadPageTitle")}: ${item.title}`,
    description: item.description[loc],
  });
}

export default async function DownloadResourcePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  const item = await resourceRepository.getAnyBySlug(slug);
  if (!item || item.status !== "published") {
    notFound();
  }

  return <DownloadVerifyView item={item} locale={loc} />;
}
