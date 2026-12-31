import { HomeLayout } from "fumadocs-ui/layouts/home";
import type { ReactNode } from "react";
import { DocsFooter } from "@/components/shell/docs-footer";
import { DocsHeader } from "@/components/shell/docs-header";
import { baseOptions } from "@/lib/layout.shared";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <HomeLayout {...baseOptions()} slots={{ header: DocsHeader }}>
      {children}
      <DocsFooter />
    </HomeLayout>
  );
}
