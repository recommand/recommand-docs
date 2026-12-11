"use client";

import {
  useComponents,
  useOpenAPI,
  useTypeScriptDefinitions,
} from "fumadocs-openapi";
import {
  type OperationParameters,
  useCodeUsage,
  useOperation,
  useResponseExamples,
} from "fumadocs-openapi/operation";
import { useCopyButton } from "fumadocs-ui/utils/use-copy-button";
import { Check, ChevronRight, Copy } from "lucide-react";
import Link from "next/link";
import { Fragment, type ReactNode, useState } from "react";
import { MethodPill } from "@/components/api/method-pill";
import { Schema } from "@/components/api/schema";
import { RequiredLabel } from "@/components/api/schema/client";
import { cn } from "@/lib/cn";
import { referenceGroupNames } from "@/lib/reference-groups";

/** Request sample languages, in tab order. Ids match api-page.tsx. */
const sampleLanguages = [
  { id: "curl", label: "cURL" },
  { id: "js", label: "JavaScript" },
  { id: "python", label: "Python" },
];

const parameterHeadings: Record<OperationParameters["in"], string> = {
  path: "Path parameters",
  query: "Query parameters",
  header: "Headers",
  cookie: "Cookies",
};

/**
 * One endpoint of the API reference: what to send on the left, a request and
 * a response sample in a sticky column on the right. Rendered by
 * fumadocs-openapi inside its operation context, so the hooks below read the
 * resolved operation.
 */
export function OperationLayout({
  path,
  method,
  description,
  callbacks,
}: {
  path: string;
  method: string;
  description: ReactNode;
  callbacks: ReactNode;
}) {
  const { title, operation } = useOperation();
  const tag = operation.tags?.[0];
  const groupSlug = tag?.replace(/\s+/g, "-").toLowerCase();
  const groupName = groupSlug ? (referenceGroupNames[groupSlug] ?? tag) : null;

  return (
    <div className="rcmd-api not-prose mx-auto grid w-full max-w-[1048px] gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
      <div className="flex min-w-0 flex-col gap-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[13px] leading-5 text-muted-foreground"
        >
          <Link href="/reference" className="hover:text-ink">
            API reference
          </Link>
          {groupName && (
            <>
              <span aria-hidden>/</span>
              <span>{groupName}</span>
            </>
          )}
        </nav>
        <h1 className="text-[32px] leading-[40px] font-semibold tracking-[-0.03em] text-ink sm:text-web-h1">
          {title}
        </h1>
        <EndpointPath method={method} path={path} />
        {description && (
          <div className="rcmd-api-description text-web-body text-body">
            {description}
          </div>
        )}
        <AuthSection />
        <ParameterSections method={method} />
        <BodySection method={method} />
        <ResponsesSection />
        {callbacks}
      </div>
      {/* Sticky, and scrollable on its own when the samples are taller than
          the window, so the last panel stays reachable. */}
      <aside className="flex min-w-0 flex-col gap-4 [scrollbar-width:thin] xl:sticky xl:top-[calc(var(--fd-banner-height,64px)+24px)] xl:max-h-[calc(100dvh-var(--fd-banner-height,64px)-24px)] xl:self-start xl:overflow-y-auto xl:pt-16 xl:pb-6">
        <RequestSample />
        <ResponseSample />
        <TypesPanel method={method} />
      </aside>
    </div>
  );
}

