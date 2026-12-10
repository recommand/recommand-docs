import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countryFacts } from "@/components/country-guides/facts";
import { CodeSquare, FactsStrip } from "@/components/country-guides/ui";
import { JsonLd } from "@/components/json-ld";
import { PageField } from "@/components/shell/page-field";
import {
  answersForCountry,
  type Country,
  countries,
  countryUrl,
  findCountry,
  GUIDE_BASE_URL,
  guideDescription,
  guideHeading,
  guideUrl,
  SITE_URL,
} from "@/lib/country-guides-data";
import { metaDescription, openGraphFor } from "@/lib/seo";
import { GuidePicker } from "../guide-picker";
import { Breadcrumbs, Eyebrow } from "../guide-ui";

type PageParams = { country: string };

function pageTitle(country: Country): string {
  return `Peppol e-invoicing in ${country.prose}`;
}

function pageDescription(country: Country): string {
  return `How to put a ${country.company} on the Peppol network with Recommand: identifiers, verification, document formats, sending and receiving. ${country.hint}`;
}

export default async function CountryIndex(props: {
  params: Promise<PageParams>;
}) {
  const params = await props.params;
  const country = findCountry(params.country);
  if (!country) notFound();

  const trail = [
    { href: GUIDE_BASE_URL, label: "Country guides" },
    { label: country.label },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: pageTitle(country),
        description: pageDescription(country),
        url: `${SITE_URL}${countryUrl(country)}`,
        hasPart: answersForCountry(country).map((answers) => ({
          "@type": "TechArticle",
          headline: guideHeading(answers),
          url: `${SITE_URL}${guideUrl(answers)}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: trail.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.label,
          ...(crumb.href ? { item: `${SITE_URL}${crumb.href}` } : {}),
        })),
      },
    ],
  };

  const others = countries.filter((candidate) => candidate.id !== country.id);

  return (
    <div className="relative w-full">
      <JsonLd data={jsonLd} />
      <PageField height={380} />

      <div className="relative mx-auto flex w-full max-w-[1100px] flex-col gap-10 px-5 pt-10 pb-20 sm:pt-14 xl:px-0">
        <header className="flex max-w-[720px] flex-col gap-4">
          <Breadcrumbs trail={trail} />
          <div className="flex items-center gap-3 pt-2">
            <CodeSquare code={country.code ?? "+30"} size="md" />
            <Eyebrow>Country guide</Eyebrow>
          </div>
          <h1 className="text-[34px] leading-[40px] font-semibold tracking-[-0.03em] text-ink sm:text-web-h1">
            {pageTitle(country)}
          </h1>
          <p className="text-web-intro text-body sm:text-web-lede">
            {country.hint} Answer the two remaining questions to get the guide
            for your situation.
          </p>
        </header>

        <FactsStrip facts={countryFacts[country.id]} />

        <GuidePicker initial={{ country: country.id }} />

        <section
          aria-labelledby="country-guides"
          className="flex flex-col gap-4 pt-4"
        >
          <h2 className="text-web-h2 text-ink" id="country-guides">
            All {answersForCountry(country).length} guides for {country.prose}
          </h2>
          <div className="border-t border-line">
            {answersForCountry(country).map((answers) => (
              <Link
                className="group flex items-start gap-4 border-b border-line py-4"
                href={guideUrl(answers)}
                key={guideUrl(answers)}
              >
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="text-web-label font-semibold text-ink transition-colors group-hover:text-primary">
                    {guideHeading(answers)}
                  </span>
                  <span className="line-clamp-2 text-[14px] leading-5 text-body">
                    {guideDescription(answers)}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="pt-0.5 text-muted-foreground transition-colors group-hover:text-primary"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="other-countries"
          className="flex flex-col gap-3"
        >
          <Eyebrow>
            <span id="other-countries">Other countries</span>
          </Eyebrow>
          <div className="flex flex-wrap gap-2">
            {others.map((other) => (
              <Link
                className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-[14px] leading-5 text-body shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-hover hover:text-ink"
                href={countryUrl(other)}
                key={other.id}
              >
                <CodeSquare code={other.code ?? "+30"} />
                Peppol e-invoicing in {other.prose}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function generateStaticParams(): PageParams[] {
  return countries.map((country) => ({ country: country.id }));
}

export async function generateMetadata(props: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const params = await props.params;
  const country = findCountry(params.country);
  if (!country) return {};

  const title = pageTitle(country);
  const description = pageDescription(country);
  return {
    title,
    description: metaDescription(description),
    alternates: { canonical: countryUrl(country) },
    openGraph: openGraphFor(countryUrl(country), { title, description }),
  };
}
