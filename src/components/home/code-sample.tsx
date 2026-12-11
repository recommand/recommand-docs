"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export type CodeSampleTab = { label: string; code: string };

/**
 * Splits a sample into strings and comments so they can be tinted. Good
 * enough for the short, hand-written samples on the home page; guides and the
 * API reference use the full highlighter.
 */
const TOKEN = /("[^"]*"|'[^']*'|`[^`]*`|#[^\n]*|\/\*[\s\S]*?\*\/)/g;

function tint(code: string) {
  return code.split(TOKEN).map((part, i) => {
    if (i % 2 === 0) return part;
    const comment = part.startsWith("#") || part.startsWith("/*");
    return (
      // biome-ignore lint/suspicious/noArrayIndexKey: the parts of a fixed sample never reorder
      <span key={i} className={comment ? "text-neutral-500" : "text-mint-300"}>
        {part}
      </span>
    );
  });
}

/** A dark code panel with language tabs and a copy button. */
export function CodeSample({
  tabs,
  className,
}: {
  tabs: CodeSampleTab[];
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const current = tabs[active];

  async function copy() {
    await navigator.clipboard.writeText(current.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-xl bg-code dark:shadow-[inset_0_0_0_1px_var(--color-line-dark)]",
        className,
      )}
    >
      <div className="flex items-center gap-1 border-b border-line-dark px-3 py-2">
        <div className="flex items-center gap-1">
          {tabs.map((tab, i) => (
            <button
              key={tab.label}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-sm px-3 py-1 text-[13px] leading-5 transition-colors",
                i === active
                  ? "bg-sidebar-active font-medium text-white"
                  : "text-muted-foreground-dark hover:text-white",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="grow" />
        <button
          type="button"
          onClick={copy}
          className="rounded-sm px-2 py-1 text-[13px] leading-5 text-muted-foreground-dark transition-colors hover:text-white"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-5 text-body-dark">
        <code>{tint(current.code)}</code>
      </pre>
    </div>
  );
}
