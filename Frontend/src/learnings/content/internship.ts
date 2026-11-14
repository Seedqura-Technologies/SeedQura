import { RESEARCH_INTERNSHIP_APPLY_URL } from "@/lib/fellowship";

/**
 * Winter Research Internship — lab intake (NeuroVision + Sampoorna).
 * Register opens the Google Form; selection email follows.
 */
export const internship = {
  id: "research-fellowship",
  name: "Winter Research Internship",
  shortName: "Research Internship",
  eyebrow: "Seedqura Lab · Applications open",
  headline: "Winter Research Internship",
  tagline: "Sit with the lab. Ship work that belongs on a repo — not a certificate wall.",
  deadlineLabel: "Applications open",
  periodLabel: "Winter cohort · live online",
  modeLabel: "Online · mentor-led",
  applyHref: RESEARCH_INTERNSHIP_APPLY_URL,
  ctaLabel: "Register",
  /** Two lab tracks — Seedqura’s product agents. */
  tracks: [
    {
      id: "neurovision",
      name: "NeuroVision",
      title: "Cerebral vasculature & clinical AI",
      description:
        "3D vessel comprehension, AR for surgery and training, and ML that surfaces what matters on the care floor.",
    },
    {
      id: "sampoorna",
      name: "Sampoorna",
      title: "Women’s continuous care",
      description:
        "One companion across cycles, habits, and pathways — dignity-first systems instead of fragmented wellness apps.",
    },
  ],
  whoCanApply:
    "Motivated undergraduate and postgraduate students in CS, AI/ML, data science, biomedical engineering, and related fields who want research-grade work with a real lab.",
  offer: [
    { title: "Hands-on research", body: "Literature → experiments → evaluation on a live lab problem." },
    { title: "Expert mentorship", body: "Structured guidance from practitioners building Seedqura systems." },
    { title: "Lab environment", body: "You work beside NeuroVision and Sampoorna — not toy datasets alone." },
    { title: "Certificate of completion", body: "Internship certificate on successful evaluation; manuscript guidance where earned." },
  ],
  howToApply: [
    {
      step: "01",
      title: "Register",
      body: "Open the application form and submit your details, interests, and a short profile / resume.",
    },
    {
      step: "02",
      title: "Selection",
      body: "We review applications and confirm selected interns by email — seats are limited.",
    },
    {
      step: "03",
      title: "Join the cohort",
      body: "If selected, you receive onboarding, track placement (NeuroVision or Sampoorna), and session details.",
    },
  ],
  highlights: [
    "Two research tracks — NeuroVision and Sampoorna",
    "Selection-based · limited seats",
    "Register first — we confirm by email",
  ],
} as const;
