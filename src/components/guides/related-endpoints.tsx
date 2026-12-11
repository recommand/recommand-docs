import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { MethodPill } from "@/components/api/method-pill";
import { referenceSource } from "@/lib/source";

type Endpoint = { url: string; title: string; method: string; path: string };

/**
 * "In the API reference" box under "On this page" (Paper: D02). Lists the
 * endpoints a guide uses, from its `endpoints` frontmatter: reference paths
 * such as `sending/send-document`. Each row shows the method and the path,
 * and links to the reference page.
 */
export function RelatedEndpoints({ endpoints }: { endpoints?: string[] }) {
  const items = (endpoints ?? []).map(resolve);
  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-2.5 rounded-lg bg-surface p-4">
      <p className="text-[13px] leading-5 font-semibold text-ink">
        In the API reference
      </p>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.url}>
            <Link
              href={item.url}
              title={item.title}
              className="group -mx-1.5 flex items-center gap-2 rounded-md px-1.5 py-1 hover:bg-hover"
            >
              <MethodPill method={item.method} className="w-10" />
              <span className="truncate font-mono text-[12px] leading-4 text-body group-hover:text-ink">
                {item.path}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Looks up a reference page and the operation it documents. An unknown
 * path fails the build, so a renamed endpoint cannot leave a dead link.
 */
function resolve(slug: string): Endpoint {
  const page = referenceSource.getPage(slug.split("/"));
  if (!page) {
    throw new Error(`Unknown endpoint in guide frontmatter: ${slug}`);
  }
  const file = path.join(process.cwd(), "content/reference", `${slug}.mdx`);
  const match = readFileSync(file, "utf8").match(
    /"path":"([^"]+)","method":"([a-z]+)"/,
  );
  if (!match) {
    throw new Error(`No operation found in reference page: ${slug}`);
  }
  return {
    url: page.url,
    title: page.data.title,
    method: match[2],
    // Drop the shared prefix, as the reference sidebar does: /api/v1/companies
    // reads /companies, /api/core/auth/verify reads /core/auth/verify.
    path: match[1].replace(/^\/api(\/v1)?(?=\/)/, ""),
  };
}
