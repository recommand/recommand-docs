import { DocsBody } from "fumadocs-ui/page";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/faq/breadcrumb";
import { Pager } from "@/components/faq/pager";
import { SupportBox } from "@/components/faq/support-box";
import { getMDXComponents } from "@/components/mdx-components";
import { PageActions } from "@/components/page-actions";
import { getFaqCategories } from "@/lib/faq";
import { bodyText, metaDescription, pageSeo, pageTitle } from "@/lib/seo";
import { faqSource } from "@/lib/source";
import { FaqArticleShell } from "../../faq-ui";

/** How many other questions of the topic to suggest under an answer. */
const RELATED = 3;

export function generateStaticParams() {
  return faqSource.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await props.params;
  const page = faqSource.getPage([category, slug]);
  if (!page) return {};
  return {
    title: pageTitle(page.data.title),
    description: metaDescription(
      page.data.excerpt || page.data.description,
      ...bodyText(page.data.structuredData),
    ),
    ...pageSeo(page.url, {
      title: page.data.title,
      type: "article",
      image: "page",
    }),
  };
}

function formatDate(value: unknown): string | null {
  if (!value) return null;
  const date = new Date(value as string | Date);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function FaqQuestionPage(props: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await props.params;
  const page = faqSource.getPage([category, slug]);
  if (!page) notFound();

  const categories = getFaqCategories();
  const topic = categories.find((c) => c.slug === category);
  const items = topic?.items ?? [];
  const categoryLabel = topic?.label ?? page.data.category ?? category;

  // Neighbours in the topic, and the next few questions after this one
  // (wrapping around) as related reading.
  const index = items.findIndex((item) => item.url === page.url);
  const previous = index > 0 ? items[index - 1] : undefined;
  const next =
    index >= 0 && index < items.length - 1 ? items[index + 1] : undefined;
  const related = items
    .map((_, i) => items[(index + 1 + i) % items.length])
    .filter((item) => item.url !== page.url)
    .slice(0, RELATED);

  const updated = formatDate(page.data.updatedAt);
  const MDX = page.data.body;

  return (
    <FaqArticleShell
      categories={categories}
      current={category}
      activeUrl={page.url}
    >
      <Breadcrumb
        items={[
          { label: "FAQ", href: "/faq" },
          { label: categoryLabel, href: `/faq/${category}` },
        ]}
      />
      <header className="flex flex-col gap-3">
        <h1 className="text-[30px] leading-[36px] font-semibold tracking-tight text-ink md:text-[36px] md:leading-[44px]">
          {page.data.title}
        </h1>
        {page.data.excerpt && (
          <p className="text-web-intro text-body">{page.data.excerpt}</p>
        )}
      </header>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-6">
        <span className="text-web-caption text-muted-foreground">
          {updated ? `Updated ${updated}` : ""}
        </span>
        <PageActions markdownUrl={`${page.url}.md`} />
      </div>

      <DocsBody>
        <MDX components={getMDXComponents()} />
      </DocsBody>

      {related.length > 0 && (
        <section
          aria-labelledby="related-questions"
          className="flex flex-col pt-4"
        >
          <h2
            id="related-questions"
            className="pb-3 text-web-eyebrow uppercase tracking-eyebrow text-muted-foreground"
          >
            Related questions
          </h2>
          {related.map((item) => (
            <Link
              key={item.url}
              href={item.url}
              className="group flex items-center justify-between gap-4 border-t border-line py-3 last:border-b"
            >
              <span className="text-web-body text-ink transition-colors group-hover:text-primary">
                {item.title}
              </span>
              <span
                aria-hidden
                className="shrink-0 text-web-body text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
              >
                →
              </span>
            </Link>
          ))}
        </section>
      )}

      <SupportBox title="Still stuck?" tone="tint" />

      <Pager
        previous={
          previous && {
            title: previous.title,
            url: previous.url,
            label: "Previous",
          }
        }
        next={next && { title: next.title, url: next.url, label: "Next" }}
      />
    </FaqArticleShell>
  );
}
