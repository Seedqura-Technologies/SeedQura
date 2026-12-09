import { MediaFrame } from "@/components/cgr/MediaFrame";
import { cgrPage } from "@/content/cgr-page";
import { layout } from "@/content/layout";

export function CarSchematic() {
  const { callouts } = cgrPage.data;

  return (
    <MediaFrame
      ratio={layout.ratios.schematic}
      tone="radial-gradient(ellipse at center, #151515 0%, #050505 70%)"
      label="Sensor schematic"
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 450"
        aria-hidden
      >
        <g
          fill="none"
          stroke="white"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinejoin="round"
        >
          <ellipse cx="500" cy="225" rx="280" ry="78" />
          <path d="M260 225 L320 190 L420 175 L580 175 L680 190 L740 225 L680 260 L580 275 L420 275 L320 260 Z" />
          <ellipse cx="340" cy="160" rx="48" ry="18" />
          <ellipse cx="340" cy="290" rx="48" ry="18" />
          <ellipse cx="660" cy="160" rx="48" ry="18" />
          <ellipse cx="660" cy="290" rx="48" ry="18" />
          <rect x="455" y="195" width="90" height="60" rx="8" />
          <path d="M740 225 L820 210 L840 225 L820 240 Z" />
          <path d="M250 210 L220 200 L210 225 L220 250 L250 240" />
        </g>

        {callouts.map((c) => (
          <g key={c.label}>
            <line
              x1={`${c.x * 10}`}
              y1={`${c.y * 4.5}`}
              x2={500}
              y2={225}
              stroke="white"
              strokeOpacity="0.25"
              strokeWidth="0.8"
            />
            <circle
              cx={`${c.x * 10}`}
              cy={`${c.y * 4.5}`}
              r="2.5"
              fill="white"
              fillOpacity="0.8"
            />
            <text
              x={`${c.x * 10 + 8}`}
              y={`${c.y * 4.5 - 8}`}
              fill="white"
              fillOpacity="0.7"
              fontSize="12"
              fontFamily="var(--font-geist-sans), sans-serif"
            >
              {c.label}
            </text>
          </g>
        ))}
      </svg>
    </MediaFrame>
  );
}
