import type { Metadata } from "next";
import { FaqBrowser } from "@/components/faq/faq-browser";
import { SupportBox } from "@/components/faq/support-box";
import { JsonLd } from "@/components/json-ld";
import { PageField } from "@/components/shell/page-field";
import { getFaqCategories } from "@/lib/faq";
import { openGraphFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Peppol and the Recommand API: addressing, sending, receiving, VAT, security, pricing and getting started.",
  openGraph: openGraphFor("/faq"),
};

export default function FaqIndex() {
  // Topic order follows content/faq/meta.json (editorial), not alphabetical.
  const categories = getFaqCategories();
  const totalQuestions = categories.reduce(
    (sum, category) => sum + category.items.length,
    0,
  );

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: categories
      .flatMap((category) => category.items)
      .map((item) => ({
        "@type": "Question",
        name: item.title,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.excerpt || "",
        },
      })),
  };

  return (
    <div className="relative">
      <JsonLd data={faqJsonLd} />
      <PageField height={380} />
      <div className="relative mx-auto flex w-full max-w-[1088px] flex-col gap-16 px-5 pt-12 pb-24 md:px-16 md:pt-16">
        <header className="flex max-w-[640px] flex-col gap-3">
          <p className="text-web-eyebrow uppercase tracking-eyebrow text-muted-foreground">
            Help
          </p>
          <h1 className="text-[36px] leading-[42px] font-semibold tracking-tight text-ink md:text-web-h1 md:leading-[48px]">
            Frequently asked questions
          </h1>
          <p className="text-web-intro text-body md:text-web-lede">
            Short answers about Peppol, the API and running Recommand in
            production. {totalQuestions} questions in {categories.length}{" "}
            topics.
          </p>
        </header>

        <FaqBrowser categories={categories} />

        <SupportBox title="Question not listed?" />
      </div>
    </div>
  );
}
