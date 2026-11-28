import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Link } from "@/lib/i18n/navigation";
import { getResourceHref } from "@/lib/utils";
import type { Locale, ResourceItem } from "@/types/catalog";

interface ResourceCardProps {
  item: ResourceItem;
  locale: Locale;
}

export function ResourceCard({ item, locale }: ResourceCardProps) {
  const tDetail = useTranslations("detail");

  return (
    <Link
      href={getResourceHref(item.section, item.slug)}
      className="group block focus-visible:outline-accent-text"
    >
      <MediaFrame
        src={item.thumbnail.src}
        alt={item.thumbnail.alt[locale]}
        aspectClassName="aspect-[4/3]"
        className="border border-transparent transition-colors group-hover:border-strong"
      />
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-[15px] font-semibold text-ink transition-colors group-hover:text-accent-text">
            {item.title}
          </h3>
          <p className="mt-0.5 truncate text-xs text-ink-muted">
            {item.platformLabel[locale]} · v{item.version}
          </p>
        </div>
        <Badge className="shrink-0">{tDetail("freeBadge")}</Badge>
      </div>
    </Link>
  );
}
