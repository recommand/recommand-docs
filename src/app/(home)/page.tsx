import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { CodeSample } from "@/components/home/code-sample";
import { SearchTrigger } from "@/components/search-trigger";
import { compareChangelog } from "@/lib/changelog-order";
import { cn } from "@/lib/cn";
import { markdownToPlainText } from "@/lib/markdown-text";
import { openGraphFor } from "@/lib/seo";
import { changelogSource } from "@/lib/source";
import { OPENAPI_URL } from "@/lib/urls";

export const metadata: Metadata = {
  title: "Peppol API Documentation",
  description:
    "Guides, API reference and country guides for sending and receiving documents over Peppol and email. Send your first invoice in the playground in minutes.",
  openGraph: openGraphFor("/"),
};

/*
 * The docs home (Paper: "D01 · Docs home", "M01 · Docs home · mobile").
 */

const gutter = "px-5 md:px-10 xl:px-16";

const popularLinks = [
  { label: "Quickstart", href: "/docs/quickstart" },
  { label: "Sending invoices", href: "/docs/sending-invoices" },
  { label: "Webhooks", href: "/docs/working-with-webhooks" },
  {
    label: "Peppol address format",
    href: "/docs/peppol-network-basics#1-peppol-ids",
  },
];

const quickstartSteps = [
  "Create a playground team in Console",
  "Copy an API key and secret",
  "Send a test invoice and open it in Console",
];

const sendSample = {
  curl: `curl https://app.recommand.eu/api/v1/$COMPANY_ID/send \\
  -u "$API_KEY:$API_SECRET" \\
  -H 'Idempotency-Key: "INV-2026-0912"' \\
  -H "Content-Type: application/json" \\
  -d '{
    "recipient": "0208:0477889997",
    "documentType": "invoice",
    "document": {
      "invoiceNumber": "INV-2026-0912",
      "issueDate": "2026-12-10",
      "buyer": { "name": "Noordkaai Logistics NV", "country": "BE", ... },
      "lines": [{
        "name": "Pallet racking, 4 levels",
        "quantity": "6",
        "netPriceAmount": "420.00",
        "vat": { "percentage": "21.00" }
      }]
    }
  }'`,
  javascript: `const response = await fetch(
  \`https://app.recommand.eu/api/v1/\${companyId}/send\`,
  {
    method: "POST",
    headers: {
      Authorization: "Basic " + btoa(\`\${apiKey}:\${apiSecret}\`),
      "Content-Type": "application/json",
      "Idempotency-Key": '"INV-2026-0912"',
    },
    body: JSON.stringify({
      recipient: "0208:0477889997",
      documentType: "invoice",
      document: {
        invoiceNumber: "INV-2026-0912",
        issueDate: "2026-12-10",
        buyer: { name: "Noordkaai Logistics NV", country: "BE" /* ... */ },
        lines: [{
          name: "Pallet racking, 4 levels",
          quantity: "6",
          netPriceAmount: "420.00",
          vat: { percentage: "21.00" },
        }],
      },
    }),
  },
);`,
  python: `import requests

response = requests.post(
    f"https://app.recommand.eu/api/v1/{company_id}/send",
    auth=(api_key, api_secret),
    headers={"Idempotency-Key": '"INV-2026-0912"'},
    json={
        "recipient": "0208:0477889997",
        "documentType": "invoice",
        "document": {
            "invoiceNumber": "INV-2026-0912",
            "issueDate": "2026-12-10",
            "buyer": {"name": "Noordkaai Logistics NV", "country": "BE"},  # ...
            "lines": [{
                "name": "Pallet racking, 4 levels",
                "quantity": "6",
                "netPriceAmount": "420.00",
                "vat": {"percentage": "21.00"},
            }],
        },
    },
)`,
};

