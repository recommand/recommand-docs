import { HomeLayout } from "fumadocs-ui/layouts/home";
import type { ReactNode } from "react";
import { LayoutTransitionGuard } from "@/components/layout-transition-guard";
import { DocsFooter } from "@/components/shell/docs-footer";
import { DocsHeader } from "@/components/shell/docs-header";
import { baseOptions } from "@/lib/layout.shared";

export default function DocsRootLayout({ children }: { children: ReactNode }) {
  return (
    <HomeLayout {...baseOptions()} slots={{ header: DocsHeader }}>
      <LayoutTransitionGuard />
      {children}
      <DocsFooter />
    </HomeLayout>
  );
}
