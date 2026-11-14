/**
 * Seedqura Learnings catalog — swap / extend when wiring live API.
 * Canonical facts mirror Frontend/data/courses.json + lab-courses details.
 */

import { RESEARCH_INTERNSHIP_APPLY_URL } from "@/lib/fellowship";

export type CourseCategory = "Live" | "Course" | "Program";

export type CatalogCourse = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: CourseCategory;
  level: string;
  duration: string;
  format: string;
  price: number;
  currency: string;
  priceDisplay: string;
  status: string;
  featured: boolean;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  /** Production checkout: `/enroll/[id]` (Razorpay) or fellowship apply form. */
  enrollHref: string;
};

export type CourseDetail = CatalogCourse & {
  heroHeadline: string;
  heroSubline: string;
  projectStory: string;
  uspChips: string[];
  learnings: string[];
  deliverables: {
    label: string;
    title: string;
    description: string;
    /** Optional mentor id from content/mentors.ts */
    mentorId?: string;
  }[];
  tools: string;
  audience: string;
  prerequisites: string;
  trustLine: string;
  ecosystemLine?: string;
  ctaHeadline: string;
  premiumBlurb?: string;
  honestyLines?: string[];
  /** Mentor ids shown on the course page */
  mentorIds?: string[];
};

export const COURSES: CatalogCourse[] = [
  {
    id: "ai-healthcare-clinic",
    name: "AI Care Clinic",
    tagline: "Where the ward meets the whiteboard.",
    description:
      "Two live mornings with an AIIMS clinician and a startup builder — AI on the care floor, judgment that stays human, and how medical products actually ship.",
    category: "Live",
    level: "Open to all curious minds",
    duration: "3 & 4 Oct · 10:00–12:00 IST",
    format: "Live online · certificate included",
    price: 499,
    currency: "INR",
    priceDisplay: "₹499",
    status: "Held Oct 3–4",
    featured: true,
    features: [
      "AIIMS Rishikesh clinical perspective",
      "Startup building for healthcare AI",
      "Certificate of participation",
    ],
    ctaLabel: "View highlights",
    ctaHref: "/academy/courses/ai-healthcare-clinic",
    /** Past workshop — no live checkout; detail page keeps highlights. */
    enrollHref: "/academy/courses/ai-healthcare-clinic",
  },
  {
    id: "frameworks-lab",
    name: "Frameworks Lab",
    tagline: "See the world in code.",
    description:
      "Build vision systems that run, not slide decks. Leave with projects recruiters can open and run.",
    category: "Course",
    level: "Beginner–Intermediate",
    duration: "4 weeks",
    format: "Sat & Sun · 8 live classes",
    price: 4999,
    currency: "INR",
    priceDisplay: "₹4,999",
    status: "Open",
    featured: true,
    features: [
      "Runnable vision projects",
      "GitHub portfolio employers can run",
      "Images to live models",
    ],
    ctaLabel: "Register",
    ctaHref: "/academy/courses/frameworks-lab",
    enrollHref: "/enroll/frameworks-lab",
  },
  {
    id: "signal-lab",
    name: "Signal Lab",
    tagline: "Models that answer real questions.",
    description:
      "Frame a business problem, train a model, deploy it live. One portfolio that proves the full loop.",
    category: "Course",
    level: "Beginner–Intermediate",
    duration: "4 weeks",
    format: "Sat & Sun · 8 live classes",
    price: 4999,
    currency: "INR",
    priceDisplay: "₹4,999",
    status: "Open",
    featured: true,
    features: [
      "Live prediction API",
      "Messy data to trained models",
      "Question to production on GitHub",
    ],
    ctaLabel: "Register",
    ctaHref: "/academy/courses/signal-lab",
    enrollHref: "/enroll/signal-lab",
  },
  {
    id: "groundtruth-lab",
    name: "Groundtruth Lab",
    tagline: "Truth before training.",
    description:
      "Design labels and quality systems ML teams trust. Prove it with a portfolio, not promises.",
    category: "Course",
    level: "Beginner",
    duration: "4 weeks",
    format: "Sat & Sun · 8 live classes",
    price: 4999,
    currency: "INR",
    priceDisplay: "₹4,999",
    status: "Open",
    featured: true,
    features: [
      "Data ML teams trust",
      "Labels that scale cleanly",
      "Portfolio proof for data ops",
    ],
    ctaLabel: "Register",
    ctaHref: "/academy/courses/groundtruth-lab",
    enrollHref: "/enroll/groundtruth-lab",
  },
  {
    id: "research-fellowship",
    name: "Winter Research Internship",
    tagline: "Repo, report, and a problem worth putting on your CV.",
    description:
      "A selection-based research internship for students who want GitHub-ready work, mentor feedback, and an internship certificate. Register on the form. We confirm seats by email.",
    category: "Program",
    level: "Intermediate–Advanced",
    duration: "Winter cohort",
    format: "Live online · mentor-led",
    price: 19999,
    currency: "INR",
    priceDisplay: "Selection-based",
    status: "Applications Open",
    featured: true,
    features: [
      "Healthcare AI · Vision · Applied GenAI",
      "Research project, GitHub, and report",
      "Internship certificate on evaluation",
    ],
    ctaLabel: "Register",
    ctaHref: "/academy/courses/research-fellowship",
    /** Google Form. Opens in a new tab from Register CTAs. */
    enrollHref: RESEARCH_INTERNSHIP_APPLY_URL,
  },
];

