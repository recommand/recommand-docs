import type { Metadata } from "next";
import Link from "next/link";
import { OpenDetailsLink } from "@/components/country-guides/open-details-link";
import { CodeSquare } from "@/components/country-guides/ui";
import { JsonLd } from "@/components/json-ld";
import { PageField } from "@/components/shell/page-field";
import {
  allAnswers,
  answersForCountry,
  countries,
  countryUrl,
  GUIDE_BASE_URL,
  guideHeading,
  guideTitle,
  guideUrl,
  SITE_URL,
} from "@/lib/country-guides-data";
import { openGraphFor } from "@/lib/seo";
import { GuidePicker } from "./guide-picker";
import { Eyebrow } from "./guide-ui";

const title = "Go live in your country";
const description =
  "Answer three questions and get the Peppol integration guide for your situation: one company or many, where they are registered, which way documents flow.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: GUIDE_BASE_URL },
  openGraph: openGraphFor(GUIDE_BASE_URL, { title, description }),
};

export default function GettingStartedIndex() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${SITE_URL}${GUIDE_BASE_URL}`,
    hasPart: allAnswers().map((answers) => ({
      "@type": "TechArticle",
      headline: guideHeading(answers),
      url: `${SITE_URL}${guideUrl(answers)}`,
    })),
  };

  return (
    <div className="relative w-full">
      <JsonLd data={jsonLd} />
      <PageField height={380} />

      <div className="relative mx-auto flex w-full max-w-[1100px] flex-col gap-12 px-5 pt-12 pb-20 sm:pt-16 xl:px-0">
        <header className="flex max-w-[720px] flex-col gap-4">
          <Eyebrow>Country guides</Eyebrow>
          <h1 className="text-[34px] leading-[40px] font-semibold tracking-[-0.03em] text-ink sm:text-web-h1">
            {title}
          </h1>
          <p className="text-web-intro text-body sm:text-web-lede">
            Tried the quickstart? Going live takes different steps depending on
            how many companies you set up, where they are registered and which
            way documents flow. Answer three questions and get only the steps
            that apply to you.
          </p>
        </header>

        <GuidePicker />

        <section
          aria-labelledby="by-country"
          className="flex flex-col gap-6 pt-4"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-web-h2 text-ink" id="by-country">
              By country
            </h2>
            <OpenDetailsLink
              className="text-web-label text-link hover:underline"
              target="all-guides"
            >
              All {allAnswers().length} guides →
            </OpenDetailsLink>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((country) => (
              <Link
                className="flex flex-col gap-3 rounded-xl p-6 shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--line-strong)]"
                href={countryUrl(country)}
                key={country.id}
              >
                <span className="flex items-center justify-between">
                  <CodeSquare code={country.code ?? "+30"} size="md" />
                  {country.code && (
                    <span className="font-mono text-[12px] leading-4 text-muted-foreground">
                      {country.short.split(" · ")[0]}
                    </span>
                  )}
                </span>
                <span className="text-web-h4 text-ink">{country.label}</span>
                <span className="text-[13px] leading-5 text-body">
                  {country.hint}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/*
          Every combination, spelled out. Collapsed, because the picker above is
          how a person gets here, but the links are in the HTML either way, so
          each guide is reachable in one hop from this page.
        */}
        <details className="group border-t border-line pt-6" id="all-guides">
          <summary className="cursor-pointer text-web-label text-body marker:text-muted-foreground hover:text-ink">
            All {allAnswers().length} guides
          </summary>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((country) => (
              <div key={country.id}>
                <Eyebrow>{country.label}</Eyebrow>
                <ul className="mt-3 flex flex-col gap-2">
                  {answersForCountry(country).map((answers) => (
                    <li key={guideUrl(answers)}>
                      <Link
                        className="text-[14px] leading-5 text-body transition-colors hover:text-ink"
                        href={guideUrl(answers)}
                      >
                        {guideTitle(answers)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
