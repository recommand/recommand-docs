import { cn } from "@/lib/cn";
import {
  GITHUB_URL,
  OPENAPI_URL,
  SITE_URL,
  STATUS_URL,
  SUPPORT_URL,
} from "@/lib/urls";

const links = [
  { label: "recommand.eu", href: SITE_URL },
  { label: "GitHub", href: GITHUB_URL },
  { label: "OpenAPI spec", href: OPENAPI_URL },
  { label: "llms.txt", href: "/llms.txt" },
  { label: "Support", href: SUPPORT_URL },
];

/** The quiet footer under every docs page (Paper: "Footer"). */
export function DocsFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("border-t border-line bg-surface", className)}>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center lg:px-6">
        <div className="flex items-center gap-6">
          <a
            href={STATUS_URL}
            className="inline-flex items-center gap-2 text-[13px] leading-5 font-medium text-ink hover:text-primary"
          >
            <span aria-hidden className="size-2 rounded-full bg-mint-400" />
            System status
          </a>
          <span className="text-[13px] leading-5 text-muted-foreground">
            © {new Date().getFullYear()} Recommand
          </span>
        </div>
        <div className="grow" />
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] leading-5 text-body transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
