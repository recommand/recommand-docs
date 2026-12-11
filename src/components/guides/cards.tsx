import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** A grid of link cards (MDX: <Cards>). Two columns from tablet width. */
export function Cards({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("not-prose my-6 grid gap-3 sm:grid-cols-2", className)}>
      {children}
    </div>
  );
}

/**
 * A link card (MDX: <Card href title>). Same props as the fumadocs card;
 * `cta` adds a link label at the bottom, as on the Introduction.
 */
export function Card({
  href,
  title,
  description,
  children,
  cta,
  icon,
  className,
}: {
  href?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  cta?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  const body = (
    <>
      {icon && <span className="mb-1 text-primary [&_svg]:size-5">{icon}</span>}
      <span className="text-web-label font-semibold text-ink">{title}</span>
      {(description || children) && (
        <span className="text-[14px] leading-5 text-body [&_p]:m-0">
          {description ?? children}
        </span>
      )}
      {cta && (
        <span className="mt-1 text-[14px] leading-5 font-semibold text-link">
          {cta}
        </span>
      )}
    </>
  );
  const classes = cn(
    "flex flex-col gap-1.5 rounded-xl px-5 py-[18px] shadow-[inset_0_0_0_1px_var(--line)]",
    href && "transition-colors hover:bg-hover",
    className,
  );
  if (!href) return <div className={classes}>{body}</div>;
  const external = /^https?:\/\//.test(href);
  return external ? (
    <a href={href} className={classes}>
      {body}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {body}
    </Link>
  );
}
