import { cn } from "@/lib/cn";

/**
 * The HTTP method of an endpoint as a small pill. POST is the filled action
 * colour, GET a soft green tint, PUT and PATCH a neutral outline and DELETE
 * the destructive tint. The sidebar draws the same pills in CSS
 * (src/app/api-reference.css), because fumadocs renders its labels there.
 */
export function MethodPill({
  method,
  className,
}: {
  method: string;
  className?: string;
}) {
  const upper = method.toUpperCase();
  return (
    <span
      className={cn(
        "inline-flex w-11 shrink-0 items-center justify-center rounded-sm py-0.5 font-mono text-[11px] leading-4 font-semibold",
        methodPillClass(upper),
        className,
      )}
    >
      {upper === "DELETE" ? "DEL" : upper}
    </span>
  );
}

export function methodPillClass(method: string) {
  switch (method) {
    case "POST":
      return "bg-primary text-primary-foreground";
    case "GET":
      return "bg-evergreen-100 text-evergreen-900 dark:bg-evergreen-100/15 dark:text-evergreen-200";
    case "DELETE":
      return "bg-destructive-soft text-destructive";
    default:
      return "bg-background text-ink shadow-[inset_0_0_0_1px_var(--line-strong)]";
  }
}
