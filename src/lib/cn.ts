import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge treats unknown `text-*` classes as colours. Teach it the
// brand's web type roles, so `cn("text-web-label", "text-primary")` keeps
// both the size and the colour.
const brandTextSizes = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "lede",
  "intro",
  "body",
  "reading",
  "label",
  "button",
  "button-lg",
  "caption",
  "eyebrow",
].map((role) => `web-${role}`);

const twMerge = extendTailwindMerge({
  extend: { theme: { text: brandTextSizes } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
