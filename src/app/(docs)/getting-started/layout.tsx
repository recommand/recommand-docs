import type { ReactNode } from "react";

/**
 * The country guides draw their own columns: the hub pages are full width
 * under the top bar, and a guide has its own step list instead of the docs
 * sidebar. So no fumadocs docs layout here.
 */
export default function Layout({ children }: { children: ReactNode }) {
  return <div className="relative flex w-full flex-1 flex-col">{children}</div>;
}
