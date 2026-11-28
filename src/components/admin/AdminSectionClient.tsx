import { getTranslations } from "next-intl/server";
import { AdminGuidesClient } from "@/components/admin/AdminGuidesClient";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/lib/i18n/navigation";
import { hasAnyActiveDownload } from "@/lib/utils";
import type { Locale, ResourceItem } from "@/types/catalog";
import type { GuideItem } from "@/types/guide";

interface AdminSectionClientProps {
  section: string;
  resources: ResourceItem[];
  guides: GuideItem[];
  locale: Locale;
}

export async function AdminSectionClient({
  section,
  resources,
  guides,
  locale,
}: AdminSectionClientProps) {
  const tAdmin = await getTranslations("admin");

  if (section === "guides") {
    return <AdminGuidesClient guides={guides} locale={locale} />;
  }

  if (section === "translations") {
    return (
      <div className="space-y-4">
        <div className="divide-y divide-hairline border border-hairline bg-surface">
          {resources.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 text-xs"
            >
              <div>
                <p className="font-semibold text-ink">{item.title}</p>
                <p className="mt-0.5 text-ink-muted">{item.description[locale]}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={item.translations.vi.complete ? "lime" : "amber"}>
                  VI
                </Badge>
                <Badge variant={item.translations.en.complete ? "lime" : "amber"}>
                  EN
                </Badge>
                <Link
                  href={`/admin/resources/${item.slug}`}
                  className="border border-hairline bg-media px-2.5 py-1 text-xs hover:border-accent-border"
                >
                  {tAdmin("overview.handleAction")}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === "downloads") {
    return (
      <div className="divide-y divide-hairline border border-hairline bg-surface">
        {resources.map((item) => {
          const active = hasAnyActiveDownload(item);
          return (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 text-xs"
            >
              <div>
                <p className="font-semibold text-ink">
                  {item.title} · v{item.version}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                  {item.downloadLinks[0]?.url ?? tAdmin("edit.sourceEmpty")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={active ? "lime" : "amber"}>
                  {active
                    ? tAdmin("resources.statusConfigured")
                    : tAdmin("resources.statusPlaceholder")}
                </Badge>
                <Link
                  href={`/admin/resources/${item.slug}`}
                  className="border border-hairline bg-media px-2.5 py-1 text-xs hover:border-accent-border"
                >
                  {tAdmin("overview.handleAction")}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="border border-hairline bg-surface p-6 text-sm text-ink-muted">
      <p className="font-semibold text-ink">{tAdmin(`nav.${section}`)}</p>
      <p className="mt-2 text-xs leading-relaxed">{tAdmin("demoBanner")}</p>
      <p className="mt-3 font-mono text-[11px] text-ink-muted">{tAdmin("authHint")}</p>
    </div>
  );
}
