import { Radio } from "lucide-react";
import { AcademyPage, AcademyPanel } from "@/learnings/components/AcademyPanel";
import { EventsBrowser } from "@/learnings/components/EventsBrowser";
import { AcademyFooter, JoinBanner } from "@/learnings/components/JoinBanner";
import { PageHero } from "@/learnings/components/PageHero";
import { academyPage } from "@/learnings/content/academy-page";
import { withStatus } from "@/learnings/lib/academy-events";

export const metadata = {
  title: "Events · Seedqura Learnings",
  description: academyPage.events.hero.lede,
};

/** Relative "Live in N days" badges are rendered server-side, so re-render hourly. */
export const revalidate = 3600;

export default function AcademyEventsPage() {
  const { hero, items } = academyPage.events;
  const events = withStatus(items);

  return (
    <AcademyPage>
      <PageHero mesh={hero.mesh} icon={Radio} title={hero.title} lede={hero.lede} />

      <AcademyPanel className="py-8 md:py-9">
        <EventsBrowser events={events} />
      </AcademyPanel>

      <JoinBanner />
      <AcademyFooter />
    </AcademyPage>
  );
}
