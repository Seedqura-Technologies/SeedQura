import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AcademyPage, AcademyPanel, PanelHeading } from "@/learnings/components/AcademyPanel";
import { AcademyFooter, JoinBanner } from "@/learnings/components/JoinBanner";
import { MeshGradient } from "@/learnings/components/MeshGradient";
import { PageHero } from "@/learnings/components/PageHero";
import { academyPage } from "@/learnings/content/academy-page";

export const metadata = {
  title: "Communities · Seedqura Learnings",
  description: academyPage.communities.hero.lede,
};

export default function AcademyCommunitiesPage() {
  const { hero, title, items } = academyPage.communities;

  return (
    <AcademyPage>
      <PageHero mesh={hero.mesh} title={hero.title} lede={hero.lede} />

      <AcademyPanel>
        <div className="academy-container flex flex-col gap-8">
          <PanelHeading title={title} />

          <div className="academy-grid-cards">
            {items.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="academy-card group flex flex-col overflow-hidden"
              >
                <MeshGradient variant={item.mesh} className="aspect-16/9 w-full" />
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <h3 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[var(--academy-ink)] transition-colors group-hover:text-[var(--academy-cyan)]">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[var(--academy-muted)]">
                    {item.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[13px] font-medium text-[var(--academy-cyan)]">
                    View track
                    <ArrowRight className="size-3.5" strokeWidth={2} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </AcademyPanel>

      <JoinBanner />
      <AcademyFooter />
    </AcademyPage>
  );
}
