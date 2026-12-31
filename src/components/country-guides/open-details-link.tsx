"use client";

import { type ReactNode, useEffect } from "react";

/**
 * A link to a collapsed <details> element on the same page. A plain hash link
 * scrolls to a closed <details> without opening it, so this opens it first,
 * also when the page is opened with that hash in the URL.
 */
export function OpenDetailsLink({
  target,
  className,
  children,
}: {
  target: string;
  className?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (window.location.hash !== `#${target}`) return;
    const details = document.getElementById(target);
    if (details instanceof HTMLDetailsElement) {
      details.open = true;
      details.scrollIntoView();
    }
  }, [target]);

  return (
    <a
      className={className}
      href={`#${target}`}
      onClick={() => {
        const details = document.getElementById(target);
        if (details instanceof HTMLDetailsElement) details.open = true;
      }}
    >
      {children}
    </a>
  );
}
