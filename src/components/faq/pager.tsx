import Link from "next/link";
import { cn } from "@/lib/cn";

type PagerLink = { title: string; url: string; label: string };

/** Previous and next cards at the end of an article. */
export function Pager({
  previous,
  next,
  className,
}: {
  previous?: PagerLink;
  next?: PagerLink;
  className?: string;
}) {
  if (!previous && !next) return null;
  return (
    <nav
      aria-label="More pages"
      className={cn(
        "flex flex-col gap-4 border-t border-line pt-6 sm:flex-row",
        className,
      )}
    >
      {previous ? (
        <PagerCard link={previous} direction="previous" />
      ) : (
        <div className="hidden grow basis-0 sm:block" />
      )}
      {next ? (
        <PagerCard link={next} direction="next" />
      ) : (
        <div className="hidden grow basis-0 sm:block" />
      )}
    </nav>
  );
}

function PagerCard({
  link,
  direction,
}: {
  link: PagerLink;
  direction: "previous" | "next";
}) {
  return (
    <Link
      href={link.url}
      className={cn(
        "group flex grow basis-0 flex-col gap-1 rounded-xl px-5 py-4 shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--line-strong)]",
        direction === "next" && "items-end text-end",
      )}
    >
      <span className="text-web-caption text-muted-foreground">
        {direction === "previous" ? `← ${link.label}` : `${link.label} →`}
      </span>
      <span className="text-web-body font-semibold text-ink transition-colors group-hover:text-primary">
        {link.title}
      </span>
    </Link>
  );
}
