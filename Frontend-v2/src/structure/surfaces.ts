/**
 * Seedqura Frontend-v2 — surface map
 * ------------------------------------
 * Two products share one Next app. Keep them separate in code so either can
 * scale without dragging the other.
 *
 *  Lab (Seedqura)     → `/`           · dark editorial · `components/cgr`  · `content/cgr-page.ts`
 *  Learnings          → `/academy/*`  · light OA shell · `components/academy` · `content/academy-page.ts` + courses/mentors
 *
 * Content is data. Components render. Routes compose. Do not put copy in JSX.
 */

/** Canonical breakpoints — match Tailwind defaults we actually design against. */
export const breakpoints = {
  /** Phone */
  sm: 640,
  /** Large phone / small tablet portrait */
  md: 768,
  /** iPad portrait / small laptop — chrome still collapses to sheet */
  lg: 1024,
  /** iPad landscape / desktop — academy rail appears */
  xl: 1280,
  /** Wide desktop */
  "2xl": 1536,
} as const;

/**
 * Device intent (not CSS — product thinking for layout reviews).
 * Phone → one column, sheet nav, stacked CTAs.
 * Tablet → two-column grids, still sheet/rail-free until xl.
 * Desktop → rail + multi-column.
 * Ultrawide → shell max-width caps; never stretch type to the edges.
 */
export const deviceIntent = {
  phone: "≤639 — single column, sheet nav, full-width CTAs",
  tablet: "640–1279 — 2-col grids, sheet nav until xl",
  desktop: "≥1280 — academy rail + 3–4 col grids",
  ultrawide: "shell capped; gutters grow, measure stays readable",
} as const;

export const labSurface = {
  id: "lab",
  /** `/team` permanently redirects to `/about` (next.config.ts). */
  routes: ["/", "/about"] as const,
  shell: "lab-shell",
  components: "src/components/cgr",
  /** Copy plus `links` — the one href map for nav, footer, and CTAs. */
  content: "src/content/cgr-page.ts",
  layoutTokens: "src/content/layout.ts",
  sections: [
    "SiteNav",
    "SectionPillNav",
    "Hero",
    "StorySection",
    "SeriesSection",
    "DataSection",
    "TrustMarks",
    "HealthathonStrip",
    "ClosingQuote",
    "SiteFooter",
    "AboutSection",
  ],
  /** Every "Get in touch" / Collaborate / Careers / Contact opens this; `#contact` deep-links it. */
  contact: "ContactProvider + ContactDialog → mailto:gethelp.seedqura@gmail.com",
  /** External Learnings site — NEXT_PUBLIC_LEARNINGS_URL, default https://www.seedqura.com/academy. */
  learnings: "links.learnings · links.learningsWorkshops · links.learningsInternship",
} as const;

export const learningsSurface = {
  id: "learnings",
  routes: [
    "/academy",
    "/academy/courses",
    "/academy/courses/[courseId]",
    "/academy/events",
    "/academy/content",
    "/academy/communities",
    "/academy/whats-new",
  ] as const,
  shell: "academy-shell → AcademyShell (rail + topbar + main)",
  components: "src/components/academy",
  content: [
    "src/content/academy-page.ts",
    "src/content/courses.ts",
    "src/content/mentors.ts",
  ],
  /** Page composition order for /academy home — keep this order when editing. */
  homeStack: [
    "PageHero",
    "TrackCards",
    "JustWrappedStrip",
    "UpcomingEventsStrip",
    "LatestContent",
    "CourseTrack / featured courses",
    "JoinBanner",
    "AcademyFooter",
  ],
  primitives: [
    "AcademyPage / AcademyPanel / Eyebrow / SeeAllLink",
    "MeshGradient + lib/mesh.ts",
    "EventCard",
    "MentorStack / MentorGallery / MentorChip",
  ],
} as const;

/** Shared layout contracts — CSS vars live in globals.css; keep names stable. */
export const layoutContracts = {
  lab: {
    gutter: "--page-gutter",
    max: "--page-max",
    wide: "--page-wide",
    measure: "--measure",
    type: ["--display", "--title", "--body"],
  },
  learnings: {
    gutter: "--academy-gutter",
    max: "--academy-max",
    sidebar: "--academy-sidebar",
    shellMax: "112rem (AcademyShell)",
  },
} as const;
