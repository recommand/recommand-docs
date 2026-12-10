import type { GuideFragment } from "@/lib/country-guides";
import type { GuideStepGroup } from "./guide-steps-nav";

/*
 * How the fragments of a guide are grouped in its step list. Every fragment is
 * one numbered step, named by its first heading; the folder it lives in under
 * `content/guides/` decides the group.
 */
const groupOf: Record<string, string> = {
  overview: "Set up",
  country: "Set up",
  account: "Set up",
  testing: "Set up",
  company: "Register",
  identifiers: "Register",
  registration: "Register",
  verification: "Register",
  sending: "Send and receive",
  receiving: "Send and receive",
  "going-live": "Launch",
  support: "Launch",
};

export function stepGroups(chain: GuideFragment[]): GuideStepGroup[] {
  const groups: GuideStepGroup[] = [];
  let number = 0;
  for (const fragment of chain) {
    const first = fragment.toc[0];
    if (!first) continue;
    number += 1;
    const folder = fragment.info.path.split("/")[0] ?? "";
    const title = groupOf[folder] ?? "More";
    let group = groups.at(-1);
    if (!group || group.title !== title) {
      group = { title, steps: [] };
      groups.push(group);
    }
    group.steps.push({
      id: first.url.replace(/^#/, ""),
      number: String(number).padStart(2, "0"),
      label: first.title,
    });
  }
  return groups;
}
