import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { guidesTree } from "@/components/guides/guides-tree";
import { HiddenHeader } from "@/components/shell/page-bar";

/** Integrations are part of Guides, so they share its sidebar. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={guidesTree()}
      nav={{ title: false }}
      searchToggle={{ enabled: false }}
      themeSwitch={{ enabled: false }}
      sidebar={{ collapsible: false }}
      slots={{ header: HiddenHeader }}
    >
      {children}
    </DocsLayout>
  );
}
