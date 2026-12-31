import meta from "../../content/changelog/meta.json";

/**
 * Newest first. Entries of the same day keep the order of
 * content/changelog/meta.json. List changes released together newest first
 * too: a change above the ones it builds on.
 */
export function compareChangelog(
  a: { date?: string | Date; slug: string },
  b: { date?: string | Date; slug: string },
): number {
  const time = (date?: string | Date) =>
    date ? new Date(date).toISOString().slice(0, 10) : "";
  const byDate = time(b.date).localeCompare(time(a.date));
  if (byDate !== 0) return byDate;
  return meta.pages.indexOf(a.slug) - meta.pages.indexOf(b.slug);
}
