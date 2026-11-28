import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/lib/i18n/navigation";
import { resourceRepository } from "@/lib/repositories";
import { getResourceHref, shouldBypassImageOptimization } from "@/lib/utils";
import type { Locale } from "@/types/catalog";
import type { GuideBlock } from "@/types/guide";
import { CodeBlock } from "./CodeBlock";

interface GuideContentRendererProps {
  blocks: GuideBlock[];
  locale: Locale;
}

export async function GuideContentRenderer({
  blocks,
  locale,
}: GuideContentRendererProps) {
  const tGuides = await getTranslations("guides");

  const resolvedResources = new Map<
    string,
    Awaited<ReturnType<typeof resourceRepository.getBySlug>>
  >();

  await Promise.all(
    blocks
      .filter(
        (block): block is Extract<GuideBlock, { type: "relatedDownload" }> =>
          block.type === "relatedDownload"
      )
      .map(async (block) => {
        const res = await resourceRepository.getBySlug(
          block.section,
          block.resourceSlug
        );
        resolvedResources.set(`${block.section}:${block.resourceSlug}`, res);
      })
  );

  return (
    <div className="space-y-5">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "heading":
            return block.level === 2 ? (
              <h2
                key={`${block.id}-${idx}`}
                id={block.id}
                className="scroll-mt-24 pt-6 text-xl font-bold tracking-tight text-ink"
              >
                {block.text}
              </h2>
            ) : (
              <h3
                key={`${block.id}-${idx}`}
                id={block.id}
                className="scroll-mt-24 pt-4 text-lg font-semibold text-ink"
              >
                {block.text}
              </h3>
            );

          case "paragraph":
            return (
              <p
                key={`p-${idx}`}
                className="text-sm leading-7 text-ink/85"
              >
                {block.text}
              </p>
            );

          case "steps":
            return (
              <ol
                key={`steps-${idx}`}
                className="divide-y divide-hairline border-t border-b border-hairline"
              >
                {block.items.map((step) => (
                  <li
                    key={step.number}
                    className="flex items-start gap-4 py-3.5 text-sm"
                  >
                    <span className="font-mono text-xs font-semibold text-accent-text">
                      {step.number}
                    </span>
                    <span className="text-ink">{step.text}</span>
                  </li>
                ))}
              </ol>
            );

          case "list":
            return block.ordered ? (
              <ol
                key={`list-${idx}`}
                className="list-decimal space-y-2 pl-5 text-sm text-ink/85"
              >
                {block.items.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ol>
            ) : (
              <ul
                key={`list-${idx}`}
                className="list-disc space-y-2 pl-5 text-sm text-ink/85"
              >
                {block.items.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            );

          case "code":
            return (
              <CodeBlock
                key={`code-${idx}`}
                code={block.code}
                language={block.language}
                filename={block.filename}
              />
            );

          case "note":
            return (
              <div
                key={`note-${idx}`}
                className="border border-hairline bg-surface px-4 py-3 text-xs leading-relaxed text-ink/85"
              >
                {block.title ? (
                  <p className="mb-1 font-semibold text-ink">{block.title}</p>
                ) : null}
                <p>{block.text}</p>
              </div>
            );

          case "warning":
            return (
              <div
                key={`warn-${idx}`}
                className="border border-amber-border bg-amber-bg px-4 py-3 text-xs leading-relaxed text-amber-text"
              >
                {block.title ? (
                  <p className="mb-1 font-semibold">{block.title}</p>
                ) : null}
                <p>{block.text}</p>
              </div>
            );

          case "image":
            return (
              <figure key={`img-${idx}`} className="my-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-media">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    unoptimized={shouldBypassImageOptimization(block.src)}
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover"
                  />
                </div>
                {block.caption ? (
                  <figcaption className="mt-2 font-mono text-[11px] text-ink-muted">
                    {block.caption}
                  </figcaption>
                ) : null}
              </figure>
            );

          case "relatedDownload": {
            const res = resolvedResources.get(
              `${block.section}:${block.resourceSlug}`
            );
            if (!res) return null;
            return (
              <Link
                key={`rel-${idx}`}
                href={getResourceHref(res.section, res.slug)}
                className="group flex items-center justify-between gap-4 border border-hairline bg-surface px-4 py-3.5 transition-colors hover:border-strong"
              >
                <div>
                  <span className="text-sm font-medium text-ink">
                    {res.title} · v{res.version}
                  </span>
                  <span className="ml-2 font-mono text-xs text-ink-muted">
                    ({res.platformLabel[locale]})
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-accent-text">
                  {tGuides("viewAction")}
                </span>
              </Link>
            );
          }
        }
      })}
    </div>
  );
}
