export type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: string;
  group: "leadership" | "research";
  /** One line — rendered on /about and used as the schema.org description. */
  blurb: string;
};

export type ContactTopic = "general" | "collaborate" | "careers";

/** A destination: in-app route, absolute URL, or the Get in touch dialog. */
export type SiteLink =
  | { label: string; href: string; newTab?: boolean }
  | { label: string; contact: ContactTopic };

/**
 * Learnings (courses, workshops, internship) is its own site.
 * Set `/academy` to use the in-app preview instead of production.
 */
const learningsUrl = (
  process.env.NEXT_PUBLIC_LEARNINGS_URL || "https://www.seedqura.com/academy"
).replace(/\/$/, "");

/** Every destination on the Lab surface — nav, footer, and CTAs read from here. */
export const links = {
  overview: "/#overview",
  series: "/#series",
  technology: "/#technology",
  about: "/about",
  learnings: learningsUrl,
  learningsWorkshops: `${learningsUrl}/events`,
  learningsInternship: `${learningsUrl}/courses/research-fellowship`,
  /** Legal pages live on the production site until they are ported here. */
  privacy: "https://www.seedqura.com/privacy",
  terms: "https://www.seedqura.com/terms",
  linkedin: "https://www.linkedin.com/company/seedqura",
  x: "https://x.com/seedqura",
  instagram: "https://www.instagram.com/seedqura/",
} as const;

export const contactEmail = "gethelp.seedqura@gmail.com";

export type SeriesEpisode = {
  id: string;
  title: string;
  caption: string;
  duration: string;
  tone: "dusk" | "track" | "garage";
  poster?: string;
};

