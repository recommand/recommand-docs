import { compareChangelog } from "@/lib/changelog-order";
import { changelogSource } from "@/lib/source";

export type ChangelogEntry = {
  title: string;
  description?: string;
  url: string;
  /** ISO date (YYYY-MM-DD), or null when the entry has none. */
  date: string | null;
};

export function toIsoDate(date: unknown): string | null {
  if (!date) return null;
  const parsed = new Date(date as string | number | Date);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString().slice(0, 10);
}

/** All changelog entries, newest first. */
export function getChangelogEntries(): ChangelogEntry[] {
  return changelogSource
    .getPages()
    .sort((a, b) =>
      compareChangelog(
        { date: a.data.date, slug: a.slugs.at(-1) ?? "" },
        { date: b.data.date, slug: b.slugs.at(-1) ?? "" },
      ),
    )
    .map((page) => ({
      title: page.data.title,
      description: page.data.description,
      url: page.url,
      date: toIsoDate(page.data.date),
    }));
}

export type MonthGroup = {
  key: string;
  label: string;
  entries: ChangelogEntry[];
};

/** Entries grouped by calendar month, keeping the newest-first order. */
export function groupByMonth(entries: ChangelogEntry[]): MonthGroup[] {
  const groups = new Map<string, MonthGroup>();
  for (const entry of entries) {
    const key = entry.date ? entry.date.slice(0, 7) : "undated";
    let group = groups.get(key);
    if (!group) {
      group = { key, label: monthLabel(entry.date), entries: [] };
      groups.set(key, group);
    }
    group.entries.push(entry);
  }
  return [...groups.values()];
}

export function monthLabel(iso: string | null): string {
  if (!iso) return "Undated";
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
