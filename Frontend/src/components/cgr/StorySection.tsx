import { Reveal } from "@/components/cgr/motion/Reveal";
import { StoryCollage } from "@/components/cgr/StoryCollage";
import { cgrPage } from "@/content/cgr-page";
import { measured } from "@/content/cgr-layout";

export function StorySection() {
  const { id, title, paragraphs } = cgrPage.story;

  return (
    <section
      id={id}
      className="scroll-mt-32 bg-black"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div
        className="mx-auto px-[var(--page-gutter)]"
        style={{ maxWidth: measured.text.maxWidthPx + 48 }}
      >
        <Reveal>
          <h2 className="section-title text-center text-white">{title}</h2>
          <div className="mt-8 space-y-6 text-left md:mt-10">
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="body-copy text-white/78"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Full-bleed measured collage — not inside text rail */}
      <div className="mt-16 md:mt-20 lg:mt-24">
        <StoryCollage />
      </div>
    </section>
  );
}
