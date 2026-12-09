import { AcademyPage } from "@/components/academy/AcademyPanel";
import { ContentCollections, ContentFeatured } from "@/components/academy/ContentFeatured";
import { AcademyFooter, JoinBanner } from "@/components/academy/JoinBanner";
import { PageHero } from "@/components/academy/PageHero";
import { academyPage } from "@/content/academy-page";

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
