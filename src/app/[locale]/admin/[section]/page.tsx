import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminSectionClient } from "@/components/admin/AdminSectionClient";
import { guideRepository, resourceRepository } from "@/lib/repositories";
import type { Locale } from "@/types/catalog";

export const dynamic = "force-dynamic";

const ALLOWED_SECTIONS = new Set([
  "guides",
  "categories",
  "translations",
  "downloads",
  "settings",
]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}): Promise<Metadata> {
  const { locale, section } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  if (!ALLOWED_SECTIONS.has(section)) return { title: "404 · Admin" };
  const t = await getTranslations({ locale: loc, namespace: "admin.nav" });
  return {
    title: `${t(section)} · Admin`,
  };
}

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}) {
  const { locale, section } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  if (!ALLOWED_SECTIONS.has(section)) {
    notFound();
  }

  const [resources, guides] = await Promise.all([
    resourceRepository.list({ includeDrafts: true }),
    guideRepository.list({ includeDrafts: true }),
  ]);

  return (
    <AdminSectionClient
      section={section}
      resources={resources}
      guides={guides}
      locale={loc}
    />
  );
}
