import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { HiddenHeader } from "@/components/shell/page-bar";
import { referenceSource } from "@/lib/source";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={referenceSource.pageTree}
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
