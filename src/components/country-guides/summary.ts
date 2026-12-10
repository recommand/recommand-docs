import type { GuideAnswers } from "@/lib/country-guides-data";

/** The three answers in one line: "Many companies in Belgium, sending and receiving". */
export function answersSummary({
  audience,
  country,
  direction,
}: GuideAnswers): string {
  return `${audience.label} in ${country.prose}, ${direction.gerund.toLowerCase()}`;
}

/** A sibling guide named by what differs: "Many companies, sending only". */
export function siblingLabel({ audience, direction }: GuideAnswers): string {
  const flow =
    direction.id === "sending"
      ? "sending only"
      : direction.id === "receiving"
        ? "receiving only"
        : "both directions";
  return `${audience.label}, ${flow}`;
}

/** The direction as a short chip label: "Send", "Receive", "Send and receive". */
export function flowLabel(direction: GuideAnswers["direction"]): string {
  return direction.id === "sending"
    ? "Send"
    : direction.id === "receiving"
      ? "Receive"
      : "Send and receive";
}
