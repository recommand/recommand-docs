"use client";

import { RecommandLogo } from "@recommand/brand/logo";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { type ComponentProps, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { SIGN_IN_URL, SIGNUP_URL } from "@/lib/urls";

/** The four sections of the docs, in the order of the top bar. */
export const docsSections = [
  {
    label: "Guides",
    href: "/docs",
    match: ["/docs", "/integrations", "/faq"],
  },
  { label: "API reference", href: "/reference", match: ["/reference"] },
  {
    label: "Country guides",
    href: "/getting-started",
    match: ["/getting-started"],
  },
  { label: "Changelog", href: "/changelog", match: ["/changelog"] },
] as const;

function isActive(pathname: string, match: readonly string[]) {
  return match.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/**
 * The docs top bar (Paper: Recommand docs, "Topbar"). Replaces the fumadocs
 * header in every layout so the bar is identical on all pages.
 */
export function DocsHeader(props: ComponentProps<"header">) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the phone menu after navigating.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on navigation only
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header
      id="nd-nav"
      {...props}
      className={cn(
        "sticky top-0 z-40 border-b border-line bg-background",
        props.className,
      )}
    >
      <div className="mx-auto flex h-topbar-web max-w-[1440px] items-center gap-8 px-5 lg:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 lg:w-[248px]"
          aria-label="Recommand Docs home"
        >
          <RecommandLogo height={20} color="var(--primary)" />
          <span aria-hidden className="h-[18px] w-px bg-line-strong" />
          <span className="text-web-label text-ink">Docs</span>
        </Link>

        <SearchField className="hidden w-[360px] md:flex" />

        <div className="grow" />

        <nav className="hidden items-center gap-6 lg:flex">
          {docsSections.map((section) => {
            const active = isActive(pathname, section.match);
            return (
              <Link
                key={section.href}
                href={section.href}
                data-active={active}
                className={cn(
                  "whitespace-nowrap text-web-label transition-colors",
                  active
                    ? "font-semibold text-primary"
                    : "font-normal text-body hover:text-ink",
                )}
              >
                {section.label}
              </Link>
            );
          })}
        </nav>

        <span aria-hidden className="hidden h-5 w-px bg-line lg:block" />

        <div className="hidden items-center gap-4 lg:flex">
          <ThemeToggle />
          <a
            href={SIGN_IN_URL}
            className="whitespace-nowrap text-web-label font-normal text-body transition-colors hover:text-ink"
          >
            Sign in
          </a>
          <a
            href={SIGNUP_URL}
            className="inline-flex h-control-web items-center whitespace-nowrap rounded-md bg-primary px-4 text-web-button text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get started
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <SearchIconButton className="md:hidden" />
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-10 items-center justify-center rounded-md text-ink hover:bg-hover"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-background px-5 pt-2 pb-5 lg:hidden">
          <nav className="flex flex-col">
            {docsSections.map((section) => {
              const active = isActive(pathname, section.match);
              return (
                <Link
                  key={section.href}
                  href={section.href}
                  className={cn(
                    "flex h-11 items-center rounded-md px-3 text-web-body",
                    active
                      ? "bg-active font-semibold text-primary"
                      : "text-ink",
                  )}
                >
                  {section.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
            <ThemeToggle />
            <div className="grow" />
            <a
              href={SIGN_IN_URL}
              className="inline-flex h-control-web items-center rounded-md px-3 text-web-label text-body shadow-[inset_0_0_0_1px_var(--line-strong)]"
            >
              Sign in
            </a>
            <a
              href={SIGNUP_URL}
              className="inline-flex h-control-web items-center rounded-md bg-primary px-4 text-web-button text-primary-foreground"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function SearchField({ className }: { className?: string }) {
  const { setOpenSearch, hotKey } = useSearchContext();
  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      className={cn(
        "h-control-web shrink-0 items-center gap-2 rounded-md bg-surface px-3 text-start shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--line-strong)]",
        className,
      )}
    >
      <Search aria-hidden className="size-[15px] text-muted-foreground" />
      <span className="grow truncate text-web-label font-normal text-muted-foreground">
        Search docs and endpoints
      </span>
      <kbd className="rounded-sm bg-background px-1.5 py-0.5 font-mono text-[11px] leading-4 font-medium text-muted-foreground shadow-[inset_0_0_0_1px_var(--line)]">
        {hotKey.map((k, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: a fixed shortcut, its keys never reorder
          <span key={i}>{k.display}</span>
        ))}
      </kbd>
    </button>
  );
}

function SearchIconButton({ className }: { className?: string }) {
  const { setOpenSearch } = useSearchContext();
  return (
    <button
      type="button"
      aria-label="Search"
      onClick={() => setOpenSearch(true)}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-md text-ink hover:bg-hover",
        className,
      )}
    >
      <Search className="size-5" />
    </button>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      data-theme-toggle
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="inline-flex size-8 items-center justify-center rounded-md text-body transition-colors hover:bg-hover hover:text-ink"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <circle
          cx="9"
          cy="9"
          r="6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M9 2.5 A6.5 6.5 0 0 1 9 15.5 Z" fill="currentColor" />
      </svg>
    </button>
  );
}
