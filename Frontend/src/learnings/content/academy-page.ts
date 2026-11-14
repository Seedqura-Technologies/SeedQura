/**
 * Seedqura Learnings — OpenAI Academy information architecture, Seedqura brand facts.
 *
 * This module owns NAV + PAGE COPY + PRESENTATION metadata only (mesh variant, eyebrow,
 * poster text). Course facts (price, duration, format, deliverables) stay in `courses.ts`
 * so there is a single catalog source of truth. Swap events/content when the CMS lands.
 */

/** Mesh poster variants — Paper Design shader palettes in MeshGradient.tsx. */
export type MeshVariant =
  | "aurora"
  | "lagoon"
  | "meadow"
  | "ember"
  | "citrus"
  | "iris"
  | "sky"
  | "rose"
  | "tide"
  | "haze";

/** Keys mapped to lucide icons in AcademySidebar. */
export type NavIconKey =
  | "home"
  | "events"
  | "courses"
  | "content"
  | "communities"
  | "whatsNew"
  | "stories"
  | "work"
  | "education"
  | "builders"
  | "healthcare"
  | "research"
  | "dataOps"
  | "help";

export type NavLink = { label: string; href: string; icon: NavIconKey };

export type NavGroup = {
  label: string;
  icon: NavIconKey;
  items: { label: string; href: string }[];
};

export type AcademyEvent = {
  id: string;
  /** Delivery format shown as the cyan eyebrow, e.g. "Livestream · Builders". */
  kind: string;
  club: string;
  title: string;
  /** Copy burned into the gradient poster header. */
  posterTitle: string;
  posterSub?: string;
  /** ISO start/end — relative "Live in N days" labels are derived from these. */
  start: string;
  end?: string;
  timeLabel: string;
  dateLabel: string;
  location: string;
  cta: string;
  href: string;
  mesh: MeshVariant;
  /** Optional mentor ids for a quiet face stack on the card body. */
  mentorIds?: string[];
  price?: string;
  /** Past-state badge override, e.g. "Successfully held". Defaults to "Completed". */
  pastBadge?: string;
  /** Pin on home + Events as a brand moment when the event is past. */
  highlight?: boolean;
};

export type ContentItem = {
  id: string;
  type: string;
  title: string;
  /** Optional list title under the thumb (OpenAI Academy content card). */
  listTitle?: string;
  /** Overlay subtitle on the mesh poster. */
  blurb?: string;
  date: string;
  author?: string;
  duration?: string;
  tags?: string[];
  href: string;
  mesh: MeshVariant;
};

