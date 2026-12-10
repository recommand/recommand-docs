import Link from "next/link";
import {
  axes,
  countries,
  type GuideAnswers,
  selectionOf,
  urlFrom,
} from "@/lib/country-guides-data";
import {
  ChoiceBody,
  choiceClass,
  QuestionColumn,
  questionColumns,
} from "./guide-ui";

/**
 * The same three questions as on the hub, already answered: each option is a
 * plain link to the guide for that combination, so switching one answer swaps
 * the page. No client JavaScript is involved, which is also what makes every
 * alternative a crawlable link from every guide.
 */
export function GuideSelector({ answers }: { answers: GuideAnswers }) {
  const selection = selectionOf(answers);

  return (
    <div className={questionColumns}>
      {axes.map((axis, index) => (
        <QuestionColumn
          id={`selector-${axis.key}`}
          key={axis.key}
          legend={axis.legend}
          step={index + 1}
          wide={axis.key === "country"}
        >
          {axis.choices.map((choice) => {
            const active = selection[axis.key] === choice.id;
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={choiceClass(axis.key, active)}
                href={urlFrom({ ...selection, [axis.key]: choice.id })}
                key={choice.id}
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
  );
}
