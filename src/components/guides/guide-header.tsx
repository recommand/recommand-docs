import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Top of a guide (Paper: D02): breadcrumb, title, lede, then a meta line with
 * the page actions on a hairline. Sits on the brand field the layout draws.
 */
export function GuideHeader({
  section,
  title,
  description,
  meta,
  actions,
}: {
  section?: string;
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-6">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-[13px] leading-5 text-muted-foreground max-xl:hidden"
      >
        <Link href="/docs" className="hover:text-ink">
          Guides
        </Link>
        {section && (
          <>
            <span aria-hidden>/</span>
            <span>{section}</span>
          </>
        )}
      </nav>
      <div className="flex flex-col gap-3">
        <h1 className="text-[34px] leading-[40px] font-semibold tracking-[-0.03em] text-ink text-balance sm:text-web-h1">
          {title}
        </h1>
        {description && (
          <p className="text-web-intro text-body sm:text-web-lede">
            {description}
          </p>
        )}
      </div>
      {(meta || actions) && (
        <div className="flex flex-wrap items-center gap-3 border-b border-line pb-5">
          {meta && (
            <span className="text-[13px] leading-5 text-muted-foreground">
              {meta}
            </span>
          )}
          <span className="grow" />
          {actions}
        </div>
      )}
    </header>
  );
}

/** Reading time from the page's text, at a calm 200 words a minute. */
export function readingTime(texts: string[]): string {
  const words = texts.join(" ").split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
