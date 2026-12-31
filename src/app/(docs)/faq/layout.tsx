import type { ReactNode } from "react";

/**
 * The FAQ pages render their own layout (index, or sidebar plus reading
 * column) under the shared docs header, so no nested docs layout here.
 */
export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