const paths = [
  {
    eyebrow: "For software vendors",
    title: "Put your customers on Peppol",
    body: "Register each customer as a company, verify it, and send and receive on their behalf from one API key.",
    links: [
      { label: "Managing companies", href: "/docs/managing-companies" },
      { label: "Company verification", href: "/docs/company-verification" },
      { label: "Receiving documents", href: "/docs/receiving-documents" },
      { label: "Webhooks", href: "/docs/working-with-webhooks" },
    ],
  },
  {
    eyebrow: "For your own company",
    title: "Connect your ERP or accounting",
    body: "Use a ready integration, or send from your own system and let Recommand handle Peppol, email and validation.",
    links: [
      { label: "Integrations", href: "/integrations" },
      { label: "Sending invoices", href: "/docs/sending-invoices" },
      {
        label: "Email delivery",
        href: "/docs/email-delivery-and-notifications",
      },
      { label: "Country guides", href: "/getting-started" },
    ],
  },
];

const topics = [
  {
    label: "Send",
    links: [
      { label: "Sending invoices", href: "/docs/sending-invoices" },
      { label: "Sending credit notes", href: "/docs/sending-credit-notes" },
      { label: "Self-billing", href: "/docs/self-billing" },
      {
        label: "Discounts and surcharges",
        href: "/docs/discounts-and-surcharges",
      },
    ],
  },
  {
    label: "Receive",
    links: [
      { label: "Receiving documents", href: "/docs/receiving-documents" },
      { label: "Webhooks", href: "/docs/working-with-webhooks" },
      { label: "Rules", href: "/docs/rules" },
      { label: "Suppliers and labels", href: "/docs/suppliers-and-labels" },
    ],
  },
  {
    label: "Set up",
    links: [
      { label: "Authentication", href: "/docs/authentication" },
      { label: "Managing companies", href: "/docs/managing-companies" },
      { label: "Company verification", href: "/docs/company-verification" },
      { label: "Troubleshooting", href: "/docs/troubleshooting-guide" },
    ],
  },
  {
    label: "Peppol",
    links: [
      { label: "Peppol network basics", href: "/docs/peppol-network-basics" },
      { label: "UBL format guide", href: "/docs/ubl-format-guide" },
      {
        label: "Standards and compliance",
        href: "/docs/peppol-standards-and-compliance",
      },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

const tools: {
  title: string;
  body: string;
  href?: string;
  detail?: string;
}[] = [
  {
    title: "MCP server",
    body: "Let an AI assistant look up recipients and send documents.",
    href: "/docs/mcp",
    detail: "app.recommand.eu/mcp",
  },
  {
    title: "OpenAPI spec",
    body: "Generate a client in any language.",
    href: OPENAPI_URL,
    detail: "app.recommand.eu/openapi",
  },
  {
    title: "TypeScript SDK",
    body: "An official client for TypeScript and JavaScript.",
  },
  {
    title: "CLI",
    body: "A command-line tool for the Recommand API.",
  },
];

function getLatestChanges() {
  return [...changelogSource.getPages()]
    .sort((a, b) =>
      compareChangelog(
        { date: a.data.date, slug: a.slugs.at(-1) ?? "" },
        { date: b.data.date, slug: b.slugs.at(-1) ?? "" },
      ),
    )
    .slice(0, 3)
    .map((page) => ({
      title: page.data.title,
      description: page.data.description
        ? markdownToPlainText(page.data.description)
        : undefined,
      url: page.url,
      date: page.data.date
        ? new Date(page.data.date).toISOString().slice(0, 10)
        : null,
    }));
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-web-eyebrow tracking-eyebrow text-muted-foreground uppercase">
      {children}
    </p>
  );
}

function RuleLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between border-t border-line py-3 last:border-b"
    >
      <span className="text-web-label font-normal text-ink transition-colors group-hover:text-primary">
        {children}
      </span>
      <span
        aria-hidden
        className="text-web-label font-normal text-muted-foreground transition-transform group-hover:translate-x-[2px] group-hover:text-primary"
      >
        →
      </span>
    </Link>
  );
}

