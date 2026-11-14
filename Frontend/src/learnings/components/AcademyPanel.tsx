import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/learnings/lib/cn";

/** Vertical stack that every academy route uses for its gutters + rhythm. */
export function AcademyPage({ className, children }: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-4 px-(--academy-gutter) pt-1", className)}>
      {children}
    </div>
  );
}

/** White rounded sheet — the OpenAI Academy content panel. */
export function AcademyPanel({ className, children, ...props }: React.ComponentProps<"section">) {
  return (
    <section className={cn("academy-panel px-4 py-8 sm:px-8 md:py-12 lg:py-14", className)} {...props}>
      {children}
    </section>
  );
}

export function PanelHeading({
  title,
  lede,
  align = "center",
  className,
}: {
  title: string;
  lede?: string;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2.5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.15] font-semibold tracking-[-0.03em] text-[var(--academy-ink)]">
        {title}
      </h2>
      {lede ? (
        <p
          className={cn(
            "text-[15px] leading-relaxed text-[var(--academy-muted)]",
            align === "center" && "max-w-2xl",
          )}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}

/** Cyan eyebrow used above section titles and on cards. */
export function Eyebrow({ className, children }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-[11.5px] font-semibold tracking-[0.1em] text-[var(--academy-cyan)] uppercase",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SeeAllLink({
  href,
  label = "See all",
  className,
}: {
  href: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-0.5 text-[13.5px] font-medium text-[var(--academy-ink-2)] transition-colors hover:text-[var(--academy-cyan)]",
        className,
      )}
    >
      {label}
      <ChevronRight className="size-3.5" strokeWidth={2} />
    </Link>
  );
}
