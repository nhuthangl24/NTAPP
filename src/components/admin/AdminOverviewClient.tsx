import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/lib/i18n/navigation";
import type {
  AdminActivityItem,
  AdminMaintenanceItem,
  AdminSummaryStats,
} from "@/types/admin";
import type { Locale } from "@/types/catalog";

interface AdminOverviewClientProps {
  stats: AdminSummaryStats;
  maintenance: AdminMaintenanceItem[];
  activities: AdminActivityItem[];
  locale: Locale;
}

export async function AdminOverviewClient({
  stats,
  maintenance,
  activities,
  locale,
}: AdminOverviewClientProps) {
  const t = await getTranslations("admin.overview");

  return (
    <div className="space-y-8">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="border border-hairline bg-surface p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            {t("totalResources")}
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-ink">
            {stats.totalResources}
          </p>
          <p className="mt-2 text-xs text-ink-muted">{t("totalResourcesNote")}</p>
        </div>

        <div className="border border-hairline bg-surface p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            {t("totalGuides")}
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-ink">
            {stats.totalGuides}
          </p>
          <p className="mt-2 text-xs text-ink-muted">
            {t("draftCount", { count: stats.draftGuides })}
          </p>
        </div>

        <div className="border border-hairline bg-surface p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            {t("missingEn")}
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-ink">
            {stats.missingEnTranslations}
          </p>
          <p className="mt-2 text-xs text-ink-muted">{t("needAddition")}</p>
        </div>

        <div className="border border-hairline bg-surface p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            {t("placeholderLinks")}
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-ink">
            {stats.placeholderDownloadCount}
          </p>
          <p className="mt-2 text-xs text-ink-muted">{t("notConfigured")}</p>
        </div>
      </div>

      {/* Maintenance & Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_1fr]">
        {/* Needs Attention */}
        <section className="border border-hairline bg-surface p-5">
          <h2 className="text-base font-bold text-ink">
            {t("maintenanceHeading")}
          </h2>
          <div className="mt-4 divide-y divide-hairline">
            {maintenance.length > 0 ? (
              maintenance.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                >
                  <p className="text-xs text-ink">{item.title[locale]}</p>
                  <div className="flex items-center gap-2.5">
                    <Badge variant={item.badgeTone === "amber" ? "amber" : "default"}>
                      {item.badge[locale]}
                    </Badge>
                    <Link
                      href={
                        item.targetType === "resource"
                          ? `/admin/resources/${item.targetSlug}`
                          : "/admin/guides"
                      }
                      className="border border-hairline bg-media px-2.5 py-1 text-xs text-ink transition-colors hover:border-accent-border hover:text-accent-text"
                    >
                      {t("handleAction")}
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-4 text-xs text-accent-text">{t("allClean")}</p>
            )}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="border border-hairline bg-surface p-5">
          <h2 className="text-base font-bold text-ink">
            {t("recentActivity")}
          </h2>
          <div className="mt-4 divide-y divide-hairline">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between gap-3 py-3.5 text-xs"
              >
                <span className="text-ink/85">{activity.title[locale]}</span>
                <span className="font-mono text-ink-muted">
                  {activity.dateLabel}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/admin/resources/nt-theme"
            className="mt-5 inline-flex bg-accent px-4 py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            {t("addResource")}
          </Link>
        </section>
      </div>
    </div>
  );
}