export const academyPage = {
  meta: {
    title: "Seedqura Learnings",
    description:
      "Winter Research Internship and weekend labs that end in GitHub repos, reports, and work you can show.",
  },

  nav: {
    brand: "Seedqura Learnings",
    brandShort: "Seedqura",
    brandHref: "/academy",
    searchPlaceholder: "Search",
    signIn: "Sign in",
    join: "Register",
    joinHref: "https://forms.gle/TXSXgLLYj4Wjnxjg7",
    primary: [
      { label: "Home", href: "/academy", icon: "home" },
      { label: "Events", href: "/academy/events", icon: "events" },
      { label: "Programs", href: "/academy/courses", icon: "courses" },
      { label: "Content", href: "/academy/content", icon: "content" },
      { label: "Communities", href: "/academy/communities", icon: "communities" },
      { label: "What's new", href: "/academy/whats-new", icon: "whatsNew" },
    ] satisfies NavLink[],
    groups: [
      {
        label: "Stories",
        icon: "stories",
        items: [
          { label: "Clinic weekend", href: "/academy/courses/ai-healthcare-clinic" },
          { label: "Lab commits", href: "/academy/courses/frameworks-lab" },
          { label: "Internship path", href: "/academy/courses/research-fellowship" },
        ],
      },
      {
        label: "Work",
        icon: "work",
        items: [
          { label: "Analysts", href: "/academy/courses/signal-lab" },
          { label: "Data ops", href: "/academy/courses/groundtruth-lab" },
        ],
      },
      {
        label: "Education",
        icon: "education",
        items: [
          { label: "Students", href: "/academy/courses" },
          { label: "Research internship", href: "/academy/courses/research-fellowship" },
        ],
      },
    ] satisfies NavGroup[],
    secondary: [
      { label: "Builders", href: "/academy/courses/frameworks-lab", icon: "builders" },
      { label: "Healthcare", href: "/academy/courses/ai-healthcare-clinic", icon: "healthcare" },
      { label: "Internship", href: "/academy/courses/research-fellowship", icon: "research" },
      { label: "Data ops", href: "/academy/courses/groundtruth-lab", icon: "dataOps" },
      { label: "Help", href: "/academy/whats-new", icon: "help" },
    ] satisfies NavLink[],
    poweredBy: "Powered by Seedqura",
    poweredByHref: "/",
  },

  home: {
    hero: {
      title: "Winter Research Internship",
      lede: "Applications open. Ship research you can put on a CV: GitHub, report, and mentor-led work. Register on the form. We confirm selected interns by email.",
      cta: "Register",
      ctaHref: "https://forms.gle/TXSXgLLYj4Wjnxjg7",
      secondaryCta: "Browse programs",
      secondaryCtaHref: "/academy/courses",
      mesh: "aurora" as MeshVariant,
    },
    tracks: {
      title: "Build the AI skills your craft needs",
      cta: "Go to all programs",
      ctaHref: "/academy/courses",
      items: [
        {
          id: "builders",
          audience: "For builders",
          title: "Ship vision systems",
          description:
            "Frameworks Lab — image pipelines, PyTorch detection, and GitHub artifacts recruiters can run.",
          href: "/academy/courses/frameworks-lab",
          mesh: "aurora" as MeshVariant,
        },
        {
          id: "analysts",
          audience: "For analysts",
          title: "Question to live model",
          description:
            "Signal Lab — frame the problem, train, evaluate, and deploy a prediction API on weekends.",
          href: "/academy/courses/signal-lab",
          mesh: "meadow" as MeshVariant,
        },
        {
          id: "data-ops",
          audience: "For data ops",
          title: "Truth before training",
          description:
            "Groundtruth Lab — taxonomies, labels, QA kits, and handoff docs ML teams actually use.",
          href: "/academy/courses/groundtruth-lab",
          mesh: "ember" as MeshVariant,
        },
        {
          id: "researchers",
          audience: "For students",
          title: "Winter Research Internship",
          description:
            "Selection-based research internship. Repo, report, and a problem worth talking about. Register on the form. We confirm by email.",
          href: "/academy/courses/research-fellowship",
          mesh: "citrus" as MeshVariant,
        },
      ],
    },
    events: {
      title: "Upcoming events",
      cta: "See all",
      ctaHref: "/academy/events",
      highlightTitle: "Just wrapped",
      highlightCta: "See all events",
      highlightCtaHref: "/academy/events?phase=past",
    },
    content: { title: "From the floor", cta: "See all", ctaHref: "/academy/content" },
  },

  events: {
    hero: {
      title: "Events",
      lede: "Live weekends, cohort kickoffs, and briefings — the moments Seedqura Learnings shows up in public.",
      mesh: "iris" as MeshVariant,
    },
    highlightTitle: "Just wrapped",
    filters: [
      { value: "all", label: "All" },
      { value: "upcoming", label: "Upcoming" },
      { value: "now", label: "Now" },
      { value: "past", label: "Past" },
    ],
    clubFilterLabel: "All",
    items: [
      {
        id: "clinic-weekend",
        kind: "Workshop",
        club: "Healthcare",
        title: "AI Care Clinic: ward meets whiteboard",
        posterTitle: "AI Care Clinic · Oct 3–4",
        posterSub: "AIIMS clinical floor + startup builder lens — held live",
        start: "2026-10-03T10:00:00+05:30",
        end: "2026-10-04T12:00:00+05:30",
        timeLabel: "10:00 AM – 12:00 PM IST",
        dateLabel: "October 3–4, 2026",
        location: "Online",
        cta: "View highlights",
        href: "/academy/courses/ai-healthcare-clinic",
        mesh: "rose",
        pastBadge: "Successfully held",
        highlight: true,
        mentorIds: ["bhavna", "vaibhav"],
      },
      {
        id: "frameworks-cohort",
        kind: "Workshop",
        club: "Builders",
        title: "Frameworks Lab: cohort kickoff",
        posterTitle: "Frameworks Lab 101: See the world in code",
        posterSub: "Image pipelines, PyTorch detection, and a repo that runs",
        start: "2026-10-10T10:00:00+05:30",
        end: "2026-11-01T13:00:00+05:30",
        timeLabel: "10:00 AM – 1:00 PM IST",
        dateLabel: "Oct 10 – Nov 1, 2026",
        location: "Online",
        cta: "Register",
        href: "/academy/courses/frameworks-lab",
        mesh: "citrus",
      },
      {
        id: "signal-cohort",
        kind: "Workshop",
        club: "Analysts",
        title: "Signal Lab: question to prediction API",
        posterTitle: "Signal Lab 201: Models that answer real questions",
        posterSub: "Frame it, train it, deploy it — 8 live classes",
        start: "2026-10-17T10:00:00+05:30",
        end: "2026-11-08T13:00:00+05:30",
        timeLabel: "10:00 AM – 1:00 PM IST",
        dateLabel: "Oct 17 – Nov 8, 2026",
        location: "Online",
        cta: "Register",
        href: "/academy/courses/signal-lab",
        mesh: "lagoon",
      },
      {
        id: "clinic-debrief",
        kind: "Meeting",
        club: "Healthcare",
        title: "AI Care Clinic: office hours",
        posterTitle: "Clinic office hours",
        posterSub: "Open Q&A with the clinic mentors — after the weekend",
        start: "2026-10-18T19:00:00+05:30",
        end: "2026-10-18T20:00:00+05:30",
        timeLabel: "7:00 PM – 8:00 PM IST",
        dateLabel: "October 18, 2026",
        location: "Online",
        cta: "Register",
        href: "/academy/courses/ai-healthcare-clinic",
        mesh: "tide",
      },
      {
        id: "groundtruth-cohort",
        kind: "Workshop",
        club: "Data ops",
        title: "Groundtruth Lab: labeling that ships",
        posterTitle: "Groundtruth Lab: Truth before training",
        posterSub: "Taxonomies, QA kits, and ML-ready handoff docs",
        start: "2026-10-24T10:00:00+05:30",
        end: "2026-11-15T13:00:00+05:30",
        timeLabel: "10:00 AM – 1:00 PM IST",
        dateLabel: "Oct 24 – Nov 15, 2026",
        location: "Online",
        cta: "Register",
        href: "/academy/courses/groundtruth-lab",
        mesh: "meadow",
      },
      {
        id: "internship-open",
        kind: "Meeting",
        club: "Research",
        title: "Winter Research Internship. Applications open",
        posterTitle: "Research Internship",
        posterSub: "Selection-based · mentor-led · live online",
        start: "2026-11-14T09:00:00+05:30",
        end: "2026-12-31T23:59:00+05:30",
        timeLabel: "Applications open",
        dateLabel: "Winter cohort",
        location: "Online",
        cta: "Register",
        href: "https://forms.gle/TXSXgLLYj4Wjnxjg7",
        mesh: "iris",
      },
    ] satisfies AcademyEvent[],
  },

  courses: {
    hero: {
      title: "Programs",
      subtitle: "Internship and weekend labs",
      lede: "Winter Research Internship plus weekend labs. Register first. We confirm by email.",
      mesh: "sky" as MeshVariant,
    },
    about: {
      eyebrow: "About the programs",
      title: "Programs built for students who ship",
      body: [
        "Seedqura Learnings is for students who want proof on a portfolio: a repo, a dataset, an API, or a research report. Mentors come from practice, not slide decks alone.",
        "The Winter Research Internship is our research track. Weekend labs run live so you keep your weekdays. You commit code in session, not after it.",
      ],
    },
    tracks: [
      {
        id: "research",
        eyebrow: "Applications open",
        title: "Winter Research Internship",
        lede: "One form. Selection-based seats. Healthcare AI, vision, and applied GenAI problems that look good on a student CV.",
        courses: [
          {
            id: "research-fellowship",
            eyebrow: "Great for a serious AI portfolio",
            mesh: "tide" as MeshVariant,
          },
        ],
      },
      {
        id: "apply",
        eyebrow: "For every craft",
        title: "Apply AI at Work",
        lede: "Start with the fundamentals of applied AI, then build repeatable workflows you can hand to a team.",
        courses: [
          {
            id: "ai-healthcare-clinic",
            eyebrow: "Great for people new to AI",
            mesh: "aurora" as MeshVariant,
          },
          {
            id: "groundtruth-lab",
            eyebrow: "Great for people who have some experience",
            mesh: "lagoon" as MeshVariant,
          },
          {
            id: "signal-lab",
            eyebrow: "Great for people comfortable using AI",
            mesh: "iris" as MeshVariant,
          },
        ],
      },
      {
        id: "build",
        eyebrow: "For builders",
        title: "Build with AI",
        lede: "Ship vision systems and deployed models — with GitHub artifacts recruiters can clone and run.",
        courses: [
          {
            id: "frameworks-lab",
            eyebrow: "Great for engineers with Python basics",
            mesh: "citrus" as MeshVariant,
          },
          {
            id: "signal-lab",
            eyebrow: "Great for end-to-end ML practice",
            mesh: "meadow" as MeshVariant,
          },
        ],
      },
    ],
    cardCta: "Register",
    outlineLabel: "Course outline",
  },

  content: {
    hero: {
      title: "Content",
      lede: "Replays, briefs, and build notes from Seedqura cohorts.",
      mesh: "tide" as MeshVariant,
    },
    featuredTitle: "Featured",
    spotlight: {
      id: "clinic-replay",
      type: "Workshop",
      title: "AI Care Clinic for beginners",
      listTitle: "[October 3–4] AI Care Clinic — successfully held",
      blurb: "Two live mornings — triage workflows, charting copilots, and a GitHub starter.",
      date: "Oct 3–4, 2026",
      author: "Dr. Bhavna Gupta · Dr. S. Vaibhav",
      duration: "2 mornings",
      tags: ["Healthcare & Clinicians", "Clinic", "Held live", "Certificate"],
      href: "/academy/courses/ai-healthcare-clinic",
      mesh: "lagoon",
    } satisfies ContentItem,
    secondary: [
      {
        id: "frameworks-fundamentals",
        type: "Video",
        title: "Frameworks Lab 201: Team workflows",
        listTitle: "[September 30] Frameworks Lab 201",
        blurb: "Set up Frameworks for teams with context, skills, and repeatable workflows.",
        date: "Oct 2, 2026",
        author: "Seedqura Labs",
        duration: "1:02:55",
        href: "/academy/courses/frameworks-lab",
        mesh: "ember",
      },
      {
        id: "labeling-basics",
        type: "Video",
        title: "Groundtruth Lab: Labeling for ML teams",
        listTitle: "[September 28] Labeling for ML teams",
        blurb: "Taxonomies, QA kits, and handoff docs that training teams can trust.",
        date: "Sep 28, 2026",
        author: "Seedqura Labs",
        duration: "48:10",
        href: "/academy/courses/groundtruth-lab",
        mesh: "citrus",
      },
    ] satisfies ContentItem[],
    links: [
      {
        id: "intro-frameworks",
        type: "Blog",
        title: "Introduction to Frameworks Lab",
        date: "Oct 2, 2026",
        author: "Seedqura Labs",
        href: "/academy/courses/frameworks-lab",
        mesh: "aurora",
      },
      {
        id: "signal-fundamentals",
        type: "Blog",
        title: "Signal Lab fundamentals",
        date: "Sep 30, 2026",
        author: "Seedqura Labs",
        href: "/academy/courses/signal-lab",
        mesh: "meadow",
      },
      {
        id: "clinic-brief",
        type: "Blog",
        title: "What the clinic weekend covered",
        date: "Oct 5, 2026",
        author: "Dr. S. Vaibhav",
        href: "/academy/courses/ai-healthcare-clinic",
        mesh: "rose",
      },
      {
        id: "fellowship-selection",
        type: "Blog",
        title: "How internship selection works",
        date: "Sep 24, 2026",
        author: "Seedqura Research",
        href: "/academy/courses/research-fellowship",
        mesh: "tide",
      },
    ] satisfies ContentItem[],
    collectionsTitle: "Content Collections",
    collectionsSubtitle: "All Collections",
    collectionsCta: "See all",
    collections: [
      {
        id: "builders",
        title: "Builders",
        count: "3 items",
        href: "/academy/courses/frameworks-lab",
        mesh: "rose" as MeshVariant,
      },
      {
        id: "analysts",
        title: "Analysts",
        count: "2 items",
        href: "/academy/courses/signal-lab",
        mesh: "lagoon" as MeshVariant,
      },
      {
        id: "data-ops",
        title: "Data ops",
        count: "2 items",
        href: "/academy/courses/groundtruth-lab",
        mesh: "meadow" as MeshVariant,
      },
      {
        id: "research",
        title: "Research",
        count: "4 items",
        href: "/academy/courses/research-fellowship",
        mesh: "iris" as MeshVariant,
      },
      {
        id: "healthcare",
        title: "Healthcare",
        count: "2 items",
        href: "/academy/courses/ai-healthcare-clinic",
        mesh: "ember" as MeshVariant,
      },
      {
        id: "fundamentals",
        title: "Fundamentals",
        count: "5 items",
        href: "/academy/courses",
        mesh: "sky" as MeshVariant,
      },
    ],
  },

  communities: {
    hero: {
      title: "Communities",
      lede: "Cohorts by craft — builders, analysts, data ops, healthcare, and research. Same weekends, different repos.",
      mesh: "meadow" as MeshVariant,
    },
    title: "Find your cohort",
    items: [
      {
        id: "builders",
        title: "Builders",
        description: "Vision systems, PyTorch, and repos that run on a reviewer's machine.",
        href: "/academy/courses/frameworks-lab",
        mesh: "citrus" as MeshVariant,
      },
      {
        id: "analysts",
        title: "Analysts",
        description: "Business questions turned into trained models and a live prediction API.",
        href: "/academy/courses/signal-lab",
        mesh: "lagoon" as MeshVariant,
      },
      {
        id: "data-ops",
        title: "Data ops",
        description: "Label taxonomies, QA kits, and handoff docs ML teams actually trust.",
        href: "/academy/courses/groundtruth-lab",
        mesh: "meadow" as MeshVariant,
      },
      {
        id: "healthcare",
        title: "Healthcare",
        description: "Clinical judgment and model output arguing with each other, honestly.",
        href: "/academy/courses/ai-healthcare-clinic",
        mesh: "rose" as MeshVariant,
      },
      {
        id: "research",
        title: "Research internship",
        description: "Repo, report, mentor-led research. Register on the form. Selection by email.",
        href: "/academy/courses/research-fellowship",
        mesh: "tide" as MeshVariant,
      },
    ],
  },

  whatsNew: {
    hero: {
      title: "What's new",
      lede: "Internship openings, clinic weekends, and lab updates from Seedqura Learnings.",
      mesh: "ember" as MeshVariant,
    },
    items: [
      {
        id: "clinic",
        tag: "Workshop",
        date: "Oct 3–4, 2026",
        title: "AI Care Clinic ran successfully — ward meets whiteboard",
        body: "Two mornings live with an AIIMS clinician and a startup builder. Certificate included. Highlights and next steps are on the clinic page.",
        href: "/academy/courses/ai-healthcare-clinic",
        mesh: "rose" as MeshVariant,
      },
      {
        id: "labs",
        tag: "Programs",
        date: "Open now",
        title: "Frameworks, Signal, and Groundtruth Labs are open",
        body: "Sat & Sun · 8 live sessions · 4 weeks. Every session ends in a commit — limited cohort.",
        href: "/academy/courses",
        mesh: "citrus" as MeshVariant,
      },
      {
        id: "fellowship",
        tag: "Internship",
        date: "Applications open",
        title: "Winter Research Internship applications are open",
        body: "Build research you can show: GitHub, report, and mentor feedback. Register on the form. We confirm selected interns by email.",
        href: "/academy/courses/research-fellowship",
        mesh: "tide" as MeshVariant,
      },
    ],
  },

  joinBanner: {
    title: "Winter Research Internship is open.",
    lede: "Selection-based seats for students who want proof, not just a certificate. Register on the form. We confirm by email.",
    cta: "Register",
    ctaHref: "https://forms.gle/TXSXgLLYj4Wjnxjg7",
    secondaryCta: "Internship details",
    secondaryCtaHref: "/academy/courses/research-fellowship",
    mesh: "aurora" as MeshVariant,
  },

  footer: {
    links: [
      { label: "Programs", href: "/academy/courses" },
      { label: "Events", href: "/academy/events" },
      { label: "Content", href: "/academy/content" },
      { label: "Communities", href: "/academy/communities" },
    ],
    lab: { label: "Seedqura Lab", href: "/" },
  },
};
