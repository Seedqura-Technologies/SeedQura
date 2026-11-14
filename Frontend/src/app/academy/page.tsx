import Link from "next/link";
import {
  AcademyPage,
  AcademyPanel,
  PanelHeading,
} from "@/learnings/components/AcademyPanel";
import { AcademyFooter, JoinBanner } from "@/learnings/components/JoinBanner";
import { LatestContent } from "@/learnings/components/LatestContent";
import { PageHero } from "@/learnings/components/PageHero";
import { TrackCards } from "@/learnings/components/TrackCards";
import {
  JustWrappedStrip,
  UpcomingEventsStrip,
} from "@/learnings/components/UpcomingEventsStrip";
import { Button } from "@/learnings/ui/button";
import { academyPage } from "@/learnings/content/academy-page";

export const revalidate = 3600;

export default function AcademyHomePage() {
  const { hero, tracks, content } = academyPage.home;

  return (
    <AcademyPage>
      <PageHero
        variant="tall"
        mesh={hero.mesh}
        title={hero.title}
        lede={hero.lede}
        primaryAction={{ label: hero.cta, href: hero.ctaHref }}
        secondaryAction={{ label: hero.secondaryCta, href: hero.secondaryCtaHref }}
      />

      <AcademyPanel>
        <div className="academy-container flex flex-col gap-9">
          <PanelHeading title={tracks.title} />
          <TrackCards />
          <div className="flex justify-center">
            <Button
              asChild
              variant="outline"
              className="h-9 rounded-full border-[var(--academy-line)] bg-white px-5 text-[13.5px] font-medium text-[var(--academy-ink)] hover:bg-[var(--academy-page-2)] hover:text-[var(--academy-ink)]"
            >
              <Link href={tracks.ctaHref}>{tracks.cta}</Link>
            </Button>
          </div>
        </div>
      </AcademyPanel>

      <JustWrappedStrip />
      <UpcomingEventsStrip />

      <AcademyPanel>
        <div className="academy-container flex flex-col gap-7">
          <PanelHeading title={content.title} />
          <LatestContent />
          <div className="flex justify-center">
            <Button
              asChild
              variant="outline"
              className="h-9 rounded-full border-[var(--academy-line)] bg-white px-5 text-[13.5px] font-medium text-[var(--academy-ink)] hover:bg-[var(--academy-page-2)] hover:text-[var(--academy-ink)]"
            >
              <Link href={content.ctaHref}>{content.cta}</Link>
            </Button>
          </div>
        </div>
      </AcademyPanel>

      <JoinBanner />
      <AcademyFooter />
    </AcademyPage>
  );
}
