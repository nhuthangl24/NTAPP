import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/lib/i18n/navigation";
import { formatShortDate, hasAnyActiveDownload } from "@/lib/utils";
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
  const tGuides = await getTranslations("guides");

  if (section === "guides") {
    return (
      <div className="space-y-4">
        <div className="overflow-x-auto border border-hairline bg-surface">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-hairline font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                <th className="px-4 py-3.5">{tAdmin("resources.colName")}</th>
                <th className="px-4 py-3.5">{tAdmin("resources.colCategory")}</th>
                <th className="px-4 py-3.5">{tGuides("published")}</th>
                <th className="px-4 py-3.5">{tAdmin("resources.colStatus")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {guides.map((guide) => (
                <tr key={guide.id} className="hover:bg-media">
                  <td className="px-4 py-3.5 font-semibold text-ink">
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="hover:text-accent-text"
                    >
                      {guide.title[locale]}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 text-ink-muted">
                    {tGuides(`categories.${guide.category}`)}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-ink-muted">
                    {formatShortDate(guide.publishedAt, locale)}
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge variant={guide.status === "published" ? "lime" : "default"}>
                      {guide.status === "published"
                        ? tAdmin("resources.statusPublished")
                        : tAdmin("resources.statusDraft")}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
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
    </div>
  );
}
