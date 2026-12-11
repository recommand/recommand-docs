import type { ReactNode } from "react";
import { cx as cn } from "@/components/country-guides/cx";
import { CodeSquare } from "@/components/country-guides/ui";
import type { AxisChoice, AxisKey } from "@/lib/country-guides-data";

/*
 * Shared markup for the three questions. Everything here is plain markup with
 * no event handlers, so the same options render from a Server Component (the
 * selector on a guide page, which only navigates) and from the client picker
 * (the hub, which answers in place). Keeping the markup in one module is what
 * stops the two from drifting apart visually.
 */

export { Breadcrumbs, Eyebrow } from "@/components/country-guides/ui";

/** The card the three questions sit in. */
export const questionPanel =
  "overflow-hidden rounded-xl bg-background shadow-[inset_0_0_0_1px_var(--line),0_1px_2px_var(--shadow-near),0_8px_24px_var(--shadow-far)]";

/** The row of three question columns inside the panel. */
export const questionColumns = "flex flex-col p-2 lg:flex-row";

/** One answer. Country answers are denser rows; the others are cards. */
export function choiceClass(axis: AxisKey, active: boolean): string {
  return cn(
    "group flex w-full gap-3 rounded-md text-left transition-colors",
    axis === "country" ? "items-center px-3 py-2" : "items-start px-3.5 py-3",
    active
      ? "bg-active shadow-[inset_0_0_0_1px_var(--line-tint-strong)]"
      : "shadow-[inset_0_0_0_1px_var(--line)] hover:bg-hover",
  );
}

/** The inside of an answer. Whoever renders it wraps it in the link. */
export function ChoiceBody({
  axis,
  choice,
  active,
  code,
}: {
  axis: AxisKey;
  choice: AxisChoice;
  active: boolean;
  /** ISO code for a country answer, or null for "another country". */
  code?: string | null;
}) {
  if (axis === "country") {
    return (
      <>
        <CodeSquare active={active} code={code ?? "+30"} />
        <span
          className={cn(
            "grow text-web-label text-ink",
            active ? "font-semibold" : "font-medium",
          )}
        >
          {choice.label}
        </span>
        <span
          className={cn(
            "hidden shrink-0 text-right sm:block",
            code ? "font-mono text-[12px] leading-4" : "text-[13px] leading-5",
            active && code ? "text-primary" : "text-muted-foreground",
          )}
        >
          {choice.short}
        </span>
      </>
    );
  }

  return (
    <>
      <Radio active={active} />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span
          className={cn(
            "text-web-label text-ink",
            active ? "font-semibold" : "font-medium",
          )}
        >
          {choice.label}
        </span>
        <span className="text-[13px] leading-5 text-muted-foreground">
          {choice.short}
        </span>
      </span>
    </>
  );
}

function Radio({ active }: { active: boolean }) {
  return active ? (
    <span
      aria-hidden="true"
      className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary"
    >
      <span className="size-1.5 rounded-full bg-primary-foreground" />
    </span>
  ) : (
    <span
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 rounded-full shadow-[inset_0_0_0_1.5px_var(--line-strong)]"
    />
  );
}

/** One column: the numbered question, then its answers underneath. */
export function QuestionColumn({
  step,
  legend,
  id,
  wide = false,
  children,
}: {
  step: number;
  legend: string;
  id: string;
  /** The country column holds six rows and gets a little more room. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a group of links that answer a question, not form controls, so no fieldset
    <div
      aria-labelledby={id}
      className={cn(
        "flex min-w-0 flex-col gap-2 p-4 sm:p-5 lg:basis-0",
        wide ? "lg:grow-[1.25]" : "lg:grow",
        step > 1 && "border-t border-line lg:border-t-0 lg:border-l",
      )}
      role="group"
    >
      <div className="flex gap-2 pb-2" id={id}>
        <span className="font-mono text-[12px] leading-4 text-muted-foreground">
          {step}
        </span>
        <span className="text-web-eyebrow font-semibold uppercase text-muted-foreground">
          {legend}
        </span>
      </div>
      <div className={cn("flex flex-col", wide ? "gap-1.5" : "gap-2")}>
        {children}
      </div>
    </div>
  );
}
