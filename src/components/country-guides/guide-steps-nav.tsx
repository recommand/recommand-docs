"use client";

import { type ReactNode, useEffect, useState } from "react";
import { cx as cn } from "@/components/country-guides/cx";

export type GuideStep = {
  /** Heading id in the page, without the leading `#`. */
  id: string;
  /** Two-digit step number, as printed next to the heading. */
  number: string;
  label: ReactNode;
};

export type GuideStepGroup = { title: string; steps: GuideStep[] };

/**
 * The step list beside a country guide. It follows the reader down the page:
 * the step in view is highlighted, the ones above it are ticked off. Without
 * JavaScript it is a plain list of anchor links.
 */
export function GuideStepsNav({ groups }: { groups: GuideStepGroup[] }) {
  const ids = groups.flatMap((group) => group.steps.map((step) => step.id));
  const [activeId, setActiveId] = useState<string | undefined>();

  // biome-ignore lint/correctness/useExhaustiveDependencies: the step ids are fixed for the life of the page
  useEffect(() => {
    const headings = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    // The active step is the last heading that has scrolled past the upper
    // third of the viewport.
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current: string | undefined;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) current = heading.id;
      }
      setActiveId(current ?? headings[0]?.id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const activeIndex = activeId ? ids.indexOf(activeId) : -1;

  return (
    <nav aria-label="Guide steps" className="flex flex-col gap-6">
      {groups.map((group) => (
        <div className="flex flex-col gap-0.5" key={group.title}>
          <div className="px-3 pb-2 text-web-eyebrow font-semibold uppercase text-muted-foreground">
            {group.title}
          </div>
          {group.steps.map((step) => {
            const index = ids.indexOf(step.id);
            const active = index === activeIndex;
            const done = activeIndex > -1 && index < activeIndex;
            return (
              <a
                aria-current={active ? "location" : undefined}
                className={cn(
                  "flex gap-2.5 rounded-md px-3 py-1.5 transition-colors",
                  active ? "bg-active" : "hover:bg-hover",
                )}
                href={`#${step.id}`}
                key={step.id}
              >
                <span
                  className={cn(
                    "w-5 shrink-0 pt-px text-[12px] leading-5",
                    done ? "font-sans font-semibold text-success" : "font-mono",
                    active && "text-primary",
                    !done && !active && "text-muted-foreground",
                  )}
                >
                  {done ? "✓" : step.number}
                </span>
                <span
                  className={cn(
                    "text-web-label",
                    active
                      ? "font-semibold text-primary"
                      : done
                        ? "font-normal text-muted-foreground"
                        : "font-normal text-body",
                  )}
                >
                  {step.label}
                </span>
              </a>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
