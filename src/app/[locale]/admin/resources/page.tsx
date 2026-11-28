import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminResourcesClient } from "@/components/admin/AdminResourcesClient";
import { resourceRepository } from "@/lib/repositories";
import type { Locale } from "@/types/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  const t = await getTranslations({ locale: loc, namespace: "admin.resources" });
  return {
    title: `${t("title")} · Admin`,
  };
}

export default async function AdminResourcesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ locale }, resolvedSearch] = await Promise.all([params, searchParams]);
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  const resources = await resourceRepository.list({
    includeDrafts: true,
    sort: "updated",
  });

  return (
    <AdminResourcesClient
      resources={resources}
      locale={loc}
      initialQuery={resolvedSearch.q ?? ""}
    />
  );
}