/** Seedqura feature-page content — Field Twin cinema + lab identity. */
export const cgrPage = {
  meta: {
    title: "Seedqura — Independent research lab for clinic & field",
    description:
      "Seedqura is an independent research lab in Roorkee. NeuroVision for cerebral vasculature, Sampoorna for women’s continuous care, and Field Twin for farm-specific sight — systems we can show.",
  },
  nav: {
    brand: "Seedqura",
    links: [
      { label: "Research", href: links.overview },
      { label: "Products", href: links.series },
      { label: "About", href: links.about },
      { label: "Collaborate", contact: "collaborate" },
    ] satisfies readonly SiteLink[],
    cta: { label: "Get in touch", contact: "general" } satisfies SiteLink,
  },
  sectionNav: [
    { id: "overview", label: "Overview", href: links.overview },
    { id: "series", label: "Series", href: links.series },
    { id: "technology", label: "Technology", href: links.technology },
    { id: "about", label: "About", href: links.about },
  ],
  hero: {
    title: "Seedqura",
    lede: "NeuroVision for cerebral vessels. Sampoorna for women’s care. Field Twin for farm-specific sight — an independent lab that ships what it can show.",
  },
  story: {
    id: "overview",
    title: "When knowing met the work",
    paragraphs: [
      "Seedqura is an independent research lab. In the clinic, NeuroVision helps surgeons and students hold cerebral vessels in 3D space — and Sampoorna builds one companion for women’s continuous care, not five siloed apps.",
      "The same discipline of sight reaches the field. On a mixed Indian holding the night still asks too much: three crops, one water line, two eyes. Leaf, soil, drone scout, and a living twin fuse on the glass in hand.",
      "The shift is earlier sight — protect only what matters, leave the healthy strip alone, and let the morning rest. Systems we can show. Where knowing becomes real.",
    ],
    markers: ["Knowing", "Sight", "Precision", "Rest", "Dignity"],
  },
  series: {
    id: "series",
    title: "Systems in motion",
    intro:
      "Two clinic systems — NeuroVision for cerebral vessels, Sampoorna for women’s continuous care — and Field Twin for farm-specific sight. Research that ships as cinema you can watch.",
    episodes: [
      {
        id: "neurovision",
        title: "NeuroVision",
        caption:
          "Surgeons still plan from flat slices. NeuroVision reconstructs cerebral vasculature in 3D for pre-op comprehension, with AR for surgery and training.",
        duration: "3D · AR",
        tone: "dusk",
        poster: "/media/products/neurovision-3d-poster.jpg",
      },
      {
        id: "sampoorna",
        title: "Sampoorna",
        caption:
          "Period trackers, PCOS tools, and clinical pathways live in silos. Sampoorna is one companion across cycles, habits, and care — with dignity, not wellness clichés.",
        duration: "Companion",
        tone: "track",
        poster: "/media/products/sampoorna-poster.jpg",
      },
      {
        id: "field-twin",
        title: "Field Twin",
        caption:
          "Across one monsoon dawn, restless night-watching becomes leaf, soil, twin, and drone scout — so protect is precise and the morning can rest.",
        duration: "90s",
        tone: "garage",
        poster: "/media/story/twin.png",
      },
    ] satisfies SeriesEpisode[],
  },
  data: {
    id: "technology",
    title: "Driven by field memory",
    body: "Farming is intensely signal-driven — leaves, soil moisture, weather, scout passes, and the memory of this holding’s own blocks. Seedqura connects those signals so the decision is local: diagnose, localize, and act only where it matters.",
    secondary:
      "Observe → fuse → twin slice in hand → protect or skip → learn. UI lives on the device glass. No floating dashboard heroics.",
    callouts: [
      { label: "Leaf CV", x: 28, y: 22 },
      { label: "Soil fusion", x: 52, y: 38 },
      { label: "Twin memory", x: 44, y: 48 },
      { label: "Drone scout", x: 58, y: 58 },
      { label: "Protect plan", x: 42, y: 78 },
    ],
    quote: {
      text: "Not every row. The ones that matter.",
      name: "Field Twin",
      role: "Seedqura · claim-safe close",
    },
  },
  about: {
    id: "about",
    eyebrow: "About",
    title: "A small lab that ships what it can show.",
    lede: "Seedqura is an independent research lab in Roorkee — NeuroVision for cerebral vessels, Sampoorna for women’s continuous care, and Field Twin for farm-specific sight.",
    groups: [
      { id: "leadership", label: "Leadership" },
      { id: "research", label: "Research" },
    ],
    members: [
      {
        id: "ansul",
        name: "Mr. Ansul",
        role: "Founder",
        image: "/media/team/ansul.jpg",
        group: "leadership",
        blurb: "Sets the bar — independent research, real proof, tools that earn trust.",
      },
      {
        id: "vaibhav",
        name: "Dr. S. Vaibhav",
        role: "Chief Advisor",
        image: "/media/team/vaibhav.jpg",
        group: "leadership",
        blurb: "Guides research mentorship and strategy, so ambition stays rigorous.",
      },
      {
        id: "sudiksha",
        name: "Ms. Sudiksha Sharma",
        role: "Data Scientist",
        image: "/media/team/sudiksha.jpg",
        group: "research",
        blurb: "Turns leaf, soil, and twin signals into models grounded in the field.",
      },
      {
        id: "srestha",
        name: "Ms. Srestha Biswas",
        role: "R&D Executive",
        image: "/media/team/srestha.jpg",
        group: "research",
        blurb: "Moves research into shipped systems, from field cinema to product.",
      },
    ] satisfies readonly TeamMember[],
    closing: {
      text: "Working on something adjacent?",
      link: { label: "Get in touch", contact: "general" } satisfies SiteLink,
    },
  },
  contact: {
    email: contactEmail,
    lede: "A few lines is plenty. Send opens your mail app, addressed to us.",
    messageLabel: "Message",
    messagePlaceholder: "What are you working on?",
    nameLabel: "Name",
    namePlaceholder: "Your name (optional)",
    submit: "Send",
    sentTitle: "Opening your mail app",
    sentLede: "If nothing opened, write to us directly — we read everything.",
    copy: "Copy",
    copied: "Copied",
    done: "Done",
    close: "Close",
    topics: {
      general: { title: "Get in touch", subject: "Hello from seedqura.com" },
      collaborate: { title: "Collaborate", subject: "Collaboration · seedqura.com" },
      careers: { title: "Careers", subject: "Careers · seedqura.com" },
    } satisfies Record<ContactTopic, { title: string; subject: string }>,
  },
  /** Health-a-thon 2026 — every tile opens Seedqura on LinkedIn. */
  healthathon: {
    id: "moments",
    eyebrow: "Moments",
    title: "Health-a-thon 2026",
    lede: "Cancer Care track — on stage, in front of the jury, and a Special Recognition.",
    link: { label: "More on LinkedIn", href: links.linkedin, newTab: true } satisfies SiteLink,
    items: [
      {
        id: "presenting",
        label: "Presenting",
        src: "/media/healthathon/presenting.jpg",
        alt: "The Seedqura team presenting at Health-a-thon 2026",
        focus: "62% 42%",
      },
      {
        id: "jury",
        label: "Jury Q&A",
        src: "/media/healthathon/team.jpg",
        alt: "The Seedqura team on stage for the Health-a-thon 2026 jury Q&A",
        focus: "50% 38%",
      },
      {
        id: "recognition",
        label: "Special Recognition",
        src: "/media/healthathon/special-recognition.jpg",
        alt: "Seedqura receiving a Special Recognition award in the Cancer Care track at Health-a-thon 2026",
        focus: "50% 50%",
      },
    ],
  },
  closing: {
    text: "A living twin. Earlier sight. Fewer wasted nights. Where knowing becomes real.",
    name: "Seedqura",
    role: "Seedqura Technologies LLP",
  },
  /**
   * Trust marks — quiet institutional recognition.
   * No certificate numbers on-page unless locked; LLPIN is public entity fact.
   */
  trust: {
    eyebrow: "Recognition",
    title: "Verified where it matters",
    lede: "Registered and recognised — so collaboration can rest on paperwork, not pitch decks.",
    marks: [
      {
        id: "dpiit",
        label: "Startup India",
        detail: "DPIIT Recognised",
        sub: "Department for Promotion of Industry and Internal Trade",
        logo: "/media/trust/startup-india.svg",
      },
      {
        id: "msme",
        label: "Udyam MSME",
        detail: "MSME Registered",
        sub: "Ministry of Micro, Small & Medium Enterprises",
        logo: "/media/trust/udyam.svg",
      },
      {
        id: "llp",
        label: "Seedqura Technologies LLP",
        detail: "LLPIN ADA-3267",
        sub: "Registered limited liability partnership",
        logo: "/media/trust/seedqura-mark-mono.svg",
      },
    ],
  },
  footer: {
    columns: [
      {
        title: "Research",
        links: [
          { label: "NeuroVision", href: links.series },
          { label: "Sampoorna", href: links.series },
          { label: "Field Twin", href: links.series },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: links.about },
          { label: "Learnings", href: links.learnings },
          { label: "Careers", contact: "careers" },
          { label: "Contact", contact: "general" },
        ],
      },
      {
        title: "Programs",
        links: [
          { label: "Winter workshop", href: links.learningsWorkshops },
          { label: "Research internship", href: links.learningsInternship },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy", href: links.privacy },
          { label: "Terms", href: links.terms },
        ],
      },
      {
        title: "Social",
        links: [
          { label: "LinkedIn", href: links.linkedin, newTab: true },
          { label: "X", href: links.x, newTab: true },
          { label: "Instagram", href: links.instagram, newTab: true },
        ],
      },
    ] satisfies readonly { title: string; links: readonly SiteLink[] }[],
    copyright: "Seedqura © 2026",
    address: "Defense Colony, Roorkee",
    note: "Seedqura Technologies LLP — cinema and lab proof.",
  },
  media: {
    heroVideo: "/media/hero-field-twin.mp4",
    collage: {
      /** Top-left — NeuroVision 3D brain (+ marker script overlay) */
      brain3d: "/media/products/neurovision-3d.mp4",
      brain3dPoster: "/media/products/neurovision-3d-poster.jpg",
      /** Center-right featured — NeuroVision AR (race-car slot) */
      brainAr: "/media/products/neurovision-ar.mp4",
      brainArPoster: "/media/products/neurovision-ar-poster.jpg",
      /** Bottom-left portrait crop — Sampoorna */
      sampoorna: "/media/products/sampoorna-reel.mp4",
      sampoornaPoster: "/media/products/sampoorna-reel-poster.jpg",
      /** Bottom-right strip — Field Twin agri */
      field: "/media/hero-field-twin.mp4",
      fieldPoster: "/media/story/twin.png",
    },
    seriesFan: {
      /** Left back — drone scout plate (no baked-in text: the crop is narrow) */
      schematic: { src: "/media/series/drone.png", focus: "56% 45%" },
      /** Front-left portrait (kisses the type) — 3D vasculature, dark cinematic */
      joyce: {
        video: "/media/products/neurovision-3d.mp4",
        poster: "/media/products/neurovision-3d-poster.jpg",
        src: "/media/products/neurovision-3d-poster.jpg",
        focus: "48% 42%",
      },
      /** Thin sliver peeking under the front-left portrait — leaf close-up */
      detail: { src: "/media/series/leaf.png", focus: "45% 50%" },
      /** Dark plate behind type (not bright green — type must pop) */
      center: { src: "/media/story/torch.png" },
      /** Front-right tall hero (kisses the type) — NeuroVision AR; zoom trims tablet chrome */
      driver: {
        video: "/media/products/neurovision-ar.mp4",
        poster: "/media/products/neurovision-ar-poster.jpg",
        src: "/media/products/neurovision-ar-poster.jpg",
        focus: "50% 75%",
        zoom: 1.16,
      },
      /** Tallest strip — field aerial */
      aerial: { src: "/media/series/scout.png" },
      /** Right badge — phone / protect UI */
      badge: { src: "/media/story/phone.png" },
    },
    products: [
      {
        id: "neurovision-3d",
        name: "NeuroVision",
        subtitle: "Cerebral vasculature in 3D",
        src: "/media/products/neurovision-3d.mp4",
        poster: "/media/products/neurovision-3d-poster.jpg",
      },
      {
        id: "neurovision-ar",
        name: "NeuroVision AR",
        subtitle: "Overlay for surgery & training",
        src: "/media/products/neurovision-ar.mp4",
        poster: "/media/products/neurovision-ar-poster.jpg",
      },
      {
        id: "sampoorna",
        name: "Sampoorna",
        subtitle: "One companion for her care",
        src: "/media/products/sampoorna-reel.mp4",
        poster: "/media/products/sampoorna-reel-poster.jpg",
      },
      {
        id: "sampoorna-story",
        name: "Sampoorna",
        subtitle: "Continuity across pathways",
        src: "/media/products/sampoorna.mp4",
        poster: "/media/products/sampoorna-poster.jpg",
      },
    ],
    tech: {
      confetti: "/media/story/blocks.png",
      tire: "/media/series/cv.png",
      plot: "/media/series/scout.png",
      garage: "/media/series/clinic.png",
      car: "/media/story/twin.png",
    },
    carousel: [
      { src: "/media/carousel/06-endless-wet-rows.png", label: "Wet rows" },
      { src: "/media/carousel/09-mixed-holding-rise.png", label: "Mixed holding" },
      { src: "/media/carousel/14-phone-linked-scan.png", label: "Linked scan" },
      { src: "/media/carousel/18-twin-waterline-blocks.png", label: "Twin memory" },
      { src: "/media/carousel/21-phone-skip-healthy.png", label: "Skip healthy" },
      { src: "/media/carousel/23-quiet-mixed-canopy.png", label: "Quiet canopy" },
      { src: "/media/carousel/25-phone-down-earth.png", label: "Phone down" },
      { src: "/media/carousel/27-field-hold-real-light.png", label: "Real light" },
    ],
  },
} as const;
