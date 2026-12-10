"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { answersSummary } from "@/components/country-guides/summary";
import {
  answersFrom,
  axes,
  countries,
  defaultSelection,
  type Selection,
  urlFrom,
} from "@/lib/country-guides-data";
import {
  ChoiceBody,
  choiceClass,
  QuestionColumn,
  questionColumns,
  questionPanel,
} from "./guide-ui";

/**
 * The three questions, answered in place: picking an option never navigates,
 * it only changes that answer. The bar underneath names the guide the answers
 * lead to and links to it.
 *
 * Every option is still a real link to the guide it would produce, so the page
 * works without JavaScript and every combination stays crawlable from here.
 * The answers start from the most common situation; `initial` overrides that,
 * which is how a country hub arrives with its own country already picked.
 */
export function GuidePicker({ initial }: { initial?: Selection }) {
  const [selection, setSelection] = useState<Required<Selection>>({
    ...defaultSelection,
    ...initial,
  });
  const baseId = useId();
  const answers = answersFrom(selection);

  return (
    <section
      aria-label="Find the guide for your situation"
      className={questionPanel}
    >
      <div className={questionColumns}>
        {axes.map((axis, index) => (
          <QuestionColumn
            id={`${baseId}-${axis.key}`}
            key={axis.key}
            legend={axis.legend}
            step={index + 1}
            wide={axis.key === "country"}
          >
            {axis.choices.map((choice) => {
              const active = selection[axis.key] === choice.id;
              return (
                <Link
                  aria-current={active ? "true" : undefined}
                  className={choiceClass(axis.key, active)}
                  href={urlFrom({ ...selection, [axis.key]: choice.id })}
                  key={choice.id}
                  onClick={(event) => {
                    event.preventDefault();
                    setSelection((current) => ({
                      ...current,
                      [axis.key]: choice.id,
                    }));
                  }}
                  scroll={false}
                >
                  <ChoiceBody
                    active={active}
                    axis={axis.key}
                    choice={choice}
                    code={
                      axis.key === "country"
                        ? (countries.find((c) => c.id === choice.id)?.code ??
                          null)
                        : undefined
                    }
                  />
                </Link>
              );
            })}
          </QuestionColumn>
        ))}
      </div>

      <div
        aria-live="polite"
        className="flex flex-col gap-4 border-t border-line bg-surface px-5 py-5 sm:flex-row sm:items-center sm:gap-6 sm:pl-7"
      >
        <div className="flex grow flex-col gap-1">
          <span className="text-[13px] leading-5 text-muted-foreground">
            Your guide
          </span>
          <span className="text-web-h4 text-ink">
            {answersSummary(answers)}
          </span>
        </div>
        <Link
          className="inline-flex h-control-web shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-primary px-4 text-web-button text-primary-foreground transition-opacity hover:opacity-90"
          href={urlFrom(selection)}
        >
          Open guide →
        </Link>
      </div>
    </section>
  );
}
