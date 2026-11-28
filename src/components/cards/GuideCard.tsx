import { useTranslations } from "next-intl";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Link } from "@/lib/i18n/navigation";
import { formatShortDate } from "@/lib/utils";
import type { Locale } from "@/types/catalog";
import type { GuideItem } from "@/types/guide";

interface GuideCardProps {
  guide: GuideItem;
  locale: Locale;
}

export function GuideCard({ guide, locale }: GuideCardProps) {
  const tGuides = useTranslations("guides");

  return (
    <Link href={`/guides/${guide.slug}`} className="group block">
      <MediaFrame
        src={guide.thumbnail.src}
        alt={guide.thumbnail.alt[locale]}
        aspectClassName="aspect-[16/9]"
        className="border border-transparent transition-colors group-hover:border-strong"
      />
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-text">
        {tGuides(`categories.${guide.category}`)}
      </p>
      <h3 className="mt-1.5 text-base font-semibold leading-snug text-ink transition-colors group-hover:text-accent-text">
        {guide.title[locale]}
      </h3>
      <p className="mt-1.5 font-mono text-xs text-ink-muted">
        {tGuides("minRead", { minutes: guide.readingTime })} ·{" "}
        {formatShortDate(guide.publishedAt, locale)}
      </p>
    </Link>
  );
}
