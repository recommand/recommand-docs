import type { Node } from "fumadocs-core/page-tree";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageField } from "@/components/shell/page-field";
import { SPEC_URL } from "@/lib/openapi";
import {
  referenceGroupDescriptions,
  referenceGroupNames,
  referenceGroupOrder,
} from "@/lib/reference-groups";
import { referenceSource } from "@/lib/source";
import { CopyCode, CopyField } from "./copy-field";

const BASE_URL = "https://app.recommand.eu/api/v1";

/* Syntax colours of the brand code theme (src/lib/code-theme.ts), written out
   for the two fixed snippets on this page. */
const str = "text-mint-300";
const key = "text-evergreen-200";
const comment = "text-neutral-500";

const verifySample = `# Check that your key works
curl https://app.recommand.eu/api/core/auth/verify \\
  -u "$API_KEY:$API_SECRET"

# { "success": true }`;

const errorSample = `{
  "success": false,
  "errors": {
    "document.buyer.name": ["document.buyer.name: Required"]
  },
  "invalidInputDetails": [
    { "path": "document.buyer.name", "message": "Required" }
  ],
  "requestId": "req_01JFB3Q4ZK8M2N6P7R9S0T1V2W"
}`;

const authMethods = [
  {
    name: "Basic",
    text: "Your API key as username and its secret as password.",
  },
  { name: "JWT", text: "A bearer token you create in Console." },
  {
    name: "OAuth2",
    text: "Exchange a signed JWT assertion for an access token. Enterprise, on request.",
  },
];

const statusCodes = [
  {
    code: "400",
    text: (
      <>
        The request is invalid. Fix the fields named in{" "}
        <code className="font-mono text-[13px]">errors</code>.
      </>
    ),
  },
  { code: "401", text: "Missing or wrong credentials" },
  { code: "403", text: "The credentials may not do this" },
  {
    code: "404",
    text: "The company, document or other resource does not exist",
  },
  {
    code: "409",
    text: "A request with the same idempotency key is still running",
  },
  {
    code: "422",
    text: "The document could not be delivered, or the idempotency key was used for a different request",
  },
  {
    code: "500",
    text: (
      <>
        Something failed on our side. Retry, and contact support with the{" "}
        <code className="font-mono text-[13px]">requestId</code> if it persists.
      </>
    ),
  },
];

/** Endpoint groups in reference order, with their first page and size. */
function getResources() {
  const pages = new Map<string, string[]>();
  for (const page of referenceSource.getPages()) {
    const [group] = page.slugs;
    if (!group || page.slugs.length < 2) continue;
    pages.set(group, [...(pages.get(group) ?? []), page.url]);
  }
  const firstUrl = (group: string, urls: string[]) => {
    const folder = referenceSource.pageTree.children;
    const ordered = flatten(folder).filter((url) => urls.includes(url));
    return ordered[0] ?? urls[0] ?? `/reference/${group}`;
  };

  return referenceGroupOrder.flatMap((slug) => {
    const urls = pages.get(slug);
    if (!urls) return [];
    return [
      {
        slug,
        href: firstUrl(slug, urls),
        name: referenceGroupNames[slug] ?? slug,
        description: referenceGroupDescriptions[slug],
        count: urls.length,
      },
    ];
  });
}

/** Page URLs of the tree in sidebar order. */
function flatten(nodes: Node[]): string[] {
  return nodes.flatMap((node) => {
    if (node.type === "page") return [node.url];
    if (node.type === "folder")
      return [
        ...(node.index ? [node.index.url] : []),
        ...flatten(node.children),
      ];
    return [];
  });
}

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 text-web-h3 font-semibold tracking-[-0.01em] text-ink"
    >
      {children}
    </h2>
  );
}

