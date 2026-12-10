import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/faq/breadcrumb";
import { questionCount } from "@/components/faq/count";
import { SupportBox } from "@/components/faq/support-box";
import { getCategories, getFaqCategories } from "@/lib/faq";
import { openGraphFor } from "@/lib/seo";
import { FaqArticleShell } from "../faq-ui";

export function generateStaticParams() {
  return getCategories().map((category) => ({ category }));
}

export async function generateMetadata(props: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await props.params;
  const topic = getFaqCategories().find((c) => c.slug === category);
  const label = topic?.label ?? category;
  return {
    title: `FAQ - ${label}`,
    description: `Frequently asked questions about ${label} with the Recommand Peppol API, answered briefly with links to the relevant guides.`,
    openGraph: openGraphFor(`/faq/${category}`),
  };
}

export default async function FaqCategoryPage(props: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await props.params;
  const categories = getFaqCategories();
  const topic = categories.find((c) => c.slug === category);
  if (!topic) notFound();

  return (
    <FaqArticleShell categories={categories} current={topic.slug}>
      <Breadcrumb
        items={[{ label: "FAQ", href: "/faq" }, { label: topic.label }]}
      />
      <header className="flex flex-col gap-3">
        <h1 className="text-[32px] leading-[38px] font-semibold tracking-tight text-ink md:text-web-h1 md:leading-[48px]">
          {topic.label}
        </h1>
        <p className="text-web-caption text-muted-foreground">
          {questionCount(topic.items.length)}
        </p>
      </header>

      <ul className="flex flex-col border-t border-line">
        {topic.items.map((item) => (
          <li key={item.url}>
            <Link
              href={item.url}
              className="group flex items-center justify-between gap-4 border-b border-line py-4"
            >
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-web-body font-medium text-ink transition-colors group-hover:text-primary">
                  {item.title}
                </span>
                {item.excerpt && (
                  <span className="text-[15px] leading-6 text-body">
                    {item.excerpt}
                  </span>
                )}
              </span>
              <span
                aria-hidden
                className="shrink-0 text-web-body text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <SupportBox title="Question not listed?" tone="tint" className="mt-4" />
    </FaqArticleShell>
  );
}