const DETAILS: Record<string, Omit<CourseDetail, keyof CatalogCourse>> = {
  "ai-healthcare-clinic": {
    heroHeadline: "Sit with the people who already live this.",
    heroSubline: "3 & 4 October · 10:00–12:00 IST · live online",
    projectStory: "Two-morning live clinic",
    uspChips: ["AIIMS clinical floor", "Startup builder lens", "Certificate included"],
    mentorIds: ["bhavna", "vaibhav"],
    premiumBlurb:
      "Not a slide tour of buzzwords. A clinician who has watched AI arrive in OT and ICU — and a mentor who has walked founders from idea to product — share the same room with you for two mornings.",
    learnings: [
      "Where AI already changes decisions on the care floor — and where it still fails quietly",
      "How clinical judgment and model output should argue with each other",
      "What healthcare startups actually ship first (and what they wait on)",
      "How to ask better questions if you are building, studying, or joining a medtech team",
    ],
    deliverables: [
      {
        label: "Day 01",
        title: "AI on the care floor",
        description: "OT, ICU, and the human cost of wrong confidence.",
        mentorId: "bhavna",
      },
      {
        label: "Day 02",
        title: "Building what ships",
        description: "From clinical insight to a product people will pay for.",
        mentorId: "vaibhav",
      },
      {
        label: "Keep",
        title: "Certificate + notes",
        description:
          "Participation certificate and a short clinic brief you can share with your team.",
      },
    ],
    tools: "Live session · Q&A · certificate of participation",
    audience:
      "Medical students, engineers, founders, and researchers who want an honest view of AI in healthcare — not a sales deck.",
    prerequisites: "Curiosity and a quiet two hours each morning. No coding required.",
    trustLine:
      "Hosted by Seedqura Learnings. Mentors speak from practice — AIIMS clinical work and startup mentorship — not theory alone.",
    honestyLines: [
      "This is a live conversation, not a multi-week lab with GitHub deliverables.",
      "You are registered only after payment succeeds; a receipt is emailed to you.",
    ],
    ecosystemLine:
      "Want the deep build after the clinic? Explore Frameworks Lab, Signal Lab, or the Research Fellowship.",
    ctaHeadline: "The weekend is held — highlights stay here.",
  },
  "frameworks-lab": {
    heroHeadline: "Ship computer vision projects recruiters can run.",
    heroSubline: "8 live hours · 4 weekends · Colab-friendly",
    projectStory: "Campus Vision",
    uspChips: ["Commit every session", "3 GitHub artifacts", "Demo-day ready"],
    learnings: [
      "Image pipelines from raw data to train-ready splits",
      "Classification and detection with PyTorch in practice",
      "Evaluation and model behavior without heavy math",
      "Public GitHub portfolio with clear run instructions",
    ],
    deliverables: [
      {
        label: "01",
        title: "Vision Data Lab",
        description: "Cleaned pipeline and augmentation notebook",
      },
      {
        label: "02",
        title: "Scene Classifier",
        description: "Transfer-learning model with metrics",
      },
      {
        label: "03",
        title: "Detection Mini + Portfolio",
        description: "Detection demo and monorepo README",
      },
    ],
    tools: "Python · OpenCV · PyTorch · Jupyter · GitHub · Colab",
    audience: "Students and early-career learners with Python basics.",
    prerequisites: "Python basics · Jupyter or VS Code",
    trustLine:
      "Applied sprint aligned with NASSCOM Concepts of Computer Vision (SSC/N8139).",
    ctaHeadline: "Ready to ship vision work?",
  },
  "signal-lab": {
    heroHeadline: "From business question to deployed model.",
    heroSubline: "8 live hours · 4 weekends",
    projectStory: "Student Success Predictor",
    uspChips: ["Commit every session", "End-to-end ML workflow", "Live prediction API"],
    learnings: [
      "Frame a business question with clear success metrics",
      "Build a clean dataset and exploratory analysis pipeline",
      "Train and evaluate supervised models with scikit-learn",
      "Deploy a simple API and package the workflow on GitHub",
    ],
    deliverables: [
      {
        label: "01",
        title: "Data Intake Lab",
        description: "Merged dataset and cleaning pipeline",
      },
      {
        label: "02",
        title: "At-Risk Classifier",
        description: "Trained model and evaluation report",
      },
      {
        label: "03",
        title: "Prediction API + Portfolio",
        description: "FastAPI endpoint and monorepo README",
      },
    ],
    tools: "Python · pandas · scikit-learn · FastAPI · GitHub · Colab",
    audience: "Students and early-career learners with Python basics.",
    prerequisites: "Python basics · Jupyter or VS Code",
    trustLine:
      "Applied sprint aligned with NASSCOM AI Machine Learning Analyst (SSC/Q8113).",
    ctaHeadline: "Ready to ship analyst-grade work?",
  },
  "groundtruth-lab": {
    heroHeadline: "Models are only as good as their labels.",
    heroSubline: "8 live hours · 4 weekends",
    projectStory: "Campus Safety Labeling Kit",
    uspChips: ["No ML degree required", "Labeled dataset shipped", "ML-ready handoff docs"],
    learnings: [
      "Design a label taxonomy and annotation guidelines from a brief",
      "Label and curate a real image dataset with industry tools",
      "Run quality checks and fix labels before handoff",
      "Package annotation work as a public GitHub portfolio",
    ],
    deliverables: [
      {
        label: "01",
        title: "Annotation Brief & Taxonomy",
        description: "Label classes and tool setup",
      },
      {
        label: "02",
        title: "Labeled Dataset",
        description: "COCO or YOLO export with manifest",
      },
      {
        label: "03",
        title: "QA Kit + Portfolio",
        description: "Validation report, guidelines, and handoff docs",
      },
    ],
    tools: "Label Studio · Python · COCO / YOLO · GitHub",
    audience: "Students entering AI data ops. No ML engineering background required.",
    prerequisites: "Basic computer literacy · spreadsheets and web tools",
    trustLine:
      "Applied sprint aligned with NASSCOM Data Annotator (SSC/Q8120). Labels can feed Frameworks Lab.",
    ecosystemLine: "Labels from this course can feed Frameworks Lab — data → detector pipeline.",
    ctaHeadline: "Ready to label like a pro?",
  },
  "research-fellowship": {
    heroHeadline: "The research internship that ends in proof, not just a PDF.",
    heroSubline: "Winter cohort · live online · selection-based",
    projectStory: "Student research portfolio",
    uspChips: [
      "Selection-based",
      "Mentor-led research",
      "Register → form → email confirmation",
    ],
    premiumBlurb:
      "A structured winter research internship for students who want more than another certificate. You pick up a focused AI problem, run real experiments under mentor guidance, and leave with a GitHub repo, a technical report, and work you can actually talk about in interviews.",
    learnings: [
      "Frame a research question that is narrow enough to finish and sharp enough to matter",
      "Run an end-to-end workflow from data to model to evaluation",
      "Design experiments with baselines and honest comparative analysis",
      "Ship research docs, a clean GitHub repo, and a final demo",
      "Draft a manuscript with submission guidance where the work earns it",
    ],
    deliverables: [
      {
        label: "Project",
        title: "Focused research problem",
        description: "One serious question in healthcare AI, vision, or applied GenAI",
      },
      {
        label: "Code",
        title: "Public GitHub repository",
        description: "Reproducible experiments and clean structure",
      },
      {
        label: "Docs",
        title: "Technical report",
        description: "Methodology, implementation, and results",
      },
      {
        label: "Research",
        title: "Manuscript draft",
        description: "Literature review, design, and comparative analysis",
      },
    ],
    tools: "Python · PyTorch / TensorFlow · OpenCV · Jupyter · GitHub · Colab",
    audience:
      "UG and PG students in CS, AI/ML, data, and biomedical fields who want research-grade work on their CV. Application required.",
    prerequisites: "Solid Python · ML fundamentals preferred · selection by application",
    trustLine:
      "Internship certificate on successful evaluation. Manuscript preparation with submission guidance.",
    honestyLines: [
      "We do not guarantee conference or journal acceptance.",
      "Seats are limited. Area placement follows selection.",
      "Register on the form first. Payment details, if any, come only after selection by email.",
    ],
    ecosystemLine: "Finished a Seedqura weekend lab? The internship is the research next step.",
    ctaHeadline: "Register on the form. We confirm selected interns by email.",
  },
};

export function getCourse(id: string): CatalogCourse | undefined {
  return COURSES.find((c) => c.id === id);
}

export function getCourseDetail(id: string): CourseDetail | null {
  const base = getCourse(id);
  const detail = DETAILS[id];
  if (!base || !detail) return null;
  return { ...base, ...detail };
}

export function getCourseIds(): string[] {
  return COURSES.map((c) => c.id);
}
