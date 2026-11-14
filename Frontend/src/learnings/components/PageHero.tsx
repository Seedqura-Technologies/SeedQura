import type { LucideIcon } from "lucide-react";
import { cn } from "@/learnings/lib/cn";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import { Button } from "@/learnings/ui/button";
import { CtaLink } from "@/learnings/lib/cta-link";
import type { MeshVariant } from "@/learnings/content/academy-page";

type HeroAction = { label: string; href: string };

/**
 * Full-bleed rounded mesh banner.
 * `tall` is the home hero; `compact` is the per-route page banner.
 */
export function PageHero({
  variant = "compact",
  mesh,
  icon: Icon,
  title,
  lede,
  subtitle,
  primaryAction,
  secondaryAction,
  className,
}: {
  variant?: "tall" | "compact";
  mesh: MeshVariant;
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  lede?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  className?: string;
}) {
  const tall = variant === "tall";

  return (
    <MeshGradient
      variant={mesh}
      animate
      className={cn(
        "relative overflow-hidden rounded-2xl",
        tall ? "min-h-[20rem] md:min-h-[22.5rem]" : "min-h-[10rem] md:min-h-[11.5rem]",
        className,
      )}
    >
      <div
        className={cn(
          "relative flex h-full flex-col justify-center gap-4 px-6 sm:px-10",
          tall ? "py-14 md:py-16" : "py-9 md:py-11",
        )}
      >
        {Icon ? (
          <Icon className="size-7 text-white/90" strokeWidth={1.75} aria-hidden />
        ) : null}

        <h1
          className={cn(
            "font-semibold tracking-[-0.035em] text-white",
            tall
              ? "max-w-3xl text-[clamp(2.1rem,5vw,3.25rem)] leading-[1.05]"
              : "max-w-2xl text-[clamp(1.6rem,3.4vw,2.4rem)] leading-[1.1]",
          )}
        >
          {title}
        </h1>

        {subtitle ? (
          <p className="max-w-2xl text-[clamp(1.05rem,1.8vw,1.35rem)] font-medium text-white/95">
            {subtitle}
          </p>
        ) : null}

        {lede ? (
          <p
            className={cn(
              "text-white/90",
              tall ? "max-w-2xl text-[15.5px] leading-relaxed md:text-base" : "max-w-xl text-[14.5px] leading-relaxed",
            )}
          >
            {lede}
          </p>
        ) : null}

        {primaryAction || secondaryAction ? (
          <div className="mt-2 flex flex-wrap items-center gap-2.5">
            {primaryAction ? (
              <Button
                asChild
                className="h-10 rounded-full bg-white px-5 text-[14px] font-medium text-[var(--academy-ink)] shadow-[0_1px_2px_rgba(16,24,40,0.08)] hover:bg-white/90"
              >
                <CtaLink href={primaryAction.href}>{primaryAction.label}</CtaLink>
              </Button>
            ) : null}
            {secondaryAction ? (
              <Button
                asChild
                variant="outline"
                className="h-10 rounded-full border-white/55 bg-white/10 px-5 text-[14px] font-medium text-white hover:bg-white/20 hover:text-white"
              >
                <CtaLink href={secondaryAction.href}>{secondaryAction.label}</CtaLink>
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </MeshGradient>
  );
}
