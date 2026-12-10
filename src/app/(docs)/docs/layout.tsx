import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { guidesTree } from "@/components/guides/guides-tree";
import { HiddenHeader } from "@/components/shell/page-bar";
import { PageField } from "@/components/shell/page-field";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={guidesTree()}
      nav={{ title: false }}
      searchToggle={{ enabled: false }}
      themeSwitch={{ enabled: false }}
      sidebar={{ collapsible: false }}
      slots={{ header: HiddenHeader }}
      containerProps={{ className: "relative isolate" }}
    >
      {/* Behind the page header; the sidebar paints over its left part. */}
      <PageField className="-z-10" />
      {children}
    </DocsLayout>
  );
}
