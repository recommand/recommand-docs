/** Size of every Open Graph image the docs serve. */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/**
 * The Open Graph image of a page: the image drawn for that page by
 * src/app/og/[[...slug]]/route.tsx, or the static docs image for the home
 * page.
 */
export function ogImageUrl(path: string): string {
  const clean = path.replace(/\/+$/, "");
  return clean === "" ? "/og.png" : `/og${clean}/image.png`;
}
