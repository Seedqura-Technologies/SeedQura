import { MediaFrame } from "@/components/cgr/MediaFrame";
import { layout } from "@/content/layout";

export function DataCloud() {
  return (
    <MediaFrame
      ratio={layout.ratios.dataCloud}
      tone="radial-gradient(ellipse at center, #111 0%, #000 70%)"
      label=""
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 400" aria-hidden>
        {Array.from({ length: 220 }).map((_, i) => {
          const x = (i * 97) % 1200;
          const y = (i * 53) % 400;
          const r = 0.6 + (i % 4) * 0.45;
          const o = 0.15 + (i % 7) * 0.08;
          return <circle key={i} cx={x} cy={y} r={r} fill="white" fillOpacity={o} />;
        })}
      </svg>
    </MediaFrame>
  );
}
