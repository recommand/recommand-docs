import Link from "next/link";
import type { ReactNode } from "react";

/*
 * Building blocks for the Introduction and Quickstart pages (Paper: D02a,
 * D02b). They are registered as MDX components, so the pages stay in MDX.
 */

function FlowBox({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex shrink-0 flex-col gap-0.5 rounded-md bg-background px-3.5 py-3 shadow-[inset_0_0_0_1px_var(--line)] sm:w-[136px]">
      <span className="text-web-label font-semibold text-ink">{title}</span>
      <span className="text-[12px] leading-4 text-muted-foreground">
        {note}
      </span>
    </div>
  );
}

function Arrow({ children }: { children: string }) {
  return (
    <span
      aria-hidden
      className="hidden text-[15px] text-muted-foreground sm:block"
    >
      {children}
    </span>
  );
}

/** Two rows: how a document goes out, and how one comes in. */
export function HowItWorks() {
  const steps = ["Validate", "Look up recipient", "Pick channel"];
  return (
    <div className="not-prose my-6 flex flex-col gap-3 rounded-xl bg-surface p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <FlowBox title="Your system" note="JSON or UBL" />
        <Arrow>→</Arrow>
        <div className="flex grow flex-col gap-1.5 rounded-md bg-brand-plate px-4 py-3">
          <span className="text-web-label font-semibold text-white">
            Recommand
          </span>
          <span className="flex flex-wrap gap-1.5">
            {steps.map((step) => (
              <span
                key={step}
                className="rounded-sm bg-sidebar-active px-2 py-0.5 text-[12px] leading-4 whitespace-nowrap text-sidebar-text"
              >
                {step}
              </span>
            ))}
          </span>
        </div>
        <Arrow>→</Arrow>
        <FlowBox title="Your customer" note="Peppol or email" />
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <FlowBox title="Your system" note="Webhook or inbox" />
        <Arrow>←</Arrow>
        <div className="flex grow flex-col gap-1.5 rounded-md bg-background px-4 py-3 shadow-[inset_0_0_0_1px_var(--line-strong)]">
          <span className="text-web-label font-semibold text-ink">
            Recommand
          </span>
          <span className="text-[12px] leading-4 text-muted-foreground">
            Receives on your company's Peppol address and tells you a document
            arrived
          </span>
        </div>
        <Arrow>←</Arrow>
        <FlowBox title="Your supplier" note="Over Peppol" />
      </div>
    </div>
  );
}

/** A list of terms with their explanation (MDX: <Concepts>). */
export function Concepts({ children }: { children: ReactNode }) {
  return (
    <dl className="not-prose my-6 flex flex-col border-b border-line">
      {children}
    </dl>
  );
}

export function Concept({
  term,
  children,
}: {
  term: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 border-t border-line py-4 sm:flex-row sm:gap-6">
      <dt className="shrink-0 text-web-label font-semibold text-ink sm:w-[180px]">
        {term}
      </dt>
      <dd className="flex flex-col gap-2 text-web-body text-body [&_code]:rounded-sm [&_code]:bg-surface [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_code]:text-ink [&_code]:shadow-[inset_0_0_0_1px_var(--line)] [&_p]:m-0">
        {children}
      </dd>
    </div>
  );
}

/** "Coming soon" row under a card grid. */
export function ComingSoon({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose -mt-3 mb-6 flex items-center gap-2.5 rounded-xl bg-surface px-5 py-3.5">
      <span className="text-[14px] leading-5 text-body">{children}</span>
      <span className="rounded-sm bg-background px-1.5 text-[11px] leading-4 font-semibold text-muted-foreground shadow-[inset_0_0_0_1px_var(--line)]">
        Coming soon
      </span>
    </div>
  );
}

/** Two next-step cards: the first on the brand plate, the second outlined. */
export function NextSteps({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-6 grid gap-3 sm:grid-cols-2">{children}</div>
  );
}

export function NextStep({
  href,
  eyebrow,
  title,
  cta,
  primary,
  children,
}: {
  href: string;
  eyebrow: string;
  title: string;
  cta: string;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={
        primary
          ? "flex flex-col gap-2 rounded-xl bg-brand-plate px-6 py-[22px] transition-opacity hover:opacity-95"
          : "flex flex-col gap-2 rounded-xl px-6 py-[22px] shadow-[inset_0_0_0_1px_var(--line-strong)] transition-colors hover:bg-hover"
      }
    >
      <span
        className={`text-web-eyebrow uppercase ${primary ? "text-sidebar-label" : "text-muted-foreground"}`}
      >
        {eyebrow}
      </span>
      <span className={`text-web-h4 ${primary ? "text-white" : "text-ink"}`}>
        {title}
      </span>
      <span
        className={`text-[14px] leading-5 [&_p]:m-0 ${primary ? "text-sidebar-text" : "text-body"}`}
      >
        {children}
      </span>
      <span
        className={`text-[14px] leading-5 font-semibold ${primary ? "text-white" : "text-link"}`}
      >
        {cta}
      </span>
    </Link>
  );
}

/** "Before you start" panel with square bullets (Paper: D02). */
export function BeforeYouStart({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-6 flex flex-col gap-3 rounded-xl bg-surface px-6 py-5">
      <p className="text-web-label font-semibold text-ink">Before you start</p>
      <div className="text-web-body text-body [&_li]:relative [&_li]:ps-4 [&_li]:before:absolute [&_li]:before:start-0 [&_li]:before:top-[10px] [&_li]:before:size-1.5 [&_li]:before:bg-primary [&_li]:before:content-[''] [&_ul]:m-0 [&_ul]:flex [&_ul]:list-none [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:p-0 [&_a]:font-medium [&_a]:text-link [&_a]:underline [&_a]:underline-offset-[3px]">
        {children}
      </div>
    </div>
  );
}

/** The "Go live" band at the end of the Quickstart (Paper: D02b). */
export function GoLive({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-8 flex flex-col gap-4 rounded-xl bg-brand-plate p-6 sm:p-8">
      <span className="text-web-eyebrow text-sidebar-label uppercase">
        Next step
      </span>
      <span className="text-[24px] leading-8 font-semibold tracking-[-0.02em] text-white sm:text-web-h2">
        Ready to go live?
      </span>
      <div className="text-web-body text-sidebar-text [&_p]:m-0">
        {children}
      </div>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/getting-started"
          className="inline-flex h-control-web items-center rounded-md bg-white px-4 text-web-button text-evergreen-900"
        >
          Go live in your country →
        </Link>
        <Link
          href="/docs/sending-invoices"
          className="inline-flex h-control-web items-center rounded-md px-4 text-web-button text-white shadow-[inset_0_0_0_1px_var(--color-sidebar-line-strong)] hover:bg-sidebar-active"
        >
          Sending invoices guide
        </Link>
      </div>
    </div>
  );
}
