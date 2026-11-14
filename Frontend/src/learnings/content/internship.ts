import { RESEARCH_INTERNSHIP_APPLY_URL } from "@/lib/fellowship";

/**
 * Winter Research Internship. Register opens the Google Form; selection email follows.
 */
export const internship = {
  id: "research-fellowship",
  name: "Winter Research Internship",
  shortName: "Research Internship",
  eyebrow: "Seedqura Learnings · Applications open",
  headline: "Winter Research Internship",
  tagline: "Build research you can show. Repo, report, and a real problem under mentor eyes.",
  deadlineLabel: "Applications open",
  periodLabel: "Winter cohort · live online",
  modeLabel: "Online · mentor-led",
  applyHref: RESEARCH_INTERNSHIP_APPLY_URL,
  ctaLabel: "Register",
  tracks: [
    {
      id: "healthcare-ai",
      name: "Healthcare AI",
      title: "Models that meet the ward",
      description:
        "Clinical signals, imaging, and decision support. Learn to ask research questions that survive a real care setting.",
    },
    {
      id: "vision-ml",
      name: "Vision & ML",
      title: "Perception you can evaluate",
      description:
        "Detection, segmentation, and pipelines with honest baselines. Ship experiments recruiters can clone and run.",
    },
    {
      id: "applied-genai",
      name: "Applied GenAI",
      title: "Systems, not demos",
      description:
        "Retrieval, evaluation, and grounded generation. Turn prompts into measurable research, not slideware.",
    },
  ],
  whoCanApply:
    "UG and PG students in CS, AI/ML, data science, biomedical, and related fields who want a research internship that ends in GitHub and a technical report, not a participation certificate alone.",
  offer: [
    {
      title: "A real research problem",
      body: "Literature review, experiments, and evaluation on one focused question, not a toy Kaggle weekend.",
    },
    {
      title: "Mentor-led weekends",
      body: "Live guidance from practitioners. You leave each block with commits and notes, not homework you never open.",
    },
    {
      title: "Portfolio you can send",
      body: "Public repo, technical report, and a demo. The kind of proof that opens internship and research chats.",
    },
    {
      title: "Certificate + manuscript path",
      body: "Internship certificate on successful evaluation, plus manuscript guidance where the work earns it.",
    },
  ],
  howToApply: [
    {
      step: "01",
      title: "Register",
      body: "Fill the application form with your details, interests, and a short profile or resume.",
    },
    {
      step: "02",
      title: "Selection",
      body: "We review applications and email selected interns. Seats are limited.",
    },
    {
      step: "03",
      title: "Join the cohort",
      body: "Get onboarding, your research area, and session details. Then start shipping.",
    },
  ],
  highlights: [
    "Selection-based · limited seats",
    "Live online · mentor-led",
    "Register first. We confirm by email.",
  ],
} as const;
