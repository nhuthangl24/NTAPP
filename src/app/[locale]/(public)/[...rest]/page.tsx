import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

export async function generateMetadata() {
  notFound();
}

export default async function CatchAllNotFoundPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  notFound();
}
