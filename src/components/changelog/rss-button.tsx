import { cn } from "@/lib/cn";

/** Outline button linking to the changelog RSS feed. */
export function RssButton({ className }: { className?: string }) {
  return (
    <a
      href="/rss/changelog.xml"
      // cn() would read text-web-button as a colour and drop it next to
      // text-ink, so the type classes stay outside it.
      className={`text-web-button text-ink ${cn(
        "inline-flex h-control-web shrink-0 items-center gap-2 rounded-md bg-background px-4 shadow-[inset_0_0_0_1px_var(--line-strong)] transition-colors hover:bg-hover",
        className,
      )}`}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="2.5" cy="11.5" r="1.5" fill="currentColor" />
        <path
          d="M1 6.5a6.5 6.5 0 0 1 6.5 6.5M1 1.5a11.5 11.5 0 0 1 11.5 11.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
      Subscribe via RSS
    </a>
  );
}
