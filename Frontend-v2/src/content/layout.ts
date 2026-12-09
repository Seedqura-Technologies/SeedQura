/**
 * Measured / screenshot-derived layout tokens for
 * openai.com/index/chip-ganassi-racing/ (dark, 1440).
 */
export const measured = {
  viewport: 1440,
  text: {
    maxWidthPx: 676,
    maxWidthRem: "42.25rem",
  },
  headerH: "4rem",
  grid: { columns: 12, gapLgPx: 24, gapMdPx: 16, gapSmPx: 8 },

  /** Overview 4-frame bleed collage (Playwright DOM) */
  collage: {
    stageAspect: "1440 / 1310",
    frames: {
      markers: { left: -15.625, top: 0.15, width: 48.4, height: 42.52, aspect: 1.251, z: 1 },
      track: { left: 49.17, top: 10.84, width: 55.42, height: 44.43, aspect: 1.371, z: 2 },
      portrait: { left: -4.17, top: 39.16, width: 44.58, height: 61.53, aspect: 0.797, z: 3 },
      telemetry: { left: 64.03, top: 48.78, width: 56.81, height: 40.84, aspect: 1.529, z: 2 },
    },
  },

  /**
   * Series R&D-style fan — OpenAI CGR geometry, compressed for overlap.
   * Front portraits (z6) only kiss the type (z4): "Lab" glyphs span ~42.5–57.5%
   * of the stage, so joyce ends ≤42.5 and driver starts ≥57. Bg plates stay
   * dark so type pops.
   */
  seriesFan: {
    stageAspect: "1440 / 560",
    title: {
      label: "Lab",
      sub: "Part 1",
      brush: true,
    },
    frames: [
      { id: "schematic", left: 19.5, top: 16, width: 13.5, height: 60, z: 1, tone: "paper" },
      { id: "joyce", left: 28.5, top: 12, width: 13.8, height: 70, z: 6, tone: "warm" },
      { id: "detail", left: 24.0, top: 64, width: 5.6, height: 28, z: 2, tone: "ink" },
      { id: "center", left: 36.0, top: 22, width: 27.0, height: 50, z: 1, tone: "track" },
      { id: "driver", left: 57.0, top: 6, width: 16.0, height: 82, z: 6, tone: "cool" },
      { id: "aerial", left: 68.0, top: 0, width: 7.2, height: 94, z: 3, tone: "steel" },
      { id: "badge", left: 73.0, top: 36, width: 9.0, height: 34, z: 5, tone: "sand" },
    ],
  },

  /** Live Series video plate (CDP 2026-09-20) */
  seriesVideo: {
    leftPct: 10.32,
    widthPx: 1143,
    heightPx: 643,
    aspect: "16 / 9",
  },

  /** Technology staggered pairs (scrape + screenshots) */
  techPairs: {
    victory: {
      stageAspect: "1440 / 1100",
      left: { left: -4.3, top: 0, width: 49.6, height: 92, z: 1, tone: "confetti" },
      right: { left: 22.7, top: 42, width: 52.6, height: 48, z: 2, tone: "tire" },
    },
    overlap: {
      stageAspect: "1440 / 900",
      plot: { left: 16, top: 34, width: 61, height: 56, z: 1, tone: "plot" },
      photo: { left: 54.5, top: 6, width: 40, height: 80, z: 2, tone: "garage" },
    },
  },

  /** Hotspot pills over static car plate (no 3D animation) */
  hotspots: [
    { label: "Leaf CV", top: 18, left: 38 },
    { label: "Soil fusion", top: 36, left: 58 },
    { label: "Twin memory", top: 48, left: 44 },
    { label: "Drone scout", top: 58, left: 56 },
    { label: "Protect plan", top: 78, left: 42 },
  ],

  team: {
    sizePx: 315,
    aspect: "1 / 1",
    gapPx: 74,
    columns: 3,
  },

  /**
   * Team end carousel — live CDP: 1200×675 (16:9), centered ~8.34% inset,
   * 85vw step / ~24px gap. Sharp corners on live; soft radius for polish.
   */
  carousel: {
    cardAspect: "16 / 9",
    cardWidthPx: 1200,
    cardWidthVw: 83.33,
    gapPx: 24,
    radius: "0px",
  },
} as const;

export const collage = {
  desktop: measured.collage,
  ratios: {
    markers: `${measured.collage.frames.markers.aspect}`,
    track: `${measured.collage.frames.track.aspect}`,
    portrait: `${measured.collage.frames.portrait.aspect}`,
    telemetry: `${measured.collage.frames.telemetry.aspect}`,
  },
} as const;

export const layout = {
  contentMax: "70rem",
  contentWide: "78rem",
  textMax: measured.text.maxWidthRem,
  gutter: "clamp(1.25rem, 4.2vw, 4.5rem)",
  gaps: {
    mosaic: "clamp(1rem, 1.6vw, 1.5rem)",
    sectionY: "clamp(5.5rem, 10vw, 9rem)",
    stack: "clamp(1rem, 1.5vw, 1.35rem)",
  },
  ratios: {
    heroMinH: "100svh",
    markers: String(measured.collage.frames.markers.aspect),
    portrait: String(measured.collage.frames.portrait.aspect),
    track: String(measured.collage.frames.track.aspect),
    telemetry: String(measured.collage.frames.telemetry.aspect),
    series: "16 / 9",
    driver: "3 / 4",
    techCard: "5 / 4",
    garage: "4 / 3",
    team: measured.team.aspect,
    whitePair: "5 / 4",
    circuit: "4 / 3",
    helmet: "16 / 9",
    livery: "21 / 9",
    dataCloud: "24 / 9",
    schematic: "21 / 9",
    carousel: measured.carousel.cardAspect,
  },
  telemetryWidth: "56.81%",
  overviewCols: "measured-absolute",
} as const;
