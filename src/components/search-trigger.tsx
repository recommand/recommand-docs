"use client";

import { useSearchContext } from "fumadocs-ui/contexts/search";
import { cn } from "@/lib/cn";

/**
 * A large search field that opens the search dialog. Used in the home hero
 * and on the 404 page; the top bar has its own compact field.
 */
export function SearchTrigger({
  label = "Search guides, endpoints and questions",
  className,
}: {
  label?: string;
  className?: string;
}) {
  const { setOpenSearch, hotKey } = useSearchContext();

  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      className={cn(
        "flex h-control-web-lg w-full items-center gap-[10px] rounded-md bg-background px-4 text-start shadow-[inset_0_0_0_1px_var(--color-line-strong),0_1px_2px_var(--color-shadow-near),0_8px_24px_var(--color-shadow-far)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--color-ring),0_1px_2px_var(--color-shadow-near),0_8px_24px_var(--color-shadow-far)] dark:bg-surface",
        className,
      )}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="7"
          cy="7"
          r="5"
          fill="none"
          stroke="var(--color-muted-foreground)"
          strokeWidth="1.6"
        />
        <path
          d="M11 11 L14.5 14.5"
          stroke="var(--color-muted-foreground)"
          strokeWidth="1.6"
        />
      </svg>
      <span className="grow truncate text-web-body text-muted-foreground">
        {label}
      </span>
      <kbd className="hidden rounded-sm px-1.5 py-0.5 font-mono text-[11px] leading-4 font-medium text-muted-foreground shadow-[inset_0_0_0_1px_var(--color-line)] sm:inline">
        {hotKey.map((k, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: a fixed shortcut, its keys never reorder
          <span key={i}>{k.display}</span>
        ))}
      </kbd>
    </button>
  );
}
