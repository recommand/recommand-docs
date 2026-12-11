"use client";

import { useCopyButton } from "fumadocs-ui/utils/use-copy-button";
import { cn } from "@/lib/cn";

/** A single value in mono with a copy button, such as the base URL. */
export function CopyField({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const [checked, onCopy] = useCopyButton(() =>
    navigator.clipboard.writeText(value),
  );
  return (
    <div
      className={cn(
        "flex h-control-web items-center gap-2 rounded-md bg-surface ps-3 pe-1 shadow-[inset_0_0_0_1px_var(--line)]",
        className,
      )}
    >
      <code className="min-w-0 grow truncate font-mono text-[13px] leading-5 text-ink">
        {value}
      </code>
      <button
        type="button"
        onClick={onCopy}
        className="h-7 shrink-0 rounded-sm px-2.5 text-[13px] leading-5 text-muted-foreground transition-colors hover:bg-hover hover:text-ink"
      >
        {checked ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

/** Copy button for the dark sample panels. */
export function CopyCode({ code }: { code: string }) {
  const [checked, onCopy] = useCopyButton(() =>
    navigator.clipboard.writeText(code),
  );
  return (
    <button
      type="button"
      onClick={onCopy}
      className="rounded-sm px-2 py-1 text-[13px] leading-5 text-muted-foreground-dark transition-colors hover:text-ink-dark"
    >
      {checked ? "Copied" : "Copy"}
    </button>
  );
}
