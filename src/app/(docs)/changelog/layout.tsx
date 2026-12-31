import type { ReactNode } from "react";

/**
 * The changelog renders its own full-width timeline and entry pages under the
 * shared docs header, so it needs no sidebar layout.
 */
export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
