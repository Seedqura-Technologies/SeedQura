import { AcademyPage } from "@/learnings/components/AcademyPanel";
import { ContentCollections, ContentFeatured } from "@/learnings/components/ContentFeatured";
import { AcademyFooter, JoinBanner } from "@/learnings/components/JoinBanner";
import { PageHero } from "@/learnings/components/PageHero";
import { academyPage } from "@/learnings/content/academy-page";

export const metadata = {
  title: "Content · Seedqura Learnings",
  description: academyPage.content.hero.lede,
};

export default function AcademyContentPage() {
  const { hero } = academyPage.content;

  return (
    <AcademyPage>
      <PageHero mesh={hero.mesh} title={hero.title} lede={hero.lede} />
      <ContentFeatured />
      <ContentCollections />
      <JoinBanner />
      <AcademyFooter />
    </AcademyPage>
  );
}