/** The dithered field behind the hero, faded towards the copy and the page. */
function HeroField() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 right-0 h-[480px] w-full max-w-[900px]"
    >
      <div className="absolute inset-0 bg-[url(/brand/field-light.png)] bg-[length:100%_100%] bg-center dark:hidden" />
      <div className="absolute inset-0 hidden bg-[url(/brand/field-dark.png)] bg-cover bg-[position:70%_40%] opacity-[0.14] dark:block" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-background)_0%,transparent_45%),linear-gradient(180deg,transparent_55%,var(--color-background)_100%)]" />
    </div>
  );
}

export default function HomePage() {
  const latestChanges = getLatestChanges();

  return (
    <div className="mx-auto w-full max-w-[1440px]">
      {/* Hero */}
      <section
        className={cn(
          "relative flex flex-col gap-4 overflow-hidden border-b border-line pt-12 pb-10 md:gap-6 md:pt-24 md:pb-16",
          gutter,
        )}
      >
        <HeroField />
        <div className="relative">
          <Eyebrow>Recommand docs</Eyebrow>
        </div>
        <h1 className="relative max-w-[720px] text-[40px] leading-[44px] font-semibold tracking-tight text-ink md:text-web-display">
          Build on Recommand
        </h1>
        <p className="relative max-w-[560px] text-web-body text-body md:text-web-lede">
          Guides, API reference and country guides for sending and receiving
          documents over Peppol and email. Your first invoice in the playground
          takes a few minutes.
        </p>
        <div className="relative flex flex-col gap-4 pt-2">
          <SearchTrigger className="max-w-[560px]" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[13px] leading-5 text-muted-foreground">
              Popular:
            </span>
            {popularLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] leading-5 text-link underline decoration-1 underline-offset-[3px] hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quickstart */}
      <section
        className={cn(
          "flex flex-col gap-8 py-12 md:py-24 lg:flex-row lg:gap-16",
          gutter,
        )}
      >
        <div className="flex shrink-0 flex-col gap-4 lg:w-[380px]">
          <Eyebrow>Quickstart</Eyebrow>
          <h2 className="text-web-h3 text-ink md:text-web-h2">
            Your first invoice, in the playground
          </h2>
          <p className="text-web-body text-body">
            A playground team behaves like production, but nothing leaves
            Recommand. Switch to a live team when you are ready.
          </p>
          <ol className="flex flex-col gap-[10px] pt-2">
            {quickstartSteps.map((step, i) => (
              <li key={step} className="flex items-center gap-[10px]">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-sm bg-primary text-web-eyebrow text-primary-foreground">
                  {i + 1}
                </span>
                <span className="text-web-label font-normal text-ink">
                  {step}
                </span>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-3 pt-4 sm:flex-row">
            <Link
              href="/docs/quickstart"
              className="inline-flex h-control-web items-center justify-center rounded-md bg-primary px-4 text-web-button text-primary-foreground transition-opacity hover:opacity-90"
            >
              Open the quickstart
            </Link>
            <Link
              href="/reference"
              className="hidden h-control-web items-center justify-center rounded-md px-4 text-web-button text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)] transition-colors hover:bg-hover sm:inline-flex"
            >
              API reference
            </Link>
          </div>
        </div>
        <CodeSample
          className="order-first grow lg:order-none"
          tabs={[
            { label: "cURL", code: sendSample.curl },
            { label: "JavaScript", code: sendSample.javascript },
            { label: "Python", code: sendSample.python },
          ]}
        />
      </section>

      {/* Two ways in */}
      <section
        className={cn(
          "flex flex-col gap-12 pb-12 md:pb-24 lg:flex-row lg:gap-0",
          gutter,
        )}
      >
        {paths.map((path, i) => (
          <div
            key={path.title}
            className={cn(
              "flex flex-1 basis-0 flex-col gap-4",
              i === 0 ? "lg:border-r lg:border-line lg:pr-12" : "lg:pl-12",
            )}
          >
            <Eyebrow>{path.eyebrow}</Eyebrow>
            <h2 className="text-web-h3 text-ink md:text-web-h2">
              {path.title}
            </h2>
            <p className="text-web-body text-body">{path.body}</p>
            <div className="flex flex-col pt-2">
              {path.links.map((link) => (
                <RuleLink key={link.href} href={link.href}>
                  {link.label}
                </RuleLink>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Guides by topic */}
      <section
        className={cn(
          "flex flex-col gap-6 bg-surface py-12 md:gap-10 md:py-24",
          gutter,
        )}
      >
        <h2 className="text-web-h3 text-ink md:text-web-h2">Guides by topic</h2>
        <div className="hidden gap-8 md:grid md:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <div key={topic.label} className="flex flex-col">
              <div className="border-b-2 border-line-strong pb-3">
                <Eyebrow>{topic.label}</Eyebrow>
              </div>
              {topic.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-line py-3 text-web-label font-normal text-ink transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col md:hidden">
          {topics.map((topic) => (
            <details
              key={topic.label}
              className="group border-t border-line last:border-b"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between py-3 [&::-webkit-details-marker]:hidden">
                <span className="text-web-label font-semibold text-ink">
                  {topic.label}
                </span>
                <span className="flex items-center gap-2 text-[13px] leading-5 text-muted-foreground">
                  {topic.links.length} guides
                  <span
                    aria-hidden
                    className="transition-transform group-open:rotate-90"
                  >
                    →
                  </span>
                </span>
              </summary>
              <div className="flex flex-col pb-2">
                {topic.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="py-2 pl-3 text-web-label font-normal text-body hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Tools and latest changes */}
      <section
        className={cn(
          "flex flex-col gap-12 py-12 md:py-24 lg:flex-row lg:gap-16",
          gutter,
        )}
      >
        <div className="flex flex-1 basis-0 flex-col gap-6">
          <h2 className="text-web-h3 text-ink">Tools</h2>
          <div className="flex flex-col">
            {tools.map((tool) => {
              const content = (
                <>
                  <span className="flex grow flex-col gap-0.5">
                    <span className="text-web-label font-semibold text-ink transition-colors group-hover:text-primary">
                      {tool.title}
                    </span>
                    <span className="text-[13px] leading-5 text-muted-foreground">
                      {tool.body}
                    </span>
                  </span>
                  {tool.detail ? (
                    <span className="hidden font-mono text-[12px] leading-4 text-body sm:inline">
                      {tool.detail}
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-sm px-2 py-0.5 text-web-eyebrow font-medium tracking-normal text-muted-foreground normal-case shadow-[inset_0_0_0_1px_var(--color-line)]">
                      Coming soon
                    </span>
                  )}
                </>
              );
              const row =
                "flex items-center gap-4 border-t border-line py-4 last:border-b";
              return tool.href ? (
                <a
                  key={tool.title}
                  href={tool.href}
                  className={cn(row, "group")}
                >
                  {content}
                </a>
              ) : (
                <div key={tool.title} className={row}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-1 basis-0 flex-col gap-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-web-h3 text-ink">Latest changes</h2>
            <Link
              href="/changelog"
              className="text-web-label text-link hover:text-ink"
            >
              Full changelog →
            </Link>
          </div>
          <div className="flex flex-col">
            {latestChanges.map((entry) => (
              <Link
                key={entry.url}
                href={entry.url}
                className="group flex flex-col gap-1 border-t border-line py-4 last:border-b sm:flex-row sm:gap-5"
              >
                {entry.date && (
                  <span className="w-[88px] shrink-0 font-mono text-[12px] leading-5 text-muted-foreground">
                    {entry.date}
                  </span>
                )}
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-web-label font-semibold text-ink transition-colors group-hover:text-primary">
                    {entry.title}
                  </span>
                  {entry.description && (
                    <span className="line-clamp-2 text-[13px] leading-5 text-muted-foreground">
                      {entry.description}
                    </span>
                  )}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
