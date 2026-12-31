import Link from "next/link";
import { Fragment } from "react";

/** Quiet breadcrumb above a page title. The last item is the current page. */
export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <Fragment key={item.label}>
          {i > 0 && (
            <span
              aria-hidden
              className="text-web-caption text-muted-foreground"
            >
              /
            </span>
          )}
          {item.href ? (
            <Link
              href={item.href}
              className="text-web-caption text-muted-foreground transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-web-caption text-muted-foreground">
              {item.label}
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
