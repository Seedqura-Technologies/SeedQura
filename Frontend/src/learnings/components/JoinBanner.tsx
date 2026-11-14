import Link from "next/link";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import { Button } from "@/learnings/ui/button";
import { CtaLink } from "@/learnings/lib/cta-link";
import { academyPage } from "@/learnings/content/academy-page";

export function JoinBanner() {
  const { joinBanner } = academyPage;

  return (
    <MeshGradient
      variant={joinBanner.mesh}
      animate
      className="overflow-hidden rounded-2xl px-6 py-12 sm:px-10 md:py-14"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="max-w-2xl text-[clamp(1.5rem,3vw,2.15rem)] leading-[1.12] font-semibold tracking-[-0.035em] text-white">
          {joinBanner.title}
        </h2>
        <p className="max-w-xl text-[14.5px] leading-relaxed text-white/90">{joinBanner.lede}</p>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5">
          <Button
            asChild
            className="h-10 rounded-full bg-white px-5 text-[14px] font-medium text-[var(--academy-ink)] hover:bg-white/90"
          >
            <CtaLink href={joinBanner.ctaHref}>{joinBanner.cta}</CtaLink>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-10 rounded-full border-white/55 bg-white/10 px-5 text-[14px] font-medium text-white hover:bg-white/20 hover:text-white"
          >
            <CtaLink href={joinBanner.secondaryCtaHref}>{joinBanner.secondaryCta}</CtaLink>
          </Button>
        </div>
      </div>
    </MeshGradient>
  );
}

export function AcademyFooter() {
  const { footer } = academyPage;

  return (
    <footer className="flex flex-col gap-3 px-1 pt-4 sm:flex-row sm:items-center sm:justify-between">
      <nav className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[var(--academy-muted)]">
        {footer.links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="transition-colors hover:text-[var(--academy-ink)]"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <Link
        href={footer.lab.href}
        className="text-[13px] font-medium text-[var(--academy-cyan)] hover:underline"
      >
        ← {footer.lab.label}
      </Link>
    </footer>
  );
}
