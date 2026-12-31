import { findNeighbour } from "fumadocs-core/page-tree";
import { DocsBody, DocsPage } from "fumadocs-ui/page";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentProps } from "react";
import { OpenAPIPage } from "@/components/api-page";
import { JsonLd } from "@/components/json-ld";
import { getMDXComponents } from "@/components/mdx-components";
import { PageBar } from "@/components/shell/page-bar";
import { markdownToPlainText } from "@/lib/markdown-text";
import { openapi } from "@/lib/openapi";
import { referenceGroupNames } from "@/lib/reference-groups";
import { metaDescription, pageSeo, pageTitle } from "@/lib/seo";
import { referenceSource } from "@/lib/source";
import { techArticle } from "@/lib/structured-data";
import { ReferenceOverview } from "./overview";

/*
 * The reference pages draw their own breadcrumb, title and pager. On phones
 * and tablets PageBar is the one sticky row under the top bar, with the
 * page's place in the sidebar and the button that opens the sidebar drawer.
 */
function pageChrome(title?: string) {
  return {
    breadcrumb: { enabled: false },
    footer: { enabled: false },
    tableOfContent: { enabled: false },
    tableOfContentPopover: {
      enabled: true,
      component: <PageBar title={title} />,
    },
  } as const;
}

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = referenceSource.getPage(params.slug);
  if (!page) notFound();

  if (!params.slug || params.slug.length === 0) {
    return (
      <DocsPage full {...pageChrome("Overview")}>
        <ReferenceOverview />
      </DocsPage>
    );
  }

  const MDX = page.data.body;
  const isEndpoint = Boolean(
    (page.data as { _openapi?: { method?: string } })._openapi?.method,
  );
  const groupName = referenceGroupNames[params.slug[0]] ?? params.slug[0];
  const PreloadedPage = async (props: ComponentProps<typeof OpenAPIPage>) => (
    <OpenAPIPage {...(await openapi.preloadOpenAPIPage(page))} {...props} />
  );

  return (
    <DocsPage full {...pageChrome(page.data.title)}>
      <JsonLd
        data={techArticle({
          title: page.data.title,
          description: page.data.description
            ? markdownToPlainText(page.data.description)
            : undefined,
          trail: [
            { name: "API reference", path: "/reference" },
            { name: page.data.title, path: page.url },
          ],
        })}
      />
      {!isEndpoint && (
        <header className="mx-auto flex w-full max-w-[1048px] flex-col gap-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[13px] leading-5 text-muted-foreground"
          >
            <Link href="/reference" className="hover:text-ink">
              API reference
            </Link>
            <span aria-hidden>/</span>
            <span>{groupName}</span>
          </nav>
          <h1 className="text-[32px] leading-[40px] font-semibold tracking-[-0.03em] text-ink sm:text-web-h1">
            {page.data.title}
          </h1>
        </header>
      )}
      {isEndpoint ? (
        <MDX components={getMDXComponents({ OpenAPIPage: PreloadedPage })} />
      ) : (
        <DocsBody className="mx-auto w-full max-w-[1048px]">
          <MDX components={getMDXComponents({ OpenAPIPage: PreloadedPage })} />
        </DocsBody>
      )}
      <Pager url={page.url} />
    </DocsPage>
  );
}

/** Previous and next endpoint, in sidebar order. */
function Pager({ url }: { url: string }) {
  const { previous, next } = findNeighbour(referenceSource.pageTree, url);
  if (!previous && !next) return null;
  const card =
    "flex grow basis-0 flex-col gap-1 rounded-xl px-5 py-4 shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--line-strong)]";

  return (
    <nav
      aria-label="Previous and next"
      className="mx-auto mt-10 flex w-full max-w-[1048px] flex-col gap-4 sm:flex-row xl:pe-[500px]"
    >
      {previous ? (
        <Link href={previous.url} className={card}>
          <span className="text-[13px] leading-5 text-muted-foreground">
            ← Previous
          </span>
          <span className="text-web-h4 font-semibold text-ink">
            {previous.name}
          </span>
        </Link>
      ) : (
        <span className="hidden grow basis-0 sm:block" />
      )}
      {next ? (
        <Link href={next.url} className={`${card} items-end text-end`}>
          <span className="text-[13px] leading-5 text-muted-foreground">
            Next →
          </span>
          <span className="text-web-h4 font-semibold text-ink">
            {next.name}
          </span>
        </Link>
      ) : (
        <span className="hidden grow basis-0 sm:block" />
      )}
    </nav>
  );
}

export function generateStaticParams() {
  return referenceSource.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = referenceSource.getPage(params.slug);
  if (!page) return {};

  return {
    title: pageTitle(page.data.title),
    description: metaDescription(
      page.data.description
        ? markdownToPlainText(page.data.description)
        : undefined,
      referenceContext(page.url, page.data.title),
    ),
    ...pageSeo(page.url, {
      title: page.data.title,
      type: "article",
      image: "page",
    }),
  };
}

// Endpoint and schema pages render from the OpenAPI document: their summary
// is often a single short line and their body is mostly tables, which read
// badly as a description. This names what the page documents instead.
function referenceContext(url: string, title: string): string {
  return url.startsWith("/reference/models/")
    ? `Schema reference for the ${title} object in the Recommand Peppol API: its fields, their types and where it is used.`
    : "Endpoint reference for the Recommand Peppol API with parameters, request body, responses and code samples.";
}
