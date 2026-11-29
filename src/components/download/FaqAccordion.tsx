"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { RichText } from "@/components/ui/RichText";
import type { FaqItem, Locale } from "@/types/catalog";

interface FaqAccordionProps {
  items: FaqItem[];
  locale: Locale;
}

export function FaqAccordion({ items, locale }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (items.length === 0) return null;

  return (
    <div className="divide-y divide-hairline border-t border-b border-hairline">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question[locale]}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-ink transition-colors hover:text-accent-text"
            >
              <span>{item.question[locale]}</span>
              {isOpen ? (
                <Minus className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              )}
            </button>
            {isOpen ? (
              <div className="pb-4 text-sm leading-relaxed text-ink-muted">
                <RichText text={item.answer[locale]} />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
