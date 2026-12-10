import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countryFacts } from "@/components/country-guides/facts";
import { GuideStepsNav } from "@/components/country-guides/guide-steps-nav";
import { stepGroups } from "@/components/country-guides/steps";
import { flowLabel, siblingLabel } from "@/components/country-guides/summary";
import {
  AsideLinks,
  FactsStrip,
  RelatedEndpoints,
} from "@/components/country-guides/ui";
import { JsonLd } from "@/components/json-ld";
import { getMDXComponents } from "@/components/mdx-components";
import { PageActions } from "@/components/page-actions";
import { PageField } from "@/components/shell/page-field";
import {
  allAnswers,
  answersForCountry,
  countryUrl,
  GUIDE_BASE_URL,
  guideChain,
  guideDescription,
  guideHeading,
  guideIntro,
  guideTitle,
  guideUrl,
  resolveAnswers,
  SITE_URL,
} from "@/lib/country-guides";
import {
  defaultTwitter,
  metaDescription,
  openGraphFor,
  pageTitle,
} from "@/lib/seo";
import { GuideSelector } from "../../../guide-selector";
import { Breadcrumbs } from "../../../guide-ui";

type PageParams = {
  country: string;
  audience: string;
  direction: string;
};

export default async function Page(props: { params: Promise<PageParams> }) {
  const params = await props.params;
  const answers = resolveAnswers(params);
  if (!answers) notFound();

  const { country, audience, direction } = answers;
  const url = guideUrl(answers);
  const chain = guideChain(answers);

  const trail = [
    { href: GUIDE_BASE_URL, label: "Country guides" },
    { href: countryUrl(country), label: country.label },
    { label: `${audience.label}, ${flowLabel(direction).toLowerCase()}` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${SITE_URL}${url}#article`,
        headline: guideHeading(answers),
        description: guideDescription(answers),
        url: `${SITE_URL}${url}`,
        inLanguage: "en",
        isPartOf: {
          "@type": "WebSite",
          name: "Recommand Docs",
          url: SITE_URL,
        },
        about: [
          "Peppol",
          "Electronic invoicing",
          `E-invoicing in ${country.prose}`,
        ],
        audience: {
          "@type": "Audience",
          audienceType: audience.plural,
          geographicArea: {
            "@type": "Country",
            name: country.label,
          },
        },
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

  /* The other five guides for this country: extra crawlable, human-useful links. */
  const siblings = answersForCountry(country).filter(
    (candidate) =>
      candidate.audience.id !== audience.id ||
      candidate.direction.id !== direction.id,
  );

  const groups = stepGroups(chain);
  const stepCount = groups.reduce((sum, group) => sum + group.steps.length, 0);

  return (
    <div className="relative w-full">
      <JsonLd data={jsonLd} />

      <div className="mx-auto flex w-full max-w-[1440px]">
        <aside className="hidden w-[296px] shrink-0 border-r border-line lg:block">
          <div className="sticky top-topbar-web flex max-h-[calc(100dvh-var(--spacing-topbar-web))] flex-col gap-6 overflow-y-auto pt-6 pr-5 pb-12 pl-6">
            <Link
              className="px-3 text-web-label text-link hover:underline"
              href={GUIDE_BASE_URL}
            >
              ← All country guides
            </Link>
            <GuideStepsNav groups={groups} />
          </div>
        </aside>

        <div className="relative flex min-w-0 flex-1">
          <PageField />

          <div className="relative flex min-w-0 flex-1 justify-center px-5 pt-10 pb-24 sm:px-8 xl:px-12">
            <article className="flex w-full min-w-0 max-w-[720px] flex-col gap-6">
              <Breadcrumbs trail={trail} />

              <details className="group rounded-md bg-background shadow-[inset_0_0_0_1px_var(--line)]">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 py-1.5 pr-1.5 pl-3.5 [&::-webkit-details-marker]:hidden">
                  <span className="text-[13px] leading-5 text-muted-foreground">
                    Your answers
                  </span>
                  {[audience.label, country.label, flowLabel(direction)].map(
                    (label) => (
                      <span
                        className="rounded-full bg-active px-2.5 py-0.5 text-[13px] leading-5 font-medium text-primary"
                        key={label}
                      >
                        {label}
                      </span>
                    ),
                  )}
                  <span className="grow" />
                  <span className="rounded-md px-3 py-[5px] text-[13px] leading-5 font-medium text-body shadow-[inset_0_0_0_1px_var(--line)] group-open:bg-hover">
                    <span className="group-open:hidden">Change answers</span>
                    <span className="hidden group-open:inline">Close</span>
                  </span>
                </summary>
                <div className="border-t border-line">
                  <GuideSelector answers={answers} />
                </div>
              </details>

              <header className="flex flex-col gap-3">
                <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.03em] text-ink sm:text-[36px] sm:leading-[44px]">
                  {guideHeading(answers)}
                </h1>
                <p className="text-web-intro text-body sm:text-web-lede">
                  {guideIntro(answers)}
                </p>
              </header>

              <div className="flex flex-wrap items-center gap-3 border-b border-line pb-5">
                <span className="text-[13px] leading-5 text-muted-foreground">
                  {stepCount} sections
                </span>
                <span className="grow" />
                <PageActions markdownUrl={`${url}.md`} />
              </div>

              <FactsStrip facts={countryFacts[country.id]} />

              <details className="rounded-md shadow-[inset_0_0_0_1px_var(--line)] lg:hidden">
                <summary className="cursor-pointer px-4 py-3 text-web-label text-ink">
                  Steps in this guide
                </summary>
                <ol className="flex flex-col gap-1 border-t border-line px-4 py-3">
                  {groups.flatMap((group) =>
                    group.steps.map((step) => (
                      <li key={step.id}>
                        <a
                          className="flex gap-2.5 py-1 text-[14px] leading-5 text-body hover:text-ink"
                          href={`#${step.id}`}
                        >
                          <span className="w-5 shrink-0 font-mono text-[12px] text-muted-foreground">
                            {step.number}
                          </span>
                          {step.label}
                        </a>
                      </li>
                    )),
                  )}
                </ol>
              </details>

              <div className="prose guide-steps max-w-none">
                {chain.map((fragment) => {
                  const MDX = fragment.body;
                  return (
                    <section className="guide-step" key={fragment.info.path}>
                      <MDX components={getMDXComponents()} />
                    </section>
                  );
                })}
              </div>

              <section
                aria-labelledby="other-guides-for-this-country"
                className="mt-8 flex flex-col gap-3 border-t border-line pt-6"
              >
                <h2
                  className="text-web-h4 text-ink"
                  id="other-guides-for-this-country"
                >
                  Other guides for {country.prose}
                </h2>
                <ul className="flex flex-col gap-2">
                  {siblings.map((sibling) => (
                    <li key={guideUrl(sibling)}>
                      <Link
                        className="text-[15px] leading-6 text-link underline decoration-line-strong underline-offset-[3px] hover:decoration-current"
                        href={guideUrl(sibling)}
                      >
                        {guideHeading(sibling)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </article>
          </div>

          <aside className="hidden w-[248px] shrink-0 xl:block">
            <div className="sticky top-topbar-web flex flex-col gap-6 pt-12 pr-6 pl-2">
              <AsideLinks
                links={[
                  ...siblings.map((sibling) => ({
                    href: guideUrl(sibling),
                    label: siblingLabel(sibling),
                  })),
                  {
                    href: "/docs/peppol-network-basics",
                    label: "Peppol network basics",
                  },
                ]}
                title={`More for ${country.label}`}
              />
              <RelatedEndpoints
                endpoints={[
                  {
                    method: "POST",
                    path: "/companies",
                    href: "/reference/companies/create-company",
                  },
                  {
                    method: "POST",
                    path: "/companies/{companyId}/verify",
                    href: "/reference/companies/verify-company",
                  },
                ]}
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams(): PageParams[] {
  return allAnswers().map((answers) => ({
    country: answers.country.id,
    audience: answers.audience.id,
    direction: answers.direction.id,
  }));
}

export async function generateMetadata(props: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const params = await props.params;
  const answers = resolveAnswers(params);
  if (!answers) return {};

  const url = guideUrl(answers);
  const title = guideTitle(answers);
  const description = guideDescription(answers);

  return {
    title: pageTitle(title),
    description: metaDescription(description),
    alternates: { canonical: url },
    openGraph: openGraphFor(url, { title, description, type: "article" }),
    twitter: { ...defaultTwitter, title, description },
  };
}
