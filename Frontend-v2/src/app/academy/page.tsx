import { AcademyPage, AcademyPanel, PanelHeading } from "@/components/academy/AcademyPanel";
import { AcademyFooter, JoinBanner } from "@/components/academy/JoinBanner";
import { LatestContent } from "@/components/academy/LatestContent";
import { PageHero } from "@/components/academy/PageHero";
import { TrackCards } from "@/components/academy/TrackCards";
import {
  JustWrappedStrip,
  UpcomingEventsStrip,
} from "@/components/academy/UpcomingEventsStrip";
import { Button } from "@/components/ui/button";
import { academyPage } from "@/content/academy-page";
import Link from "next/link";

/** The events strip renders relative date badges server-side, so re-render hourly. */
export const revalidate = 3600;

/**
 * Home IA (Seedqura Learnings):
 * 1. Hero — craft promise
 * 2. Tracks — who we teach → courses
 * 3. Just wrapped — proof (clinic weekend held)
 * 4. Upcoming — next enrollable moments
 * 5. From the floor — content / briefs
 * 6. Join
 */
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
