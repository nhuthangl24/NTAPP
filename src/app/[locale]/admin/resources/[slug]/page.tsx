import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { AdminEditClient } from "@/components/admin/AdminEditClient";
import { routing } from "@/lib/i18n/routing";
import { resourceRepository } from "@/lib/repositories";
import type { Locale } from "@/types/catalog";

export async function generateStaticParams() {
  const items = await resourceRepository.list({ includeDrafts: true });
  return routing.locales.flatMap((locale) =>
    items.map((item) => ({ locale, slug: item.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = await resourceRepository.getAnyBySlug(slug);
  return {
    title: resource ? `${resource.title} · Admin` : "404 · Admin",
  };
}

export default async function AdminEditResourcePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  const resource = await resourceRepository.getAnyBySlug(slug);
  if (!resource) {
    notFound();
  }

  return <AdminEditClient resource={resource} locale={loc} />;
}
