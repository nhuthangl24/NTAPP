import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminEditClient } from "@/components/admin/AdminEditClient";
import type { Locale } from "@/types/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  const t = await getTranslations({ locale: loc, namespace: "admin.edit" });
  return {
    title: `${t("createHeading")} · Admin`,
  };
}

export default async function AdminNewResourcePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale === "en" ? "en" : "vi") as Locale;
  setRequestLocale(loc);

  return <AdminEditClient locale={loc} mode="create" />;
}
