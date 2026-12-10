import { DocsBody } from "fumadocs-ui/page";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  type ChangelogEntry,
  getChangelogEntries,
  groupByMonth,
  monthLabel,
  toIsoDate,
} from "@/components/changelog/entries";
import { withInlineCode } from "@/components/changelog/inline-code";
import { RssButton } from "@/components/changelog/rss-button";
import { Breadcrumb } from "@/components/faq/breadcrumb";
import { Pager } from "@/components/faq/pager";
import { JsonLd } from "@/components/json-ld";
import { getMDXComponents } from "@/components/mdx-components";
import { PageActions } from "@/components/page-actions";
import { PageField } from "@/components/shell/page-field";
import { bodyText, metaDescription, pageSeo, pageTitle } from "@/lib/seo";
import { changelogSource } from "@/lib/source";
import { changelogPosting } from "@/lib/structured-data";

const eyebrow =
  "text-web-eyebrow uppercase tracking-eyebrow text-muted-foreground";

function ChangelogIndex() {
  const entries = getChangelogEntries();
  const groups = groupByMonth(entries);
  const oldest = entries.at(-1)?.date ?? null;

  return (
    <div className="relative">
      <PageField height={360} />
      <div className="relative mx-auto flex w-full max-w-[1088px] flex-col gap-12 px-5 pt-12 pb-24 md:px-16 md:pt-16">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex max-w-[560px] flex-col gap-3">
            <p className={eyebrow}>What&apos;s new</p>
            <h1 className="text-[36px] leading-[42px] font-semibold tracking-tight text-ink md:text-web-h1 md:leading-[48px]">
              Changelog
            </h1>
            <p className="text-web-intro text-body md:text-web-lede">
              New features, improvements and fixes in the API, Console and the
              Peppol network, as they ship.
            </p>
          </div>
          <RssButton className="self-start md:self-auto" />
        </header>

        <div>
          <p className="border-b border-line pb-6 text-web-caption text-muted-foreground">
            {entries.length} entries
            {oldest ? ` since ${monthLabel(oldest)}` : ""}
          </p>

          {groups.map((group) => (
            <section key={group.key} aria-labelledby={`month-${group.key}`}>
              <h2 id={`month-${group.key}`} className={`${eyebrow} pt-8 pb-6`}>
                {group.label}
              </h2>
              <ol className="flex flex-col">
                {group.entries.map((entry, i) => (
                  <EntryRow
                    key={entry.url}
                    entry={entry}
                    last={i === group.entries.length - 1}
                  />
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function EntryRow({ entry, last }: { entry: ChangelogEntry; last: boolean }) {
  return (
    <li className="flex flex-col gap-2 md:flex-row md:gap-12">
      <div className="flex shrink-0 justify-between md:w-[200px] md:pt-0.5">
        {entry.date && (
          <time
            dateTime={entry.date}
            className="font-mono text-[13px] leading-5 font-medium text-body"
          >
            {entry.date}
          </time>
        )}
        <div
          aria-hidden
          className="hidden w-[9px] shrink-0 flex-col items-center self-stretch pt-1.5 md:flex"
        >
          <span className="size-[9px] shrink-0 bg-primary" />
          {!last && <span className="w-px grow bg-line" />}
        </div>
      </div>
      <div className="flex grow flex-col gap-3 pb-10 md:pb-12">
        <h3 className="text-[20px] leading-[26px] font-semibold tracking-snug text-ink md:text-web-h3 md:leading-[28px]">
          <Link
            href={entry.url}
            className="transition-colors hover:text-primary"
          >
            {entry.title}
          </Link>
        </h3>
        {entry.description && (
          <p className="max-w-[640px] text-web-body text-body">
            {withInlineCode(entry.description)}
          </p>
        )}
      </div>
    </li>
  );
}

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;

  if (!params.slug) {
    return <ChangelogIndex />;
  }

  const page = changelogSource.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const isoDate = toIsoDate(page.data.date);

  // Neighbours in the timeline: "newer" is the entry shipped after this one.
  const entries = getChangelogEntries();
  const index = entries.findIndex((entry) => entry.url === page.url);
  const newer = index > 0 ? entries[index - 1] : undefined;
  const older =
    index >= 0 && index < entries.length - 1 ? entries[index + 1] : undefined;

  return (
    <div className="relative">
      <JsonLd
        data={changelogPosting({
          title: page.data.title,
          description: page.data.description,
          path: page.url,
          datePublished: isoDate,
        })}
      />
      <PageField />
      <article className="relative mx-auto flex w-full max-w-[816px] flex-col gap-6 px-5 pt-10 pb-24 md:px-12">
        <Breadcrumb
          items={[
            { label: "Changelog", href: "/changelog" },
            { label: isoDate ? monthLabel(isoDate) : "Entry" },
          ]}
        />
        <header className="flex flex-col gap-3">
          <h1 className="text-[32px] leading-[38px] font-semibold tracking-tight text-ink md:text-web-h1 md:leading-[48px]">
            {page.data.title}
          </h1>
          {page.data.description && (
            <p className="text-web-intro text-body md:text-web-lede">
              {withInlineCode(page.data.description)}
            </p>
          )}
        </header>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-6">
          {isoDate ? (
            <time
              dateTime={isoDate}
              className="font-mono text-[13px] leading-5 font-medium text-body"
            >
              {isoDate}
            </time>
          ) : (
            <span />
          )}
          <PageActions markdownUrl={`${page.url}.md`} />
        </div>
        <DocsBody>
          <MDX components={getMDXComponents()} />
        </DocsBody>
        <Pager
          className="mt-6"
          previous={
            newer && { title: newer.title, url: newer.url, label: "Newer" }
          }
          next={older && { title: older.title, url: older.url, label: "Older" }}
        />
      </article>
    </div>
  );
}

export function generateStaticParams() {
  return changelogSource.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const params = await props.params;
  if (!params.slug) {
    return {
      title: "Changelog",
      description:
        "New features, improvements and fixes in the Recommand API, Console and the Peppol network, as they ship. Follow along on this page or through the RSS feed.",
      ...pageSeo("/changelog"),
      alternates: {
        canonical: "/changelog",
        types: {
          "application/rss+xml": [
            {
              title: "Recommand Peppol API Changelog",
              url: "/rss/changelog.xml",
            },
          ],
        },
      },
    };
  }
  const page = changelogSource.getPage(params.slug);
  if (!page) return {};

  return {
    title: pageTitle(page.data.title),
    description: metaDescription(
      page.data.description,
      ...bodyText(page.data.structuredData),
    ),
    ...pageSeo(page.url, {
      title: page.data.title,
      type: "article",
      image: "page",
      publishedTime: toIsoDate(page.data.date) ?? undefined,
    }),
  };
}
