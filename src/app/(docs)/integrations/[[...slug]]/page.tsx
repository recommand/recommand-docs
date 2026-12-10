import {
  TOCPopover,
  TOCProvider,
} from "fumadocs-ui/layouts/docs/page/slots/toc";
import { DocsBody, DocsPage } from "fumadocs-ui/page";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FactsStrip } from "@/components/country-guides/ui";
import { readingTime } from "@/components/guides/guide-header";
import { GuidePager } from "@/components/guides/guide-pager";
import { GuideToc } from "@/components/guides/guide-toc";
import { PageFeedback } from "@/components/guides/page-feedback";
import { integrationFacts } from "@/components/integrations/facts";
import { JsonLd } from "@/components/json-ld";
import { getMDXComponents } from "@/components/mdx-components";
import { PageActions } from "@/components/page-actions";
import { PageBar } from "@/components/shell/page-bar";
import { bodyText, metaDescription, pageSeo, pageTitle } from "@/lib/seo";
import { integrationsSource } from "@/lib/source";
import { techArticle } from "@/lib/structured-data";

/* Logo lookup by frontmatter `icon` id (assets in public/integrations/). */
const integrationLogos: Record<string, string> = {
  harvest: "/integrations/harvest.png",
  "business-central": "/integrations/business-central.svg",
  erpnext: "/integrations/erpnext.png",
  exact: "/integrations/exact.png",
  yuki: "/integrations/yuki.png",
  clearfacts: "/integrations/clearfacts.png",
};

/** The integration's logo on a white tile, so it reads in dark mode too. */
function LogoTile({ src, size = "lg" }: { src: string; size?: "md" | "lg" }) {
  const box = size === "lg" ? "size-control-web-lg" : "size-11";
  const px = size === "lg" ? 28 : 22;
  return (
    <span
      className={`flex ${box} shrink-0 items-center justify-center rounded-xl bg-white shadow-[inset_0_0_0_1px_var(--line),0_1px_2px_var(--shadow-near)]`}
    >
      {/* biome-ignore lint/performance/noImgElement: a small decorative logo; next/image would add an optimizer round trip for it */}
      <img alt="" height={px} src={src} width={px} />
    </span>
  );
}

/** Integration guides in sidebar (meta.json) order, index page excluded. */
function getIntegrationPages() {
  const pages = integrationsSource
    .getPages()
    .filter((page) => page.slugs.length > 0);
  const byUrl = new Map(pages.map((page) => [page.url, page] as const));
  const ordered = [];
  for (const node of integrationsSource.pageTree.children) {
    if (node.type !== "page") continue;
    const page = byUrl.get(node.url);
    if (page) ordered.push(page);
  }
  return ordered.length > 0 ? ordered : pages;
}

/** "Microsoft Business Central Integration" → "Microsoft Business Central" */
function integrationName(title: string) {
  return title.replace(/\s+Integration$/i, "");
}

const pageClassName =
  "max-w-[816px] gap-0 pt-8 md:px-12 md:pt-10 xl:px-12 xl:pt-10";

function Breadcrumb({ current }: { current?: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-2 text-[13px] leading-5 text-muted-foreground max-xl:hidden"
    >
      <Link className="hover:text-ink" href="/docs">
        Guides
      </Link>
      <span aria-hidden>/</span>
      {current ? (
        <Link className="hover:text-ink" href="/integrations">
          Integrations
        </Link>
      ) : (
        <span aria-current="page">Integrations</span>
      )}
    </nav>
  );
}

