import Link from "next/link";
import { cn } from "@/lib/cn";
import type { FaqCategory } from "@/lib/faq";

const eyebrow =
  "px-3 pb-2 text-web-eyebrow uppercase tracking-eyebrow text-muted-foreground";

/**
 * Left column of a FAQ topic or answer: the questions of the current topic,
 * then the other topics with their question counts.
 */
export function FaqSidebar({
  categories,
  current,
  activeUrl,
}: {
  categories: FaqCategory[];
  current: string;
  activeUrl?: string;
}) {
  const topic = categories.find((category) => category.slug === current);
  const others = categories.filter((category) => category.slug !== current);

  return (
    <nav
      aria-label="FAQ"
      className="sticky top-topbar-web hidden max-h-[calc(100dvh-var(--spacing-topbar-web))] w-[296px] shrink-0 flex-col gap-6 overflow-y-auto border-r border-line pt-6 pr-5 pb-12 pl-6 lg:flex"
    >
      <Link
        href="/faq"
        className="px-3 text-web-label text-link transition-colors hover:text-ink"
      >
        ← All questions
      </Link>

      {topic && (
        <div className="flex flex-col gap-0.5">
          {activeUrl ? (
            <Link
              href={`/faq/${topic.slug}`}
              className={`${eyebrow} transition-colors hover:text-ink`}
            >
              {topic.label}
            </Link>
          ) : (
            <p className={eyebrow}>{topic.label}</p>
          )}
          {topic.items.map((item) => {
            const active = item.url === activeUrl;
            return (
              <Link
                key={item.url}
                href={item.url}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-1.5 text-[13px] leading-5 transition-colors",
                  active
                    ? "bg-active font-semibold text-primary"
                    : "text-body hover:bg-hover hover:text-ink",
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </div>
      )}

      <div className="flex flex-col gap-0.5">
        <p className={eyebrow}>Other topics</p>
        {others.map((category) => (
          <Link
            key={category.slug}
            href={`/faq/${category.slug}`}
            className="flex justify-between gap-3 rounded-md px-3 py-1.5 text-[13px] leading-5 text-body transition-colors hover:bg-hover hover:text-ink"
          >
            <span>{category.label}</span>
            <span className="text-muted-foreground">
              {category.items.length}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
