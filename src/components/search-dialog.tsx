"use client";

import { useDocsSearch } from "fumadocs-core/search/client";
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogListItem,
  SearchDialogOverlay,
  type SearchItemType,
} from "fumadocs-ui/components/dialog/search";
import { useI18n } from "fumadocs-ui/contexts/i18n";
import type { SharedProps } from "fumadocs-ui/contexts/search";
import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";

/*
 * The search dialog (Paper: "D10 · Search · ⌘K open", "M04 · Search ·
 * mobile"). Results come from the docs search index; this component groups
 * them by section, in a fixed order, and lets the reader narrow them to one
 * section.
 */

type SectionKey = "guide" | "reference" | "integration" | "faq" | "changelog";

const sections: { key: SectionKey; label: string }[] = [
  { key: "guide", label: "Guides" },
  { key: "reference", label: "API reference" },
  { key: "integration", label: "Integrations" },
  { key: "faq", label: "FAQ" },
  { key: "changelog", label: "Changelog" },
];

const sectionOrder = new Map(sections.map((section, i) => [section.key, i]));

function sectionOf(item: SearchItemType): SectionKey {
  if (item.type === "action") return "guide";
  const url = item.url;
  if (url.startsWith("/reference")) return "reference";
  if (url.startsWith("/integrations")) return "integration";
  if (url.startsWith("/faq")) return "faq";
  if (url.startsWith("/changelog")) return "changelog";
  return "guide";
}

function isModel(item: SearchItemType) {
  return item.type === "page" && item.url.startsWith("/reference/models/");
}

export default function StructuredSearchDialog(props: SharedProps) {
  const { locale } = useI18n();
  const { search, setSearch, query } = useDocsSearch({
    type: "fetch",
    locale,
  });
  const [filter, setFilter] = useState<SectionKey | "all">("all");

  const results = query.data !== "empty" ? query.data : null;

  // Group by section in a fixed order. The sort is stable, so a page keeps
  // its headings and text matches right below it.
  const items = useMemo(() => {
    if (!results) return null;
    return results
      .filter((item) => filter === "all" || sectionOf(item) === filter)
      .sort(
        (a, b) =>
          (sectionOrder.get(sectionOf(a)) ?? 0) -
          (sectionOrder.get(sectionOf(b)) ?? 0),
      );
  }, [results, filter]);

  return (
    <SearchDialog
      search={search}
      onSearchChange={setSearch}
      isLoading={query.isLoading}
      {...props}
    >
      <SearchDialogOverlay className="bg-scrim backdrop-blur-none" />
      <SearchDialogContent
        className={cn(
          "max-w-[640px] rounded-xl border-0 bg-popover shadow-[0_0_0_1px_var(--color-shadow-ring),0_24px_64px_var(--color-shadow-overlay)] md:top-[calc(50%-260px)]",
          "*:border-line",
          // Full screen on phones.
          "max-sm:inset-0 max-sm:top-0 max-sm:left-0 max-sm:flex max-sm:h-dvh max-sm:w-full max-sm:max-w-none max-sm:translate-x-0 max-sm:flex-col max-sm:rounded-none",
          "max-sm:[&_#fd-search-list]:max-h-[calc(100dvh-170px)]",
        )}
      >
        <SearchDialogHeader className="h-control-web-lg gap-3 px-5 py-0">
          <SearchDialogIcon className="size-[17px] text-ink" />
          <SearchDialogInput className="text-web-body text-ink placeholder:text-muted-foreground" />
          <SearchDialogClose className="h-auto rounded-sm px-1.5 py-0.5 font-mono text-[11px] leading-4 text-muted-foreground shadow-[inset_0_0_0_1px_var(--color-line)] max-sm:font-sans max-sm:text-web-label max-sm:border-0 max-sm:text-primary max-sm:shadow-none">
            <span className="max-sm:hidden">Esc</span>
            <span className="sm:hidden">Cancel</span>
          </SearchDialogClose>
        </SearchDialogHeader>

        <div
          role="toolbar"
          aria-label="Filter results"
          className="flex gap-1.5 overflow-x-auto px-5 py-3 [scrollbar-width:none]"
        >
          {[{ key: "all" as const, label: "All" }, ...sections].map((chip) => {
            const active = filter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(chip.key)}
                className={cn(
                  "shrink-0 rounded-full px-2.5 py-[3px] text-[13px] leading-[18px] transition-colors",
                  active
                    ? "bg-primary font-medium text-primary-foreground"
                    : "text-body shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-hover",
                )}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        <SearchDialogList
          className="max-sm:grow"
          items={items}
          Empty={() => (
            <div
              role="status"
              className="py-12 text-center text-web-label font-normal text-muted-foreground"
            >
              No results. Try another word, or search all sections.
            </div>
          )}
          Item={({ item, onClick }) => {
            const index = items?.findIndex((entry) => entry.id === item.id);
            const previous =
              index !== undefined && index > 0 ? items?.[index - 1] : undefined;
            const showSection =
              !previous || sectionOf(previous) !== sectionOf(item);
            const label = sections.find(
              (section) => section.key === sectionOf(item),
            )?.label;

            return (
              <>
                {showSection ? (
                  <div className="px-3 pt-3.5 pb-1.5 text-web-eyebrow tracking-eyebrow text-muted-foreground uppercase first:pt-2">
                    {label}
                  </div>
                ) : null}
                <SearchDialogListItem
                  item={item}
                  onClick={onClick}
                  className={cn(
                    "rounded-md px-3 py-2.5 aria-selected:bg-active aria-selected:text-ink",
                    item.type === "text"
                      ? "py-2 text-[13px] leading-5 text-muted-foreground aria-selected:text-body [&>div:last-child]:text-muted-foreground"
                      : item.type === "heading"
                        ? "py-2 text-[14px] leading-5 font-medium text-ink"
                        : "text-[15px] leading-5 font-semibold text-ink",
                    "[&_mark]:bg-transparent [&_mark]:text-primary [&_mark]:underline [&_mark]:decoration-1 [&_mark]:underline-offset-2",
                  )}
                >
                  {isModel(item) && item.type !== "action" ? (
                    <span className="flex items-center gap-2.5">
                      <span className="w-12 shrink-0 rounded-sm bg-surface py-px text-center font-mono text-[11px] leading-4 font-semibold text-body shadow-[inset_0_0_0_1px_var(--color-line)]">
                        MODEL
                      </span>
                      <span className="min-w-0 font-semibold">
                        {item.content}
                      </span>
                    </span>
                  ) : undefined}
                </SearchDialogListItem>
              </>
            );
          }}
        />

        <SearchDialogFooter className="flex gap-4 bg-transparent px-5 pt-3 pb-3.5 text-[12px] leading-4 text-muted-foreground max-sm:hidden">
          <span>↑↓ to move</span>
          <span>↵ to open</span>
          <span>Esc to close</span>
        </SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  );
}
