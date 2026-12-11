/**
 * Joins class names without merging them. The shared `cn` merge does not know
 * the brand's `text-web-*` type sizes and drops them next to a text colour,
 * so these components join classes plainly and avoid conflicting pairs.
 */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
