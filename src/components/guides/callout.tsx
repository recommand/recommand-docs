import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CalloutType = "info" | "note" | "warn" | "warning" | "error" | "danger";

const tones = {
  note: {
    box: "bg-active shadow-[inset_0_0_0_1px_var(--line-tint)] dark:shadow-[inset_0_0_0_1px_var(--line-strong)]",
    dot: "bg-primary",
    title: "text-primary",
  },
  warning: {
    box: "bg-warning-soft shadow-[inset_0_0_0_1px_var(--warning-line)]",
    dot: "bg-warning",
    title: "text-warning-text",
  },
  danger: {
    box: "bg-destructive-soft shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--destructive)_14%,transparent)]",
    dot: "bg-destructive",
    title: "text-destructive",
  },
} as const;

function tone(type: CalloutType | undefined) {
  if (type === "warn" || type === "warning") return tones.warning;
  if (type === "error" || type === "danger") return tones.danger;
  return tones.note;
}

/**
 * A callout from the docs components sheet: a tinted panel with a small
 * square marker. Takes the same props as the fumadocs callout, so existing
 * content keeps working. No coloured side bar.
 */
export function Callout({
  type,
  title,
  children,
  className,
}: {
  type?: CalloutType;
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  const t = tone(type);
  return (
    <div
      role={type === "warn" || type === "warning" ? "note" : undefined}
      className={cn(
        "not-prose my-6 flex gap-3 rounded-xl p-5",
        t.box,
        className,
      )}
    >
      <span aria-hidden className={cn("mt-2 size-2 shrink-0", t.dot)} />
      <div className="flex min-w-0 flex-col gap-1 text-web-body text-body [&_a]:font-medium [&_a]:text-link [&_a]:underline [&_a]:underline-offset-[3px] [&_code]:font-mono [&_code]:text-[14px] [&_p]:m-0 [&_ul]:my-1 [&_ul]:list-disc [&_ul]:ps-5">
        {title && (
          <p className={cn("text-web-body font-semibold", t.title)}>{title}</p>
        )}
        {children}
      </div>
    </div>
  );
}
