"use client";

import { TOCItem } from "fumadocs-core/toc";
import { TOCScrollArea, useTOCItems } from "fumadocs-ui/components/toc";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * "On this page" column of a guide (Paper: D02, right column). Replaces the
 * fumadocs TOC: an uppercase label and plain rows, the section in view in
 * the primary colour. No rail or thumb.
 */
export function GuideToc({
  header,
  footer,
}: {
  header?: ReactNode;
  footer?: ReactNode;
}) {
  const items = useTOCItems();

  if (items.length === 0 && !header && !footer) {
    return (
      <div
        id="nd-toc-placeholder"
        className="hidden xl:layout:[--fd-toc-width:248px]"
      />
    );
  }

  return (
    <div
      id="nd-toc"
      className="sticky top-(--fd-docs-row-1) flex h-[calc(var(--fd-docs-height)-var(--fd-docs-row-1))] w-(--fd-toc-width) flex-col gap-6 pt-12 ps-2 pe-6 pb-4 [grid-area:toc] max-xl:hidden xl:layout:[--fd-toc-width:248px]"
    >
      {header}
      {items.length > 0 && (
        <nav aria-labelledby="toc-title" className="flex min-h-0 flex-col">
          <p
            id="toc-title"
            className="pb-2 text-web-eyebrow tracking-[0.08em] text-muted-foreground uppercase"
          >
            On this page
          </p>
          <TOCScrollArea className="min-h-0">
            <div className="flex flex-col gap-0.5">
              {items.map((item) => (
                <TOCItem
                  key={item.url}
                  href={item.url}
                  className={cn(
                    "py-1 text-[13px] leading-5 text-body transition-colors wrap-anywhere hover:text-ink",
                    "data-[active=true]:font-semibold data-[active=true]:text-primary",
                    item.depth > 2 && "ps-3",
                    item.depth > 3 && "ps-6",
                  )}
                >
                  {item.title}
                </TOCItem>
              ))}
            </div>
          </TOCScrollArea>
        </nav>
      )}
      {footer}
    </div>
  );
}