/** Method, full URL with the path parameters marked, and a copy button. */
function EndpointPath({ method, path }: { method: string; path: string }) {
  const { doc } = useOpenAPI();
  const server = doc.dereferenced.servers?.[0]?.url ?? "";
  const [checked, onCopy] = useCopyButton(() =>
    navigator.clipboard.writeText(`${server}${path}`),
  );

  return (
    <div className="flex h-control-web min-w-0 items-center gap-2.5 rounded-md bg-surface ps-1.5 pe-1 shadow-[inset_0_0_0_1px_var(--line)]">
      <MethodPill method={method} />
      <code className="min-w-0 grow truncate font-mono text-[12px] leading-4 text-body">
        <span className="text-muted-foreground">{server}</span>
        {path.split(/(\{[^}]+\})/).map((part, i) =>
          part.startsWith("{") ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: parts of one fixed path
            <span key={i} className="font-semibold text-primary">
              {part}
            </span>
          ) : (
            // biome-ignore lint/suspicious/noArrayIndexKey: parts of one fixed path
            <Fragment key={i}>{part}</Fragment>
          ),
        )}
      </code>
      <button
        type="button"
        onClick={onCopy}
        aria-label="Copy URL"
        className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-sm px-2.5 text-[13px] leading-5 text-muted-foreground transition-colors hover:bg-hover hover:text-ink"
      >
        {checked ? <Check className="size-3.5" /> : null}
        {checked ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function SectionHeading({
  children,
  aside,
  id,
}: {
  children: ReactNode;
  aside?: ReactNode;
  id?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line-strong pb-3">
      <h2
        id={id}
        className="scroll-mt-24 text-web-h4 font-semibold text-ink"
      >
        {children}
      </h2>
      {aside}
    </div>
  );
}

/** A parameter-like row: mono name, type, required or optional, then text. */
function FieldRow({
  name,
  type,
  required,
  children,
}: {
  name: string;
  type: string;
  required?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5 border-b border-line py-4">
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="font-mono text-[13px] leading-5 font-semibold text-ink">
          {name}
        </span>
        <span className="font-mono text-[12px] leading-4 text-muted-foreground">
          {type}
        </span>
        <RequiredLabel required={required} />
      </div>
      {children && (
        <div className="rcmd-api-prose text-web-label font-normal leading-[22px] text-body">
          {children}
        </div>
      )}
    </div>
  );
}

function AuthSection() {
  const { security } = useOperation();
  const { Markdown } = useComponents();
  const schemes = security.flat().filter((item) => item.scheme);
  if (schemes.length === 0) return null;

  return (
    <section className="flex flex-col pt-4">
      <SectionHeading
        id="authorization"
        aside={
          schemes.length > 1 ? (
            <span className="text-[12px] leading-4 text-muted-foreground">
              One of these
            </span>
          ) : undefined
        }
      >
        Authorization
      </SectionHeading>
      {schemes.map(({ key, scheme }) => {
        if (!scheme) return null;
        let name = key;
        let type = scheme.type as string;
        if (scheme.type === "http") {
          name = "Authorization";
          type =
            scheme.scheme === "basic"
              ? "Basic"
              : `Bearer${"bearerFormat" in scheme && scheme.bearerFormat ? ` (${scheme.bearerFormat})` : ""}`;
        } else if (scheme.type === "apiKey") {
          name = scheme.name ?? key;
          type = `${scheme.in} key`;
        }
        return (
          <FieldRow key={key} name={name} type={type} required>
            {scheme.description && <Markdown md={scheme.description} />}
          </FieldRow>
        );
      })}
    </section>
  );
}

function ParameterSections({ method }: { method: string }) {
  const { parameters } = useOperation();
  const { doc } = useOpenAPI();
  const renderers = useSchemaRenderers();

  return parameters.map(({ in: location, items }) => (
    <section key={location} className="flex flex-col">
      <SectionHeading id={`parameters-${location}`}>
        {parameterHeadings[location]}
      </SectionHeading>
      {items.map((param) => {
        if (param.schema == null) return null;
        const schema = doc.resolve(param.schema);
        return (
          <Schema
            key={param.name}
            {...renderers}
            client={{
              name: param.name,
              required: param.required,
              rootId: `parameters-${location}-${param.name}`,
            }}
            root={
              typeof schema === "object"
                ? {
                    ...schema,
                    description: param.description ?? schema.description,
                    deprecated:
                      (param.deprecated ?? false) ||
                      (schema.deprecated ?? false),
                  }
                : schema
            }
            readOnly={method === "get"}
            writeOnly={method !== "get"}
          />
        );
      })}
    </section>
  ));
}

function BodySection({ method }: { method: string }) {
  const { requestBody } = useOperation();
  const { Markdown } = useComponents();
  const renderers = useSchemaRenderers();
  if (!requestBody) return null;
  const [mediaType, content] = Object.entries(requestBody.content)[0] ?? [];
  if (!mediaType) return null;

  return (
    <section className="flex flex-col">
      <SectionHeading
        id="request-body"
        aside={
          <span className="font-mono text-[12px] leading-4 text-muted-foreground">
            {mediaType}
          </span>
        }
      >
        Body
      </SectionHeading>
      {requestBody.description && (
        <div className="rcmd-api-prose pt-4 text-web-label font-normal leading-[22px] text-body">
          <Markdown md={requestBody.description} />
        </div>
      )}
      {content?.schema && (
        <Schema
          {...renderers}
          client={{
            name: "body",
            as: "body",
            required: requestBody.required,
            rootId: "request-body-schema",
          }}
          root={content.schema}
          readOnly={method === "get"}
          writeOnly={method !== "get"}
        />
      )}
    </section>
  );
}

function statusTone(status: string) {
  if (status.startsWith("2")) return "bg-success";
  if (status.startsWith("5")) return "bg-destructive";
  return "bg-warning";
}

/** One row per status code. A row with a body schema opens to show it. */
function ResponsesSection() {
  const { responses } = useOperation();
  const { Markdown } = useComponents();
  const renderers = useSchemaRenderers();
  const [open, setOpen] = useState<string | null>(null);
  if (responses.length === 0) return null;

  return (
    <section className="flex flex-col">
      <SectionHeading id="responses">Responses</SectionHeading>
      {responses.map(({ status, response, content }) => {
        const schema = Object.values(content)[0]?.schema;
        const isOpen = open === status;
        const row = (
          <>
            <span
              aria-hidden
              className={cn("mt-1.5 size-2 shrink-0", statusTone(status))}
            />
            <span className="w-9 shrink-0 font-mono text-[13px] leading-5 font-semibold text-ink">
              {status}
            </span>
            <div className="rcmd-api-prose min-w-0 grow text-web-label font-normal leading-[22px] text-body">
              {response.description ? (
                <Markdown md={response.description} />
              ) : null}
            </div>
          </>
        );

        return (
          <div key={status} className="border-b border-line">
            {schema ? (
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : status)}
                className="group flex w-full items-start gap-3 py-3.5 text-start"
              >
                {row}
                <ChevronRight
                  aria-hidden
                  className={cn(
                    "mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:text-ink",
                    isOpen && "rotate-90",
                  )}
                />
              </button>
            ) : (
              <div className="flex items-start gap-3 py-3.5">{row}</div>
            )}
            {schema && isOpen && (
              <div className="mb-4 rounded-md px-4 shadow-[inset_0_0_0_1px_var(--line)] [&>div>div:last-child]:border-b-0">
                <Schema
                  {...renderers}
                  client={{
                    name: "response",
                    as: "body",
                    rootId: `response-${status}`,
                  }}
                  root={schema}
                  readOnly
                />
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

function useSchemaRenderers() {
  const { Markdown, CodeBlock } = useComponents();
  return {
    renderMarkdown: (md: string) => <Markdown md={md} />,
    renderCodeblock: (props: { lang: string; code: string }) => (
      <CodeBlock {...props} />
    ),
  };
}

/** Dark panel with a tab row, shared by the request and response samples. */
function SamplePanel({
  tabs,
  active,
  onSelect,
  label,
  copyText,
  onClose,
  children,
}: {
  tabs: { id: string; label: ReactNode }[];
  active: string;
  onSelect: (id: string) => void;
  label?: string;
  copyText?: string;
  onClose?: () => void;
  children: ReactNode;
}) {
  const [checked, onCopy] = useCopyButton(() => {
    if (copyText) void navigator.clipboard.writeText(copyText);
  });

  return (
    <div className="rcmd-sample overflow-clip rounded-xl bg-code dark:shadow-[inset_0_0_0_1px_var(--color-line-dark)]">
      <div className="flex items-center gap-1 border-b border-line-dark px-3 py-2">
        {label && (
          <span className="ps-1 pe-2 text-[13px] leading-5 font-medium text-ink-dark">
            {label}
          </span>
        )}
        {label && <span className="grow" />}
        <div role="tablist" className="flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === active}
              onClick={() => onSelect(tab.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-sm px-3 py-1 text-[13px] leading-5 transition-colors",
                tab.id === active
                  ? "bg-white/8 font-medium text-white"
                  : "text-muted-foreground-dark hover:text-ink-dark",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {!label && <span className="grow" />}
        {copyText !== undefined && (
          <button
            type="button"
            onClick={onCopy}
            className="rounded-sm px-2 py-1 text-[13px] leading-5 text-muted-foreground-dark transition-colors hover:text-ink-dark"
          >
            {checked ? "Copied" : "Copy"}
          </button>
        )}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-expanded
            aria-label="Hide types"
            className="rounded-sm p-1 text-muted-foreground-dark transition-colors hover:text-ink-dark"
          >
            <ChevronRight aria-hidden className="size-4 rotate-90" />
          </button>
        )}
      </div>
      <div className="max-h-[460px] overflow-auto">{children}</div>
    </div>
  );
}

function RequestSample() {
  const [active, setActive] = useState(sampleLanguages[0].id);
  const code = useCodeUsage(active);
  const { CodeBlock } = useComponents();
  const lang = active === "curl" ? "bash" : active === "js" ? "js" : "python";

  return (
    <SamplePanel
      tabs={sampleLanguages}
      active={active}
      onSelect={setActive}
      copyText={code ?? ""}
    >
      {code ? <CodeBlock lang={lang} code={code} /> : null}
    </SamplePanel>
  );
}

function ResponseSample() {
  const tabs = useResponseExamples();
  const [active, setActive] = useState<string | undefined>(undefined);
  const { CodeBlock } = useComponents();
  if (tabs.length === 0) return null;
  const current = tabs.find((tab) => tab.code === active) ?? tabs[0];
  const example = current.examples?.[0];
  const json =
    example !== undefined ? JSON.stringify(example.sample, null, 2) : undefined;

  return (
    <SamplePanel
      label="Response"
      tabs={tabs.map((tab) => ({
        id: tab.code,
        label: (
          <>
            {tab.code === current.code && (
              <span
                aria-hidden
                className={cn("size-1.5", statusTone(tab.code))}
              />
            )}
            <span className="font-mono text-[12px]">{tab.code}</span>
          </>
        ),
      }))}
      active={current.code}
      onSelect={setActive}
    >
      {json ? (
        <CodeBlock lang="json" code={json} />
      ) : (
        <p className="px-5 py-4 text-[13px] leading-5 text-muted-foreground-dark">
          No body.
        </p>
      )}
    </SamplePanel>
  );
}

/**
 * TypeScript definitions of the request body and the successful responses,
 * generated from their schemas. Closed by default, so the samples above stay
 * in view.
 */
function TypesPanel({ method }: { method: string }) {
  const { requestBody, responses } = useOperation();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | undefined>(undefined);
  const { CodeBlock } = useComponents();

  const items: {
    id: string;
    label: ReactNode;
    name: string;
    schema: unknown;
    response: boolean;
  }[] = [];
  const bodySchema = requestBody
    ? Object.values(requestBody.content)[0]?.schema
    : undefined;
  if (bodySchema && method.toLowerCase() !== "get") {
    items.push({
      id: "request",
      label: "Request body",
      name: "RequestBody",
      schema: bodySchema,
      response: false,
    });
  }
  for (const { status, content } of responses) {
    const schema = Object.values(content)[0]?.schema;
    if (!status.startsWith("2") || !schema) continue;
    items.push({
      id: status,
      label: (
        <>
          Response <span className="font-mono text-[12px]">{status}</span>
        </>
      ),
      name: `Response${status}`,
      schema,
      response: true,
    });
  }

  const current = items.find((item) => item.id === active) ?? items[0];
  // Generated only once the panel is open.
  const code = useTypeScriptDefinitions(
    (open ? current?.schema : undefined) as Parameters<
      typeof useTypeScriptDefinitions
    >[0],
    {
      name: current?.name ?? "Schema",
      readOnly: current?.response ?? false,
      writeOnly: !(current?.response ?? false),
    },
  );
  if (!current) return null;

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={false}
        className="flex items-center justify-between rounded-xl bg-code px-4 py-3 text-[13px] leading-5 font-medium text-ink-dark transition-colors hover:bg-code/90 dark:shadow-[inset_0_0_0_1px_var(--color-line-dark)]"
      >
        TypeScript types
        <ChevronRight
          aria-hidden
          className="size-4 text-muted-foreground-dark"
        />
      </button>
    );
  }

  return (
    <SamplePanel
      label="Types"
      tabs={items.map(({ id, label }) => ({ id, label }))}
      active={current.id}
      onSelect={setActive}
      copyText={code ?? ""}
      onClose={() => setOpen(false)}
    >
      {code ? (
        <CodeBlock lang="ts" code={code} />
      ) : (
        <p className="px-5 py-4 text-[13px] leading-5 text-muted-foreground-dark">
          No definitions for this schema.
        </p>
      )}
    </SamplePanel>
  );
}
