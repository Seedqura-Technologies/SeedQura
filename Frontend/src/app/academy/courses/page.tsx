import { CoursesAbout } from "@/learnings/components/CoursesAbout";
import { AcademyPage } from "@/learnings/components/AcademyPanel";
import { CourseTrack } from "@/learnings/components/CourseTrack";
import { AcademyFooter, JoinBanner } from "@/learnings/components/JoinBanner";
import { PageHero } from "@/learnings/components/PageHero";
import { academyPage } from "@/learnings/content/academy-page";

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
