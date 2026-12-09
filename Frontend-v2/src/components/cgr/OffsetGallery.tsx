import { Reveal } from "@/components/motion/Reveal";
import { MediaFrame } from "@/components/cgr/MediaFrame";
import { layout } from "@/content/layout";

export function OffsetGallery() {
  return (
    <section className="bg-black" style={{ paddingBlock: "var(--section-y)" }} aria-label="Media gallery">
      <div className="page-shell-wide">
        <Reveal y={36}>
          <div className="offset-gallery">
            <div className="offset-gallery__driver">
              <MediaFrame
                ratio={layout.ratios.driver}
                tone="radial-gradient(80% 70% at 50% 28%, #3a5a7a 0%, #152030 50%, #070b10 100%)"
                label="Driver still"
              >
                <div className="absolute inset-x-[22%] top-[18%] h-[28%] rounded-full bg-white/10 blur-2xl" />
              </MediaFrame>
            </div>

            <div className="offset-gallery__tech">
              <MediaFrame ratio={layout.ratios.techCard} tone="#ffffff" label="">
                <svg
                  className="absolute inset-0 h-full w-full p-[8%]"
                  viewBox="0 0 400 320"
                  aria-hidden
                >
                  <path
                    d="M40 220 C 100 80, 180 60, 240 140 S 340 260, 380 160"
                    fill="none"
                    stroke="black"
                    strokeWidth="1.4"
                    strokeOpacity="0.7"
                  />
                  <path
                    d="M30 250 L 120 250 L 140 180 L 220 180 L 240 120 L 320 120"
                    fill="none"
                    stroke="black"
                    strokeWidth="1"
                    strokeOpacity="0.35"
                  />
                  {[80, 140, 200, 260].map((x) => (
                    <circle
                      key={x}
                      cx={x}
                      cy={200 - (x % 70)}
                      r="3"
                      fill="black"
                      fillOpacity="0.55"
                    />
                  ))}
                  <text
                    x="32"
                    y="40"
                    fill="black"
                    fillOpacity="0.45"
                    fontSize="11"
                    fontFamily="var(--font-geist-sans), sans-serif"
                  >
                    SESSION TRACE
                  </text>
                </svg>
              </MediaFrame>
            </div>

            <div className="offset-gallery__garage">
              <MediaFrame
                ratio={layout.ratios.garage}
                tone="radial-gradient(90% 80% at 60% 30%, #3a3a38 0%, #141414 55%, #050505 100%)"
                label="Garage / strategy"
              >
                <div className="absolute left-[18%] top-[40%] h-[28%] w-[58%] rounded-[30%] bg-white/10 blur-xl" />
              </MediaFrame>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
