import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminOverviewClient } from "@/components/admin/AdminOverviewClient";
import { adminRepository } from "@/lib/repositories";
import type { Locale } from "@/types/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  const t = await getTranslations({ locale: loc, namespace: "admin.overview" });
  return {
    title: `${t("title")} · Admin`,
  };
}

export default async function AdminOverviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  const [stats, maintenance, activities] = await Promise.all([
    adminRepository.getSummaryStats(),
    adminRepository.getMaintenanceItems(),
    adminRepository.getRecentActivities(),
  ]);

  return (
    <AdminOverviewClient
      stats={stats}
      maintenance={maintenance}
      activities={activities}
      locale={loc}
    />
  );
}
