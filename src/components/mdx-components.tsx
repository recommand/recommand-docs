import Link from "fumadocs-core/link";
import { Heading } from "fumadocs-ui/components/heading";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import { Callout } from "@/components/guides/callout";
import { Card, Cards } from "@/components/guides/cards";
import {
  BeforeYouStart,
  ComingSoon,
  Concept,
  Concepts,
  GoLive,
  HowItWorks,
  NextStep,
  NextSteps,
} from "@/components/guides/intro";
import { cn } from "@/lib/cn";

/*
 * MDX elements in the docs type scale (@recommand/brand web roles). Spacing
 * and the finer details of prose, code blocks and steps live in
 * src/app/styles/guides.css.
 */

function heading(as: "h1" | "h2" | "h3" | "h4" | "h5" | "h6", extra: string) {
  return function MdxHeading(props: ComponentProps<"h2">) {
    return (
      <Heading as={as} {...props} className={cn(extra, props.className)} />
    );
  };
}

/** Prose links: the link colour with a quiet underline that firms on hover. */
function MdxLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={cn(
        "font-medium text-link underline decoration-current/30 decoration-1 underline-offset-[3px] transition-colors hover:decoration-current",
        props.className,
      )}
    />
  );
}

/** Tables: hairlines, a surface header row, tabular numerals. */
function MdxTable(props: ComponentProps<"table">) {
  return (
    <div className="not-prose relative my-6 overflow-auto rounded-xl shadow-[inset_0_0_0_1px_var(--line)]">
      <table
        {...props}
        className={cn(
          "guide-table w-full text-[14px] leading-5",
          props.className,
        )}
      />
    </div>
  );
}

function MdxHr(props: ComponentProps<"hr">) {
  return <hr {...props} className={cn("border-line", props.className)} />;
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    h1: heading("h1", "text-web-h2 text-ink"),
    h2: heading("h2", "text-web-h2 text-ink"),
    h3: heading("h3", "text-web-h3 text-ink"),
    h4: heading("h4", "text-web-h4 text-ink"),
    a: MdxLink,
    table: MdxTable,
    hr: MdxHr,
    Callout,
    Card,
    Cards,
    Tab,
    Tabs,
    HowItWorks,
    Concepts,
    Concept,
    ComingSoon,
    NextSteps,
    NextStep,
    BeforeYouStart,
    GoLive,
    ...components,
  };
}
