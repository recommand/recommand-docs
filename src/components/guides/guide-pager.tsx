import Link from "next/link";

type PagerItem = { name: string; url: string };

/** Previous / next cards at the end of a guide (Paper: D02, "Pager"). */
export function GuidePager({
  previous,
  next,
}: {
  previous?: PagerItem;
  next?: PagerItem;
}) {
  if (!previous && !next) return null;
  return (
    <nav
      aria-label="More guides"
      className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row"
    >
      {previous ? (
        <PagerCard item={previous} label="← Previous" />
      ) : (
        <div className="hidden grow basis-0 sm:block" />
      )}
      {next ? (
        <PagerCard item={next} label="Next →" align="end" />
      ) : (
        <div className="hidden grow basis-0 sm:block" />
      )}
    </nav>
  );
}

function PagerCard({
  item,
  label,
  align = "start",
}: {
  item: PagerItem;
  label: string;
  align?: "start" | "end";
}) {
  return (
    <Link
      href={item.url}
      className={`flex grow basis-0 flex-col gap-1 rounded-xl px-5 py-4 shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-hover ${align === "end" ? "items-end text-end" : ""}`}
    >
      <span className="text-[13px] leading-5 text-muted-foreground">
        {label}
      </span>
      <span className="text-web-h4 text-ink">{item.name}</span>
    </Link>
  );
}
