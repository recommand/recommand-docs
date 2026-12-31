import Link from "next/link";
import type { ReactNode } from "react";
import { cx as cn } from "@/components/country-guides/cx";

/*
 * Building blocks shared by the country guide pages and the integration
 * guides. Plain markup without event handlers, so they render from Server
 * Components and from the client picker alike.
 */

/** Small uppercase label above a group or a question. */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-web-eyebrow font-semibold uppercase text-muted-foreground",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Visible breadcrumb trail; its structured-data twin lives in the page. */
export function Breadcrumbs({
  trail,
}: {
  trail: { href?: string; label: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-5 text-muted-foreground">
        {trail.map((crumb, index) => (
          <li className="flex items-center gap-2" key={crumb.label}>
            {index > 0 && <span aria-hidden="true">/</span>}
            {crumb.href ? (
              <Link
                className="transition-colors hover:text-ink"
                href={crumb.href}
              >
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * A country's ISO code in a small square, in place of a flag: flags render
 * differently per platform and say nothing about the Peppol setup.
 */
export function CodeSquare({
  code,
  active = false,
  size = "sm",
}: {
  code: string;
  active?: boolean;
  size?: "sm" | "md";
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-sm font-mono text-[11px] leading-4 font-semibold",
        size === "sm" ? "h-[22px] w-7" : "h-6 w-8",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-surface text-body shadow-[inset_0_0_0_1px_var(--line)]",
      )}
    >
      {code}
    </span>
  );
}

/** A row of key facts on a surface band, as in the guide and integration headers. */
export function FactsStrip({
  facts,
}: {
  facts: { label: string; value: ReactNode; mono?: boolean }[];
}) {
  if (facts.length === 0) return null;
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-xl bg-surface sm:flex">
      {facts.map((fact, index) => (
        <div
          className={cn(
            "flex min-w-0 flex-col gap-1.5 px-5 py-4 sm:flex-1 sm:basis-0",
            index > 0 && "sm:border-l sm:border-line",
            index % 2 === 1 && "border-l border-line",
            index >= 2 && "border-t border-line sm:border-t-0",
            index === facts.length - 1 &&
              facts.length % 2 === 1 &&
              "col-span-2 sm:col-span-1",
          )}
          key={fact.label}
        >
          <dt className="text-[13px] leading-5 text-muted-foreground">
            {fact.label}
          </dt>
          <dd
            className={cn(
              "text-ink",
              fact.mono
                ? "font-mono text-[13px] leading-5"
                : "text-web-label font-semibold",
            )}
          >
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A small link list in the right-hand column, under an eyebrow. */
export function AsideLinks({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-1">
      <Eyebrow className="pb-2">{title}</Eyebrow>
      {links.map((link) => (
        <Link
          className="py-1 text-[14px] leading-5 text-body transition-colors hover:text-ink"
          href={link.href}
          key={link.href}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

/** "In the API reference": method pill plus path, linking to the endpoint. */
export function RelatedEndpoints({
  endpoints,
}: {
  endpoints: { method: string; path: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-surface p-4">
      <div className="text-[13px] leading-5 font-semibold text-ink">
        In the API reference
      </div>
      {endpoints.map((endpoint) => (
        <Link
          className="group flex items-start gap-2"
          href={endpoint.href}
          key={endpoint.href}
        >
          <span className="mt-px inline-flex h-[18px] shrink-0 items-center rounded-sm bg-primary px-1.5 font-mono text-[10px] leading-none font-semibold text-primary-foreground">
            {endpoint.method}
          </span>
          <span className="min-w-0 break-all font-mono text-[12px] leading-4 text-body transition-colors group-hover:text-ink">
            {endpoint.path}
          </span>
        </Link>
      ))}
    </div>
  );
}
