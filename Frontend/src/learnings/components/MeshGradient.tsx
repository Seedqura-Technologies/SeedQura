"use client";

import { useEffect, useState, type ComponentProps, type CSSProperties } from "react";
import {
  MeshGradient as PaperMeshGradient,
  StaticMeshGradient,
} from "@paper-design/shaders-react";
import { cn } from "@/learnings/lib/cn";
import type { MeshVariant } from "@/learnings/content/academy-page";

/**
 * Paper Design mesh palettes — silk / crystal-clear abstract art
 * (OpenAI Academy poster energy: soft ribbons, high chroma, no muddy blobs).
 */
const MESH_PALETTES: Record<
  MeshVariant,
  {
    colors: string[];
    positions: number;
    waveX: number;
    waveXShift: number;
    waveY: number;
    waveYShift: number;
    mixing: number;
    rotation: number;
    /** CSS fallback wash while the shader mounts. */
    wash: string;
  }
> = {
  aurora: {
    colors: ["#2ad4c8", "#0ec9d4", "#1f6fd0", "#6a3ef0", "#f03bc6", "#ff6bcb"],
    positions: 18,
    waveX: 0.9,
    waveXShift: 0.35,
    waveY: 0.85,
    waveYShift: 0.42,
    mixing: 0.42,
    rotation: 210,
    wash: "linear-gradient(158deg, #16bfd4 0%, #2a6ed4 50%, #dc43c4 100%)",
  },
  lagoon: {
    colors: ["#a8ecf5", "#1ec9c0", "#4fd1e6", "#1d63c9", "#0f9ed6", "#1a4fb0"],
    positions: 7,
    waveX: 0.8,
    waveXShift: 0.22,
    waveY: 0.95,
    waveYShift: 0.55,
    mixing: 0.48,
    rotation: 160,
    wash: "linear-gradient(150deg, #1dc3cd 0%, #2277cf 58%, #1c52b2 100%)",
  },
  meadow: {
    colors: ["#e8f7a0", "#b8f05a", "#7ad84a", "#18b89a", "#2f9ad8", "#21a85f"],
    positions: 24,
    waveX: 0.82,
    waveXShift: 0.48,
    waveY: 0.88,
    waveYShift: 0.18,
    mixing: 0.45,
    rotation: 95,
    wash: "linear-gradient(152deg, #83db55 0%, #27b47f 54%, #1f8ac7 100%)",
  },
  ember: {
    colors: ["#ffd08a", "#ffa23a", "#ff6b4a", "#f0457f", "#8a3df0", "#e8623c"],
    positions: 33,
    waveX: 0.92,
    waveXShift: 0.61,
    waveY: 0.75,
    waveYShift: 0.3,
    mixing: 0.4,
    rotation: 240,
    wash: "linear-gradient(150deg, #ff9f3d 0%, #ec4a72 54%, #7f48ea 100%)",
  },
  citrus: {
    colors: ["#ffffff", "#fff4a3", "#f7e356", "#9adbe4", "#5bb8e0", "#3a9fd4"],
    positions: 2,
    waveX: 0.95,
    waveXShift: 0.55,
    waveY: 1.0,
    waveYShift: 0.21,
    mixing: 0.45,
    rotation: 270,
    wash: "linear-gradient(150deg, #f4e35f 0%, #a9dcd8 56%, #55abdd 100%)",
  },
  iris: {
    colors: ["#d4e4ff", "#6ea8ff", "#2f7ae0", "#8b4bf0", "#5a3fd0", "#3f8ae8"],
    positions: 41,
    waveX: 0.85,
    waveXShift: 0.4,
    waveY: 0.9,
    waveYShift: 0.62,
    mixing: 0.42,
    rotation: 300,
    wash: "linear-gradient(148deg, #3d88e8 0%, #5a56dc 50%, #9444ee 100%)",
  },
  sky: {
    colors: ["#ffffff", "#9ae8f7", "#4fd1e6", "#2e8fe0", "#1d6fd0", "#45bfe8"],
    positions: 12,
    waveX: 0.8,
    waveXShift: 0.28,
    waveY: 0.95,
    waveYShift: 0.7,
    mixing: 0.5,
    rotation: 180,
    wash: "linear-gradient(152deg, #49c9e9 0%, #2b93de 54%, #2168ca 100%)",
  },
  rose: {
    colors: ["#ffffff", "#ffd0e8", "#ff9ad0", "#ef4b8e", "#a84bea", "#f26ba8"],
    positions: 29,
    waveX: 0.88,
    waveXShift: 0.5,
    waveY: 0.8,
    waveYShift: 0.35,
    mixing: 0.48,
    rotation: 220,
    wash: "linear-gradient(150deg, #ffa4d4 0%, #ec4f93 54%, #9b4fe4 100%)",
  },
  tide: {
    colors: ["#a8e8e0", "#2fc4b4", "#2497ad", "#2a6a9e", "#163f7a", "#0d3a5c"],
    positions: 15,
    waveX: 0.75,
    waveXShift: 0.7,
    waveY: 1.0,
    waveYShift: 0.45,
    mixing: 0.4,
    rotation: 145,
    wash: "linear-gradient(150deg, #33c3b6 0%, #2578a8 54%, #1d4c88 100%)",
  },
  haze: {
    colors: ["#ffffff", "#f0e4ff", "#e2c6f5", "#9fd4f2", "#8fa5ee", "#c7d2f7"],
    positions: 5,
    waveX: 0.7,
    waveXShift: 0.33,
    waveY: 0.75,
    waveYShift: 0.2,
    mixing: 0.55,
    rotation: 110,
    wash: "linear-gradient(150deg, #e4c9f6 0%, #a8c3f1 54%, #7fc3ea 100%)",
  },
};

/**
 * Crisp mesh poster — Paper Design WebGL shaders (OA-style silk abstract art).
 * CSS wash shows until the canvas mounts on the client.
 */
export function MeshGradient({
  variant = "aurora",
  animate = false,
  className,
  children,
  style,
  ...props
}: ComponentProps<"div"> & {
  variant?: MeshVariant;
  animate?: boolean;
}) {
  const palette = MESH_PALETTES[variant] ?? MESH_PALETTES.aurora;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const mergedStyle: CSSProperties = {
    backgroundImage: palette.wash,
    backgroundSize: "cover",
    ...style,
  };

  return (
    <div
      aria-hidden={children ? undefined : true}
      className={cn("relative isolate overflow-hidden", className)}
      style={mergedStyle}
      {...props}
    >
      {mounted ? (
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {animate ? (
            <PaperMeshGradient
              colors={palette.colors}
              distortion={0.85}
              swirl={0.35}
              grainMixer={0}
              grainOverlay={0}
              speed={0.15}
              style={{ width: "100%", height: "100%" }}
              minPixelRatio={1.5}
              maxPixelCount={1920 * 1080}
            />
          ) : (
            <StaticMeshGradient
              colors={palette.colors}
              positions={palette.positions}
              waveX={palette.waveX}
              waveXShift={palette.waveXShift}
              waveY={palette.waveY}
              waveYShift={palette.waveYShift}
              mixing={palette.mixing}
              rotation={palette.rotation}
              grainMixer={0}
              grainOverlay={0}
              speed={0}
              style={{ width: "100%", height: "100%" }}
              minPixelRatio={1.75}
              maxPixelCount={1600 * 1000}
            />
          )}
        </div>
      ) : null}

      {children ? <div className="relative z-10 h-full min-h-0">{children}</div> : null}
    </div>
  );
}
