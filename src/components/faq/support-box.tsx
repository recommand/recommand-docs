import { cn } from "@/lib/cn";
import { SUPPORT_URL } from "@/lib/urls";

const DISCORD_URL = "https://discord.com/invite/a2tcQYA3ew";

/**
 * The closing call to support. `surface` closes the FAQ index; `tint` closes
 * a single answer.
 */
export function SupportBox({
  title,
  tone = "surface",
  className,
}: {
  title: string;
  tone?: "surface" | "tint";
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "flex flex-col gap-5 rounded-xl px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8",
        tone === "surface"
          ? "bg-surface md:px-8 md:py-6"
          : "bg-active shadow-[inset_0_0_0_1px_var(--line-tint)]",
        className,
      )}
    >
      <div className="flex flex-col gap-0.5">
        <p
          className={`text-web-h4 ${tone === "surface" ? "text-ink" : "text-primary"}`}
        >
          {title}
        </p>
        <p className="text-[15px] leading-6 text-body">
          Email support is included in every paid plan. For quick help, ask the
          community on{" "}
          <a
            href={DISCORD_URL}
            className="font-medium text-link underline decoration-line-strong underline-offset-4 hover:decoration-current"
          >
            Discord
          </a>
          .
        </p>
      </div>
      <a
        href={SUPPORT_URL}
        className="inline-flex h-control-web shrink-0 items-center self-start rounded-md bg-primary px-4 text-web-button text-primary-foreground transition-opacity hover:opacity-90 sm:self-auto"
      >
        Contact support
      </a>
    </aside>
  );
}