function CodePanel({
  label,
  aside,
  code,
  children,
}: {
  label: ReactNode;
  aside?: ReactNode;
  code: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-clip rounded-xl bg-code dark:shadow-[inset_0_0_0_1px_var(--color-line-dark)]">
      <div className="flex items-center gap-1 border-b border-line-dark px-3 py-2">
        <span className="rounded-sm bg-white/8 px-3 py-1 text-[13px] leading-5 font-medium text-white">
          {label}
        </span>
        <span className="grow" />
        {aside}
        <CopyCode code={code} />
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-5 text-body-dark">
        {children}
      </pre>
    </div>
  );
}

/** The API reference landing page (Paper: "D04 · API reference · Overview"). */
export function ReferenceOverview() {
  const resources = getResources();
  const total = resources.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="rcmd-api-overview relative mx-auto flex w-full max-w-[1048px] flex-col">
      <PageField className="-inset-x-8 -top-14 xl:-top-14" />
      <header className="relative flex flex-col gap-4 pb-12">
        <p className="text-web-eyebrow font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          API reference
        </p>
        <h1 className="text-[36px] leading-[42px] font-semibold tracking-[-0.035em] text-ink sm:text-web-h1">
          One REST API for every document
        </h1>
        <p className="max-w-[640px] text-web-intro text-body">
          JSON in and out over HTTPS. Every endpoint is described in an OpenAPI
          spec, so you can generate a client in the language you already use.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={SPEC_URL}
            className="inline-flex h-control-web items-center rounded-md bg-primary px-4 text-web-button text-primary-foreground transition-opacity hover:opacity-90"
          >
            Download OpenAPI spec
          </a>
          <a
            href="/llms.txt"
            className="inline-flex h-control-web items-center rounded-md bg-background px-4 text-web-button text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] transition-colors hover:bg-hover"
          >
            llms.txt for your AI assistant
          </a>
        </div>
      </header>

      <div className="grid gap-10 border-t border-line py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
        <div className="flex min-w-0 flex-col gap-10">
          <section className="flex flex-col gap-3">
            <SectionTitle id="base-url">Base URL</SectionTitle>
            <p className="text-web-label font-normal leading-[22px] text-body">
              Every endpoint except the credential check lives under the{" "}
              <code className="font-mono text-[13px]">/api/v1</code> path.
            </p>
            <CopyField value={BASE_URL} />
          </section>
          <section className="flex flex-col gap-3">
            <SectionTitle id="authentication">Authentication</SectionTitle>
            <p className="text-web-label font-normal leading-[22px] text-body">
              Create an API key in Console and send it with Basic auth: the key
              as username, the secret as password. JWT bearer tokens and OAuth2
              with a JWT assertion work too.{" "}
              <Link
                href="/docs/authentication"
                className="font-medium text-link underline underline-offset-2"
              >
                Authentication guide
              </Link>
            </p>
            <div className="flex flex-col rounded-md px-4 py-1 shadow-[inset_0_0_0_1px_var(--line)]">
              {authMethods.map((method, i) => (
                <div
                  key={method.name}
                  className={`flex items-baseline gap-4 py-2.5 ${i > 0 ? "border-t border-line" : ""}`}
                >
                  <span className="w-16 shrink-0 text-[13px] leading-5 font-semibold text-ink">
                    {method.name}
                  </span>
                  <span className="text-[13px] leading-5 text-body">
                    {method.text}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <CodePanel label="cURL" code={verifySample}>
            <span className={comment}># Check that your key works</span>
            {"\ncurl https://app.recommand.eu/api/core/auth/verify \\\n  -u "}
            <span className={str}>"$API_KEY:$API_SECRET"</span>
            {"\n\n"}
            <span className={comment}>
              # {"{"} "success": true {"}"}
            </span>
          </CodePanel>
          <div className="flex flex-col gap-1.5 rounded-xl bg-info-soft px-5 py-4 shadow-[inset_0_0_0_1px_var(--info-line)]">
            <p className="text-web-label font-semibold text-primary">
              Test in a playground team
            </p>
            <p className="text-[14px] leading-[22px] text-body">
              A playground team works like production but delivers nothing, so
              you can build against the real API without sending anything.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-10 border-t border-line py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
        <section className="flex min-w-0 flex-col gap-3">
          <SectionTitle id="errors">Errors</SectionTitle>
          <p className="text-web-label font-normal leading-[22px] text-body">
            Errors use standard HTTP status codes. The body has{" "}
            <code className="font-mono text-[13px]">success: false</code> and an{" "}
            <code className="font-mono text-[13px]">errors</code> object with
            messages per field, and a{" "}
            <code className="font-mono text-[13px]">requestId</code> that
            identifies the request.
          </p>
          <div className="flex flex-col pt-2">
            <div className="flex gap-6 border-b border-line-strong pb-2 text-[12px] leading-4 font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              <span className="w-10 shrink-0">Status</span>
              <span>Meaning</span>
            </div>
            {statusCodes.map((row) => (
              <div
                key={row.code}
                className="flex items-baseline gap-6 border-b border-line py-3"
              >
                <span className="w-10 shrink-0 font-mono text-[13px] leading-5 font-semibold text-ink">
                  {row.code}
                </span>
                <span className="text-[14px] leading-5 text-body">
                  {row.text}
                </span>
              </div>
            ))}
          </div>
        </section>
        <div className="flex min-w-0 flex-col gap-6">
          <CodePanel
            label="Error body"
            code={errorSample}
            aside={
              <span className="px-2 font-mono text-[12px] leading-4 text-muted-foreground-dark">
                400
              </span>
            }
          >
            {"{\n  "}
            <span className={key}>"success"</span>
            {": false,\n  "}
            <span className={key}>"errors"</span>
            {": {\n    "}
            <span className={key}>"document.buyer.name"</span>
            {": ["}
            <span className={str}>"document.buyer.name: Required"</span>
            {"]\n  },\n  "}
            <span className={key}>"invalidInputDetails"</span>
            {": [\n    { "}
            <span className={key}>"path"</span>
            {": "}
            <span className={str}>"document.buyer.name"</span>
            {", "}
            <span className={key}>"message"</span>
            {": "}
            <span className={str}>"Required"</span>
            {" }\n  ],\n  "}
            <span className={key}>"requestId"</span>
            {": "}
            <span className={str}>"req_01JFB3Q4ZK8M2N6P7R9S0T1V2W"</span>
            {"\n}"}
          </CodePanel>
          <div className="flex flex-col gap-2">
            <h3 className="text-web-h4 font-semibold text-ink">Retry safely</h3>
            <p className="text-web-label font-normal leading-[22px] text-body">
              Send documents with an{" "}
              <code className="font-mono text-[13px]">Idempotency-Key</code>{" "}
              header. When a call times out, retry with the same key: you get
              the first response back and the document goes out once.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-web-h4 font-semibold text-ink">
              Keep the request ID
            </h3>
            <p className="text-web-label font-normal leading-[22px] text-body">
              Every response carries a{" "}
              <code className="font-mono text-[13px]">
                Recommand-Request-Id
              </code>{" "}
              header, and a failure also returns it in the body as{" "}
              <code className="font-mono text-[13px]">requestId</code>. Log it
              with your own records: you can look up a request made with an API
              key on the API activity page in Console, and support finds the
              request from its ID.
            </p>
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-6 border-t border-line pt-12">
        <div className="flex items-baseline justify-between gap-4">
          <SectionTitle id="resources">Resources</SectionTitle>
          <span className="text-[13px] leading-5 text-muted-foreground">
            {total} endpoints
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map((item) => (
            <Link
              key={item.slug}
              href={item.href}
              className="flex flex-col gap-1.5 rounded-xl px-5 py-4 shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--line-strong)]"
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-web-label font-semibold text-ink">
                  {item.name}
                </span>
                <span className="text-[12px] leading-4 text-muted-foreground">
                  {item.count}
                </span>
              </span>
              {item.description && (
                <span className="text-[13px] leading-5 text-body">
                  {item.description}
                </span>
              )}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
