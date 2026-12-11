"use client";

import { HomeLayout, useHomeLayout } from "fumadocs-ui/layouts/home";
import type { ReactNode } from "react";
import { DocsFooter } from "@/components/shell/docs-footer";
import { DocsHeader } from "@/components/shell/docs-header";
import { baseOptions } from "@/lib/layout.shared";

/** True when rendered inside a docs route group, which brings its own shell. */
function useInsideLayout() {
  try {
    // biome-ignore lint/correctness/useHookAtTopLevel: always called once per render; the try only catches the error it throws outside a layout
    useHomeLayout();
    return true;
  } catch {
    return false;
  }
}

/**
 * The 404 page shows in two places: inside a route group when a page calls
 * notFound(), where the group's layout already renders the header and
 * footer, and on its own for a URL that matches no route. Only the second
 * case needs the shell added here.
 */
export function NotFoundShell({ children }: { children: ReactNode }) {
  if (useInsideLayout()) return children;
  return (
    <HomeLayout {...baseOptions()} slots={{ header: DocsHeader }}>
      {children}
      <DocsFooter />
    </HomeLayout>
  );
}