function IntegrationsIndex({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  const pages = getIntegrationPages();

  return (
    <DocsPage
      breadcrumb={{ enabled: false }}
      className={pageClassName}
      footer={{ enabled: false }}
      tableOfContent={{ enabled: false }}
      tableOfContentPopover={{ enabled: true, component: <PageBar /> }}
    >
      <header className="flex flex-col gap-6">
        <Breadcrumb />
        <div className="flex flex-col gap-3">
          <h1 className="text-[34px] leading-[40px] font-semibold tracking-[-0.03em] text-ink sm:text-web-h1">
            {title}
          </h1>
          {description && (
            <p className="text-web-intro text-body sm:text-web-lede">
              {description}
            </p>
          )}
        </div>
      </header>

      <section className="flex flex-col gap-3 pt-10">
        {pages.map((page) => {
          const logo = page.data.icon
            ? integrationLogos[page.data.icon]
            : undefined;
          const direction = integrationFacts[page.slugs[0] ?? ""]?.find(
            (fact) => fact.label === "Direction",
          );
          return (
            <Link
              className="group flex items-center gap-4 rounded-xl p-4 shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-hover sm:p-5"
              href={page.url}
              key={page.url}
            >
              {logo && <LogoTile size="md" src={logo} />}
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-web-h4 text-ink">
                  {integrationName(page.data.title)}
                </span>
                {page.data.description && (
                  <span className="line-clamp-2 text-[14px] leading-5 text-body">
                    {page.data.description}
                  </span>
                )}
              </span>
              {direction && (
                <span className="hidden shrink-0 rounded-full bg-surface px-2.5 py-0.5 text-[13px] leading-5 text-body sm:inline">
                  {direction.value}
                </span>
              )}
              <span
                aria-hidden="true"
                className="text-muted-foreground transition-colors group-hover:text-primary"
              >
                →
              </span>
            </Link>
          );
        })}
      </section>

      <div className="mt-10 flex flex-col gap-4 rounded-xl bg-surface px-6 py-5 sm:flex-row sm:items-center">
        <div className="flex min-w-0 grow flex-col gap-1">
          <h2 className="text-web-label font-semibold text-ink">
            Looking for more?
          </h2>
          <p className="text-[14px] leading-5 text-body">
            Browse all available and upcoming integrations, and vote for the
            ones you'd like to see next.
          </p>
        </div>
        <a
          className="shrink-0 text-web-label text-link hover:underline"
          href="https://recommand.eu/en/integrations"
        >
          All integrations →
        </a>
      </div>
    </DocsPage>
  );
}

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = integrationsSource.getPage(params.slug);
  if (!page) notFound();

  if (!params.slug || params.slug.length === 0) {
    return (
      <IntegrationsIndex
        description={page.data.description}
        title={page.data.title}
      />
    );
  }

  const MDX = page.data.body;
  const logo = page.data.icon ? integrationLogos[page.data.icon] : undefined;
  const facts = integrationFacts[params.slug[0] ?? ""] ?? [];

  // Previous and next follow the order of the integrations list.
  const pages = getIntegrationPages();
  const index = pages.findIndex((candidate) => candidate.url === page.url);
  const neighbour = (offset: number) => {
    const candidate = pages[index + offset];
    return candidate
      ? { name: integrationName(candidate.data.title), url: candidate.url }
      : undefined;
  };

  return (
    <DocsPage
      breadcrumb={{ enabled: false }}
      className={pageClassName}
      footer={{ enabled: false }}
      full={page.data.full}
      slots={{
        toc: { provider: TOCProvider, main: GuideToc, popover: TOCPopover },
      }}
      tableOfContent={{ footer: <PageFeedback page={page.url} /> }}
      tableOfContentPopover={{ enabled: true, component: <PageBar /> }}
      toc={page.data.toc}
    >
      <JsonLd
        data={techArticle({
          title: page.data.title,
          description: page.data.description,
          trail: [
            { name: "Integrations", path: "/integrations" },
            { name: integrationName(page.data.title), path: page.url },
          ],
        })}
      />
      <header className="flex flex-col gap-6">
        <Breadcrumb current={integrationName(page.data.title)} />
        <div className="flex flex-col gap-4">
          {logo && <LogoTile src={logo} />}
          <h1 className="text-[34px] leading-[40px] font-semibold tracking-[-0.03em] text-ink sm:text-web-h1">
            {integrationName(page.data.title)}
          </h1>
          {page.data.description && (
            <p className="text-web-intro text-body sm:text-web-lede">
              {page.data.description}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3 border-b border-line pb-5">
          <span className="text-[13px] leading-5 text-muted-foreground">
            {readingTime(bodyText(page.data.structuredData))}
          </span>
          <span className="grow" />
          <PageActions markdownUrl={`${page.url}.md`} />
        </div>
        <FactsStrip facts={facts} />
      </header>

      <DocsBody className="guide-body pt-8">
        <MDX components={getMDXComponents()} />
      </DocsBody>

      <GuidePager next={neighbour(1)} previous={neighbour(-1)} />
    </DocsPage>
  );
}

export function generateStaticParams() {
  return integrationsSource.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = integrationsSource.getPage(params.slug);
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
    }),
  };
}
