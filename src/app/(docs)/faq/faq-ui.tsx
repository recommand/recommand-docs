import Link from "next/link";
import type { ReactNode } from "react";
import { FaqSidebar } from "@/components/faq/faq-sidebar";
import { PageField } from "@/components/shell/page-field";
import type { FaqCategory } from "@/lib/faq";

/**
 * Shell of a FAQ topic or answer page: the FAQ sidebar on the left and a
 * 720px reading column with the brand field behind its header.
 */
export function FaqArticleShell({
  categories,
  current,
  activeUrl,
  children,
}: {
  categories: FaqCategory[];
  current: string;
  activeUrl?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-[1440px]">
      <FaqSidebar
        categories={categories}
        current={current}
        activeUrl={activeUrl}
      />
      <div className="relative flex min-w-0 grow justify-center px-5 pt-8 pb-24 md:px-12 md:pt-10">
        <PageField />
        <article className="relative flex w-full max-w-[720px] min-w-0 flex-col gap-6">
          <Link
            href="/faq"
            className="text-web-label text-link transition-colors hover:text-ink lg:hidden"
          >
            ← All questions
          </Link>
          {children}
        </article>
      </div>
    </div>
  );
}
