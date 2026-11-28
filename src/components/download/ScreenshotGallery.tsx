"use client";

import { useState } from "react";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { cn } from "@/lib/utils";
import type { Locale, MediaAsset } from "@/types/catalog";

interface ScreenshotGalleryProps {
  screenshots: MediaAsset[];
  locale: Locale;
}

export function ScreenshotGallery({
  screenshots,
  locale,
}: ScreenshotGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = screenshots[selectedIndex] ?? screenshots[0];

  if (!current) return null;

  return (
    <div>
      <div className="border border-hairline bg-media">
        <MediaFrame
          src={current.src}
          alt={current.alt[locale]}
          aspectClassName="aspect-[4/3]"
          priority
          sizes="(max-width: 1024px) 100vw, 720px"
        />
      </div>
      {current.caption ? (
        <p className="mt-2 font-mono text-[11px] text-ink-muted">
          {current.caption[locale]}
        </p>
      ) : null}

      {screenshots.length > 1 ? (
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {screenshots.map((shot, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={shot.alt[locale]}
                aria-pressed={active}
                className={cn(
                  "overflow-hidden border bg-media transition-colors",
                  active
                    ? "border-accent-text"
                    : "border-hairline hover:border-strong"
                )}
              >
                <MediaFrame
                  src={shot.src}
                  alt={shot.alt[locale]}
                  aspectClassName="aspect-[4/3]"
                  sizes="140px"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
