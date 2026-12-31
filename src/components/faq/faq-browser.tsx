"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import type { FaqCategory, FaqItem } from "@/lib/faq";
import { questionCount } from "./count";

/** How many questions a topic shows before "All N questions". */
const PREVIEW = 3;

/**
 * The FAQ index: a filter field over every question, and the topics with
 * their first questions. Typing replaces the topics with the matching
 * questions, so a reader can find an answer without opening each topic.
 */
export function FaqBrowser({ categories }: { categories: FaqCategory[] }) {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const matches = useMemo(() => {
    if (terms.length === 0) return [];
    return categories.flatMap((category) =>
      category.items.filter((item) => {
        const haystack =
          `${item.title} ${item.excerpt ?? ""} ${category.label}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
      }),
    );
  }, [categories, terms]);

  return (
    <>
      <div className="relative z-10 -mt-6 max-w-[640px] md:-mt-10">
        <label htmlFor={inputId} className="sr-only">
          Search questions
        </label>
        <div className="flex h-control-web-lg items-center gap-2.5 rounded-md bg-background px-4 shadow-[inset_0_0_0_1px_var(--line-strong),0_1px_2px_var(--color-shadow-near)] focus-within:shadow-[inset_0_0_0_1px_var(--ring),0_1px_2px_var(--color-shadow-near)]">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="shrink-0 text-muted-foreground"
          >
            <circle
              cx="7"
              cy="7"
              r="5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M11 11 L14.5 14.5"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder='Search questions, for example "playground" or "GLN"'
            className="h-full min-w-0 grow bg-transparent text-web-body text-ink outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {terms.length > 0 ? (
        <section aria-live="polite" className="flex flex-col">
          <p className="border-b border-line pb-4 text-web-caption text-muted-foreground">
            {matches.length === 1
              ? "1 question matches"
              : `${matches.length} questions match`}
          </p>
          {matches.length > 0 ? (
            matches.map((item) => (
              <QuestionRow key={item.url} item={item} showTopic />
            ))
          ) : (
            <p className="py-6 text-web-body text-body">
              No question matches “{query.trim()}”. Try another word, or search
              the guides and endpoints with the search at the top of the page.
            </p>
          )}
        </section>
      ) : (
        <div className="flex flex-col gap-12">
          {categories.map((category) => (
            <section
              key={category.slug}
              aria-labelledby={`topic-${category.slug}`}
              className="flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:gap-12"
            >
              <div className="flex shrink-0 flex-col gap-1.5 md:w-[280px]">
                <h2
                  id={`topic-${category.slug}`}
                  className="text-web-h4 tracking-snug text-ink"
                >
                  <Link
                    href={`/faq/${category.slug}`}
                    className="transition-colors hover:text-primary"
                  >
                    {category.label}
                  </Link>
                </h2>
                <p className="text-web-caption text-muted-foreground">
                  {questionCount(category.items.length)}
                </p>
              </div>
              <div className="flex grow flex-col">
                {category.items.slice(0, PREVIEW).map((item) => (
                  <QuestionRow key={item.url} item={item} />
                ))}
                {category.items.length > PREVIEW && (
                  <Link
                    href={`/faq/${category.slug}`}
                    className="pt-3.5 text-web-label font-semibold text-link hover:underline hover:underline-offset-4"
                  >
                    All {category.items.length} questions →
                  </Link>
                )}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
}

function QuestionRow({
  item,
  showTopic,
}: {
  item: FaqItem;
  showTopic?: boolean;
}) {
  return (
    <Link
      href={item.url}
      className="group flex items-center justify-between gap-4 border-b border-line py-3"
    >
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-web-body text-ink transition-colors group-hover:text-primary">
          {item.title}
        </span>
        {showTopic && item.categoryLabel && (
          <span className="text-web-caption text-muted-foreground">
            {item.categoryLabel}
          </span>
        )}
      </span>
      <span
        aria-hidden
        className="shrink-0 text-web-body text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
      >
        →
      </span>
    </Link>
  );
}
