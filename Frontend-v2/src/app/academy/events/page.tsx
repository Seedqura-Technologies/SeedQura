import { Radio } from "lucide-react";
import { AcademyPage, AcademyPanel } from "@/components/academy/AcademyPanel";
import { EventsBrowser } from "@/components/academy/EventsBrowser";
import { AcademyFooter, JoinBanner } from "@/components/academy/JoinBanner";
import { PageHero } from "@/components/academy/PageHero";
import { academyPage } from "@/content/academy-page";
import { withStatus } from "@/lib/academy-events";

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
