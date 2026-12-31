import Link from "next/link";
import { NotFoundShell } from "@/components/home/not-found-shell";
import { SearchTrigger } from "@/components/search-trigger";

const destinations = [
  {
    title: "Quickstart",
    body: "Your first document in a few minutes",
    href: "/docs/quickstart",
  },
  {
    title: "API reference",
    body: "Every endpoint, request and response",
    href: "/reference",
  },
  {
    title: "Country guides",
    body: "Setup steps for your country and case",
    href: "/getting-started",
  },
  {
    title: "FAQ",
    body: "Answers about Peppol and the API",
    href: "/faq",
  },
];

/** The 404 page (Paper: "D11 · 404"). */
export default function NotFound() {
  return (
    <NotFoundShell>
      <main className="relative flex grow flex-col items-center overflow-hidden px-5 pt-20 pb-16 md:px-16 md:pt-32 md:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        >
          <div className="absolute inset-0 bg-[url(/brand/field-light.png)] bg-cover bg-center dark:hidden" />
          <div className="absolute inset-0 hidden bg-[url(/brand/field-dark.png)] bg-cover bg-[position:70%_40%] opacity-[0.14] dark:block" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,color-mix(in_oklab,var(--color-background)_60%,transparent)_45%,var(--color-background)_100%)]" />
        </div>

        <div className="relative flex w-full max-w-[640px] flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-3">
            <span className="rounded-sm bg-background px-2.5 py-0.5 font-mono text-[12px] leading-4 font-medium text-muted-foreground shadow-[inset_0_0_0_1px_var(--color-line-strong)]">
              404
            </span>
            <h1 className="text-center text-[32px] leading-[38px] font-semibold tracking-tight text-ink md:text-web-h1">
              This page is not on our network
            </h1>
            <p className="text-center text-web-body text-body md:text-web-lede">
              It may have moved when the docs were reorganised. Search for it,
              or start from one of these.
            </p>
          </div>

          <SearchTrigger
            label="Search docs and endpoints"
            className="max-w-[520px] shadow-[inset_0_0_0_1px_var(--color-line-strong),0_1px_2px_var(--color-shadow-near)]"
          />

          <div className="grid w-full gap-3 pt-4 sm:grid-cols-2">
            {destinations.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col gap-1 rounded-xl bg-background px-5 py-4 shadow-[inset_0_0_0_1px_var(--color-line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--color-line-strong)]"
              >
                <span className="text-web-h4 text-ink transition-colors group-hover:text-primary">
                  {item.title} →
                </span>
                <span className="text-web-label font-normal text-body">
                  {item.body}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </NotFoundShell>
  );
}
