import { CheckCircle2, Download, ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { GuideCard } from "@/components/cards/GuideCard";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { DownloadSidebar } from "@/components/download/DownloadSidebar";
import { FaqAccordion } from "@/components/download/FaqAccordion";
import { ScreenshotGallery } from "@/components/download/ScreenshotGallery";
import { SupportAuthorCard } from "@/components/download/SupportAuthorCard";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/lib/i18n/navigation";
import { isDownloadSourceActive } from "@/lib/utils";
import type { Locale, ResourceItem } from "@/types/catalog";
import type { GuideItem } from "@/types/guide";

interface ResourceDetailViewProps {
  item: ResourceItem;
  relatedResources: ResourceItem[];
  relatedGuides: GuideItem[];
  locale: Locale;
}

export async function ResourceDetailView({
  item,
  relatedResources,
  relatedGuides,
  locale,
}: ResourceDetailViewProps) {
  const tDetail = await getTranslations("detail");
  const tCategories = await getTranslations("categories");
  const tPlatforms = await getTranslations("platforms");

  const sectionLabel = tDetail(item.section);
  const firstPlatform = item.platform[0];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <Breadcrumb
        items={[
          { label: tDetail("home"), href: "/" },
          { label: sectionLabel, href: `/${item.section}` },
          ...(firstPlatform
            ? [
                {
                  label: tPlatforms(firstPlatform),
                  href: `/${item.section}?platform=${firstPlatform}`,
                },
              ]
            : []),
          { label: item.title },
        ]}
      />

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_320px] lg:gap-12">
        {/* Main Content Column */}
        <div className="min-w-0">
          {/* Hero Title Block */}
          <div className="flex items-start gap-5">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center bg-accent font-mono text-lg font-bold text-accent-ink"
              aria-hidden="true"
            >
              {item.title.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
                {item.title}
              </h1>
              <p className="mt-1 text-sm text-ink-muted">
                {item.description[locale]}
              </p>
            </div>
          </div>

          {/* Badges Row */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Link
              href={`/${item.section}?category=${item.category}`}
              className="inline-flex"
            >
              <Badge>{tCategories(item.category)}</Badge>
            </Link>
            {item.platform.map((plat) => (
              <Link
                key={plat}
                href={`/${item.section}?platform=${plat}`}
                className="inline-flex"
              >
                <Badge>{tPlatforms(plat)}</Badge>
              </Link>
            ))}
            <Badge variant="lime">{tDetail("freeBadge")}</Badge>
          </div>

          {/* Screenshots Gallery */}
          <div className="mt-6">
            <ScreenshotGallery screenshots={item.screenshots} locale={locale} />
          </div>

          {/* About & Features */}
          <section className="mt-12">
            <h2 className="text-xl font-bold tracking-tight text-ink">
              {tDetail("aboutHeading")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {item.content[locale]}
            </p>

            {item.features.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {item.features.map((feature) => (
                  <div
                    key={feature.title[locale]}
                    className="border border-hairline bg-surface p-4"
                  >
                    <h3 className="text-sm font-semibold text-ink">
                      {feature.title[locale]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {feature.description[locale]}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </section>

          {/* System Requirements */}
          <section className="mt-12">
            <h2 className="text-xl font-bold tracking-tight text-ink">
              {tDetail("requirementsHeading")}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-hairline bg-surface p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent-text">
                  {tDetail("minimumSpec")}
                </p>
                <dl className="mt-3 space-y-2 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-muted">{tDetail("specOs")}</dt>
                    <dd className="text-right text-ink">
                      {item.systemRequirements.minimum.os[locale]}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-muted">{tDetail("specCpu")}</dt>
                    <dd className="text-right font-mono text-ink">
                      {item.systemRequirements.minimum.processor}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-muted">{tDetail("specRam")}</dt>
                    <dd className="text-right font-mono text-ink">
                      {item.systemRequirements.minimum.memory}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-muted">{tDetail("specStorage")}</dt>
                    <dd className="text-right font-mono text-ink">
                      {item.systemRequirements.minimum.storage}
                    </dd>
                  </div>
                </dl>
              </div>

              {item.systemRequirements.recommended ? (
                <div className="border border-hairline bg-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {tDetail("recommendedSpec")}
                  </p>
                  <dl className="mt-3 space-y-2 text-xs">
                    <div className="flex justify-between gap-3">
                      <dt className="text-ink-muted">{tDetail("specOs")}</dt>
                      <dd className="text-right text-ink">
                        {item.systemRequirements.recommended.os[locale]}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-ink-muted">{tDetail("specCpu")}</dt>
                      <dd className="text-right font-mono text-ink">
                        {item.systemRequirements.recommended.processor}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-ink-muted">{tDetail("specRam")}</dt>
                      <dd className="text-right font-mono text-ink">
                        {item.systemRequirements.recommended.memory}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-ink-muted">{tDetail("specStorage")}</dt>
                      <dd className="text-right font-mono text-ink">
                        {item.systemRequirements.recommended.storage}
                      </dd>
                    </div>
                  </dl>
                </div>
              ) : null}
            </div>
          </section>

          {/* Release Files & Sources */}
          {item.downloadLinks.length > 0 ? (
            <section className="mt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-bold tracking-tight text-ink">
                  {tDetail("sourceFilesHeading")}
                </h2>
                <span className="font-mono text-[11px] text-ink-muted">
                  v{item.version} · {item.fileSize}
                </span>
              </div>

              <div className="mt-4 divide-y divide-hairline border border-hairline bg-surface">
                {item.downloadLinks.map((source) => {
                  const active = isDownloadSourceActive(source);
                  const isZipOrBin = Boolean(source.fileName);
                  return (
                    <div
                      key={source.id}
                      className="flex flex-wrap items-center justify-between gap-4 p-4"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-ink">
                            {source.label[locale]}
                          </span>
                          {source.isPrimary ? (
                            <Badge variant="lime">
                              {tDetail("primarySourceTag")}
                            </Badge>
                          ) : null}
                          {active ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-accent-text"
                              aria-hidden="true"
                            />
                          ) : null}
                        </div>
                        {source.fileName ? (
                          <p className="mt-1 truncate font-mono text-xs text-ink-muted">
                            {source.fileName}
                          </p>
                        ) : source.url ? (
                          <p className="mt-1 truncate font-mono text-xs text-ink-muted">
                            {source.url}
                          </p>
                        ) : null}
                      </div>

                      {active && source.url ? (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            source.isPrimary
                              ? "inline-flex shrink-0 items-center gap-1.5 bg-accent px-3.5 py-2 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                              : "inline-flex shrink-0 items-center gap-1.5 border border-hairline bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent-border hover:text-accent-text"
                          }
                        >
                          {isZipOrBin ? (
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {isZipOrBin
                              ? tDetail("downloadFree")
                              : tDetail("openSourcePage")}
                          </span>
                        </a>
                      ) : (
                        <Badge>{tDetail("placeholderTag")}</Badge>
                      )}
                    </div>
                  );
                })}
              </div>

              {relatedGuides[0] ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-hairline bg-canvas px-4 py-3 text-xs">
                  <span className="text-ink-muted">
                    {tDetail("guideCrossLinkPrefix")}
                  </span>
                  <Link
                    href={`/guides/${relatedGuides[0].slug}`}
                    className="font-mono font-semibold text-accent-text hover:underline"
                  >
                    {tDetail("guideCrossLinkBtn")}
                  </Link>
                </div>
              ) : null}
            </section>
          ) : null}

          {/* FAQ */}
          {item.faq.length > 0 ? (
            <section className="mt-12">
              <h2 className="mb-4 text-xl font-bold tracking-tight text-ink">
                {tDetail("faqHeading")}
              </h2>
              <FaqAccordion items={item.faq} locale={locale} />
            </section>
          ) : null}

          {/* Related Guides */}
          {relatedGuides.length > 0 ? (
            <section className="mt-12">
              <h2 className="mb-5 text-xl font-bold tracking-tight text-ink">
                {tDetail("relatedGuidesHeading")}
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {relatedGuides.map((guide) => (
                  <GuideCard key={guide.id} guide={guide} locale={locale} />
                ))}
              </div>
            </section>
          ) : null}

          {/* Related Resources */}
          {relatedResources.length > 0 ? (
            <section className="mt-12">
              <h2 className="mb-5 text-xl font-bold tracking-tight text-ink">
                {tDetail("relatedResourcesHeading")}
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {relatedResources.map((rel) => (
                  <ResourceCard key={rel.id} item={rel} locale={locale} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        {/* Sticky Download & Support Column */}
        <div className="space-y-6 lg:sticky lg:top-24">
          <DownloadSidebar item={item} locale={locale} />
          <SupportAuthorCard
            authorName={item.developer}
            repositoryUrl={
              item.downloadLinks.find((l) => l.url?.includes("github.com/"))
                ?.url?.replace(/\/releases\/.*$/, "")
            }
            variant="compact"
          />
        </div>
      </div>
    </div>
  );
}
