import { cn } from "@/lib/cn";

/**
 * The dithered brand field that sits behind a page header and fades into the
 * page (Paper: "Header field" + "Fade"). Place it as the first child of a
 * `relative` container. Light and dark mode use their own image; the dark one
 * is kept faint so headings stay readable.
 */
export function PageField({
  className,
  height = 320,
}: {
  className?: string;
  height?: number;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-x-0 top-0", className)}
      style={{ height }}
    >
      <div className="absolute inset-0 bg-[url(/brand/field-light.png)] bg-[length:100%_100%] bg-center dark:hidden" />
      <div className="absolute inset-0 hidden bg-[url(/brand/field-dark.png)] bg-cover bg-[position:70%_40%] opacity-[0.14] dark:block" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--background)_0%,transparent)_0%,color-mix(in_oklab,var(--background)_35%,transparent)_45%,var(--background)_100%)]" />
    </div>
  );
}
