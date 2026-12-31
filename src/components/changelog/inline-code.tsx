import type { ReactNode } from "react";

/**
 * Frontmatter descriptions are plain strings that may hold `inline code`.
 * Render the backtick spans as code and leave the rest as text.
 */
export function withInlineCode(text: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
      <code
        // biome-ignore lint/suspicious/noArrayIndexKey: the parts of one fixed string never reorder
        key={i}
        className="rounded-sm bg-surface px-1 py-px font-mono text-[0.875em] text-ink shadow-[inset_0_0_0_1px_var(--line)]"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
}
