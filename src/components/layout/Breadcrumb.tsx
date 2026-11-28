import { Fragment } from "react";
import { Link } from "@/lib/i18n/navigation";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <Fragment key={`${item.label}-${idx}`}>
            {idx > 0 ? (
              <span className="text-ink-subtle" aria-hidden="true">
                /
              </span>
            ) : null}
            {isLast || !item.href ? (
              <span className={isLast ? "font-medium text-ink" : "text-ink-muted"}>
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
