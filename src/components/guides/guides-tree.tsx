import type * as PageTree from "fumadocs-core/page-tree";
import { docsSource, integrationsSource } from "@/lib/source";

/**
 * The sidebar of the Guides section. It is the docs tree from
 * content/docs/meta.json with two additions that meta.json cannot express:
 *
 * - the "Integrations" link becomes a folder holding the integration pages,
 *   so /integrations/* shows the same sidebar with its page highlighted;
 * - tools that are coming soon are listed under "Tools" as plain labels.
 *
 * The docs and integrations layouts both render this tree.
 */
export function guidesTree(): PageTree.Root {
  const docsTree = docsSource.pageTree;
  const integrations = integrationsSource.pageTree;

  // "Exact Online Integration" reads as "Exact Online" inside the folder.
  const integrationPages = integrations.children
    .filter(
      (node): node is PageTree.Item =>
        node.type === "page" && node.url !== "/integrations",
    )
    .map((node) => ({
      ...node,
      name:
        typeof node.name === "string"
          ? node.name.replace(/\s+Integration$/i, "")
          : node.name,
    }));

  const children: PageTree.Node[] = [];
  for (const node of docsTree.children) {
    if (node.type === "page" && node.url === "/integrations") {
      children.push({
        type: "folder",
        name: "Integrations",
        index: { type: "page", name: "Integrations", url: "/integrations" },
        children: integrationPages,
      });
      children.push(soon("TypeScript SDK"), soon("CLI"));
      continue;
    }
    children.push(node);
  }

  return { ...docsTree, children };
}

/** A tool that is not available yet: a quiet label with a "Soon" badge. */
function soon(name: string): PageTree.Separator {
  return {
    type: "separator",
    name: (
      <span data-sidebar-soon className="flex w-full items-center gap-2">
        <span className="grow">{name}</span>
        <span className="rounded-sm px-1.5 text-[11px] leading-4 font-semibold text-muted-foreground shadow-[inset_0_0_0_1px_var(--line)]">
          Soon
        </span>
      </span>
    ),
  };
}
