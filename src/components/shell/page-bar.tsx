"use client";

import type * as PageTree from "fumadocs-core/page-tree";
import { useActiveAnchor, useTOCItems } from "fumadocs-ui/components/toc";
import { useTreeContext, useTreePath } from "fumadocs-ui/contexts/tree";
import { SidebarTrigger } from "fumadocs-ui/layouts/docs/slots/sidebar";
import { ChevronDown, PanelLeft } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * The sticky bar under the top bar on phones and tablets (Paper: M02 "Page
 * bar"). One row instead of fumadocs' two: on the left the page's place in
 * the sidebar, which opens the sidebar drawer on phones; on the right "On
 * this page", which unfolds the headings of the page.
 *
 * Used as the table-of-contents popover slot of a DocsPage. The section
 * layouts hide fumadocs' own phone header, which only held the sidebar
 * button, so every page in those layouts renders this bar.
 *
 * `title` names the page when its sidebar entry is not plain text.
 */
export function PageBar({ title }: { title?: string }) {
  const items = useTOCItems();
  const active = useActiveAnchor();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const where = usePlace();
  const group = where.group;
  // Sidebar names that are not plain text, such as API endpoints with their
  // method label, fall back to the page title.
  const page = where.page || title || "";

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [open]);

  const place = (
    <span className="flex min-w-0 items-center gap-1.5 text-[14px] leading-5">
      {group && (
        <>
          <span className="min-w-0 truncate text-muted-foreground">
            {group}
          </span>
          <span aria-hidden className="text-muted-foreground">
            /
          </span>
        </>
      )}
      <span className="max-w-[75%] shrink-0 truncate font-medium text-ink">
        {page}
      </span>
    </span>
  );

  return (
    <div
      ref={ref}
      data-page-bar=""
      className="sticky top-(--fd-docs-row-2) z-10 [grid-area:toc-popover] h-(--fd-toc-popover-height) xl:hidden max-xl:layout:[--fd-toc-popover-height:44px]"
    >
      <div
        className={cn(
          "border-b border-line bg-background",
          open && "shadow-[0_12px_24px_-12px_var(--shadow-far)]",
        )}
      >
        <div className="flex h-11 items-center gap-3 px-4 md:px-6">
          <SidebarTrigger className="-ms-2 flex min-w-0 grow items-center gap-2 rounded-md px-2 py-1.5 text-start hover:bg-hover md:hidden">
            <PanelLeft
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground"
            />
            {place}
          </SidebarTrigger>
          <div className="hidden min-w-0 grow md:flex">{place}</div>

          {items.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="flex h-8 shrink-0 items-center gap-1.5 rounded-md px-3 text-[13px] leading-[18px] font-medium text-body shadow-[inset_0_0_0_1px_var(--line)] hover:text-ink"
            >
              On this page
              <ChevronDown
                aria-hidden
                className={cn(
                  "size-3.5 transition-transform",
                  open && "rotate-180",
                )}
              />
            </button>
          )}
        </div>

        {open && items.length > 0 && (
          <nav
            aria-label="On this page"
            className="max-h-[60dvh] overflow-y-auto border-t border-line px-4 py-3 md:px-6"
          >
            {items.map((item) => {
              const id = item.url.slice(1);
              return (
                <a
                  key={item.url}
                  href={item.url}
                  onClick={() => setOpen(false)}
                  style={{ paddingInlineStart: (item.depth - 2) * 12 + 8 }}
                  className={cn(
                    "block rounded-md py-1.5 pe-2 text-[14px] leading-5",
                    id === active
                      ? "font-medium text-primary"
                      : "text-body hover:text-ink",
                  )}
                >
                  {item.title}
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}

/** The sidebar group and page name of the current page. */
function usePlace(): { group?: string; page: string } {
  const { root } = useTreeContext();
  const path = useTreePath();
  const pathname = usePathname();
  const last = path.at(-1);
  const page = typeof last?.name === "string" ? last.name : "";

  let group: string | undefined;
  let current: string | undefined;
  for (const node of root.children) {
    if (node.type === "separator") {
      current = typeof node.name === "string" ? node.name : undefined;
    } else if (contains(node, pathname)) {
      group = current;
      break;
    }
  }
  // Inside a folder (such as Integrations), the folder is the better label.
  const folder = path.find((node) => node.type === "folder");
  if (folder && typeof folder.name === "string" && folder.name !== page) {
    group = folder.name;
  }
  return { group, page };
}

function contains(node: PageTree.Node, url: string): boolean {
  if (node.type === "page") return node.url === url;
  if (node.type === "folder") {
    return (
      node.index?.url === url ||
      node.children.some((child) => contains(child, url))
    );
  }
  return false;
}

/**
 * Header slot for the section layouts: renders nothing. fumadocs' phone
 * header only held the sidebar button, which PageBar now carries.
 */
export function HiddenHeader() {
  return null;
}
