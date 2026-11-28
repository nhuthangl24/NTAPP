import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Link } from "@/lib/i18n/navigation";
import { getResourceHref } from "@/lib/utils";
import type { Locale, ResourceItem } from "@/types/catalog";

interface FeaturedBentoGridProps {
  items: ResourceItem[];
  locale: Locale;
}

export function FeaturedBentoGrid({ items, locale }: FeaturedBentoGridProps) {
  const tHome = useTranslations("home");
  const tDetail = useTranslations("detail");
  const tNav = useTranslations("nav");

  const primary = items[0];
  const secondary = items.slice(1, 3);

  if (!primary) return null;

  const sectionLabel = (section: ResourceItem["section"]) => {
    if (section === "software") return tNav("software");
    if (section === "tools") return tNav("tools");
    return tNav("games");
  };

  return (
    <section>
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-ink">
          {tHome("featuredTitle")}
        </h2>
        <Link
          href="/software"
          className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text transition-colors hover:underline"
        >
          {tHome("viewAll")}
        </Link>
      </div>

      {secondary.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.45fr_1fr]">
          {/* Large Featured Card */}
          <Link
            href={getResourceHref(primary.section, primary.slug)}
            className="group block"
          >
            <MediaFrame
              src={primary.thumbnail.src}
              alt={primary.thumbnail.alt[locale]}
              aspectClassName="aspect-[4/3]"
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="mt-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-ink transition-colors group-hover:text-accent-text">
                  {primary.title}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  {primary.description[locale]} · {primary.platformLabel[locale]} · v
                  {primary.version}
                </p>
              </div>
              <Badge className="shrink-0">{tDetail("freeBadge")}</Badge>
            </div>
          </Link>

          {/* Stacked Secondary Cards */}
          <div className="flex flex-col gap-6">
            {secondary.map((item) => (
              <Link
                key={item.id}
                href={getResourceHref(item.section, item.slug)}
                className="group grid grid-cols-[120px_1fr] items-start gap-5 sm:grid-cols-[156px_1fr]"
              >
                <MediaFrame
                  src={item.thumbnail.src}
                  alt={item.thumbnail.alt[locale]}
                  aspectClassName={
                    item.section === "games" ? "aspect-[4/5]" : "aspect-square"
                  }
                  sizes="160px"
                />
                <div className="min-w-0 pt-0.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent-text">
                    {sectionLabel(item.section)}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-ink transition-colors group-hover:text-accent-text">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {item.description[locale]} · {item.platformLabel[locale]} · v
                    {item.version}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <Link
          href={getResourceHref(primary.section, primary.slug)}
          className="group grid grid-cols-1 items-center gap-8 border border-hairline bg-sidebar p-5 transition-colors hover:border-strong sm:p-6 lg:grid-cols-[1.35fr_1fr]"
        >
          <MediaFrame
            src={primary.thumbnail.src}
            alt={primary.thumbnail.alt[locale]}
            aspectClassName="aspect-[4/3]"
            priority
            sizes="(max-width: 1024px) 100vw, 680px"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent-text">
                {sectionLabel(primary.section)}
              </p>
              <Badge>{tDetail("freeBadge")}</Badge>
            </div>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent-text">
              {primary.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {primary.description[locale]}
            </p>
            <p className="mt-4 font-mono text-xs text-ink-muted">
              {primary.platformLabel[locale]} · v{primary.version} · {primary.fileSize}
            </p>
          </div>
        </Link>
      )}
    </section>
  );
}
