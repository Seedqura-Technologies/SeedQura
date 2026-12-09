import { CoursesAbout } from "@/components/academy/CoursesAbout";
import { AcademyPage } from "@/components/academy/AcademyPanel";
import { CourseTrack } from "@/components/academy/CourseTrack";
import { AcademyFooter, JoinBanner } from "@/components/academy/JoinBanner";
import { PageHero } from "@/components/academy/PageHero";
import { academyPage } from "@/content/academy-page";

export const metadata = {
  title: "Courses · Seedqura Learnings",
  description: academyPage.courses.hero.lede,
};

export default function AcademyCoursesPage() {
  const { hero, tracks } = academyPage.courses;

  return (
    <AcademyPage>
      <PageHero
        variant="tall"
        mesh={hero.mesh}
        title={hero.title}
        subtitle={hero.subtitle}
        lede={hero.lede}
      />

      <CoursesAbout />

      {tracks.map((track) => (
        <CourseTrack
          key={track.id}
          eyebrow={track.eyebrow}
          title={track.title}
          lede={track.lede}
          courses={track.courses}
        />
      ))}

      <JoinBanner />
      <AcademyFooter />
    </AcademyPage>
  );
}
