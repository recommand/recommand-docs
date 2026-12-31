"use client";

import { usePlausible } from "next-plausible";
import { useState } from "react";

/**
 * "Was this page helpful?" The answer is sent as an anonymous analytics
 * event with the page path; nothing else is stored.
 */
export function PageFeedback({ page }: { page: string }) {
  const plausible = usePlausible();
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  if (answer) {
    return (
      <p className="text-[13px] leading-5 text-muted-foreground">
        Thanks for letting us know.
      </p>
    );
  }

  function send(value: "yes" | "no") {
    plausible("Page feedback", { props: { page, helpful: value } });
    setAnswer(value);
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[13px] leading-5 text-muted-foreground">
        Was this page helpful?
      </p>
      <div className="flex gap-2">
        {(["yes", "no"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => send(value)}
            className="rounded-md px-3 py-1 text-[13px] leading-5 text-body shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-hover hover:text-ink"
          >
            {value === "yes" ? "Yes" : "No"}
          </button>
        ))}
      </div>
    </div>
  );
}
