import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "lime" | "solidLime" | "amber" | "pill";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default:
    "border border-hairline bg-surface text-ink-muted px-2 py-1 text-[10px] font-mono uppercase tracking-[0.08em]",
  lime:
    "border border-accent-border bg-transparent text-accent-text px-2 py-1 text-[10px] font-mono uppercase tracking-[0.08em]",
  solidLime:
    "bg-accent text-accent-ink px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.08em]",
  amber:
    "border border-amber-border bg-amber-bg text-amber-text px-2 py-1 text-[10px] font-mono uppercase tracking-[0.06em]",
  pill:
    "inline-flex items-center gap-1.5 border border-hairline bg-surface px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.1em] text-accent-text",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center leading-none",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {variant === "pill" && (
        <span
          className="h-1.5 w-1.5 rounded-full bg-accent-text"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
