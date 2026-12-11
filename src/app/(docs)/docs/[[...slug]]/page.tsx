import { findNeighbour } from "fumadocs-core/page-tree";
import {
  TOCPopover,
  TOCProvider,
} from "fumadocs-ui/layouts/docs/page/slots/toc";
import { DocsBody, DocsPage } from "fumadocs-ui/page";
import { notFound } from "next/navigation";
import { GuideHeader, readingTime } from "@/components/guides/guide-header";
import { GuidePager } from "@/components/guides/guide-pager";
import { GuideToc } from "@/components/guides/guide-toc";
import { guidesTree } from "@/components/guides/guides-tree";
import { PageFeedback } from "@/components/guides/page-feedback";
import { RelatedEndpoints } from "@/components/guides/related-endpoints";
import { JsonLd } from "@/components/json-ld";
import { getMDXComponents } from "@/components/mdx-components";
import { PageActions } from "@/components/page-actions";
import { PageBar } from "@/components/shell/page-bar";
import { bodyText, metaDescription, pageSeo, pageTitle } from "@/lib/seo";
import { docsSource } from "@/lib/source";
import { techArticle } from "@/lib/structured-data";

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = docsSource.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const tree = guidesTree();
  const neighbours = findNeighbour(tree, page.url);

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      breadcrumb={{ enabled: false }}
      footer={{ enabled: false }}
      tableOfContent={{
        footer: (
          <>
            <RelatedEndpoints endpoints={page.data.endpoints} />
            <PageFeedback page={page.url} />
          </>
        ),
      }}
      tableOfContentPopover={{ enabled: true, component: <PageBar /> }}
      slots={{
        toc: { provider: TOCProvider, main: GuideToc, popover: TOCPopover },
      }}
      className="max-w-[816px] gap-0 pt-8 md:px-12 md:pt-10 xl:px-12 xl:pt-10"
    >
      <JsonLd
        data={techArticle({
          title: page.data.title,
          description: page.data.description,
          trail: [
            { name: "Guides", path: "/docs" },
            ...(page.url === "/docs"
              ? []
              : [{ name: page.data.title, path: page.url }]),
          ],
        })}
      />
      <GuideHeader
        section={sectionOf(page.url)}
        title={page.data.title}
        description={page.data.description}
        meta={readingTime(bodyText(page.data.structuredData))}
        actions={<PageActions markdownUrl={`${page.url}.md`} />}
      />
      <DocsBody className="guide-body pt-8">
        <MDX components={getMDXComponents()} />
      </DocsBody>
      <GuidePager
        previous={toItem(neighbours.previous)}
        next={toItem(neighbours.next)}
      />
    </DocsPage>
  );

  /** The sidebar group a page sits in, for the breadcrumb. */
  function sectionOf(url: string): string | undefined {
    let current: string | undefined;
    for (const node of tree.children) {
      if (node.type === "separator" && typeof node.name === "string") {
        current = node.name;
      } else if (node.type === "page" && node.url === url) {
        return current;
      }
    }
    return undefined;
  }
}

function toItem(
  node: { name: React.ReactNode; url: string } | undefined,
): { name: string; url: string } | undefined {
  if (!node || typeof node.name !== "string") return undefined;
  return { name: node.name, url: node.url };
}

export function generateStaticParams() {
  return docsSource.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = docsSource.getPage(params.slug);
  if (!page) notFound();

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
    }),
  };
}
