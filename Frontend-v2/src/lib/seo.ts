/**
 * Seedqura site SEO — single source for URLs, copy, and schema primitives.
 * Claim-safe: research lab + products we can show; no unverified clinical claims.
 */

import { contactEmail, links } from "@/content/cgr-page";

export const siteConfig = {
  name: "Seedqura",
  legalName: "Seedqura Technologies LLP",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.seedqura.com").replace(
    /\/$/,
    "",
  ),
  locale: "en_IN",
  localeHtml: "en",
  region: "IN",
  address: {
    street: "Defense Colony",
    locality: "Roorkee",
    region: "Uttarakhand",
    country: "IN",
    countryName: "India",
  },
  email: contactEmail,
  foundingYear: 2024,
  sameAs: [links.linkedin, links.x, links.instagram] as string[],
} as const;

export const seoCopy = {
  defaultTitle: "Seedqura — Independent research lab for clinic & field",
  titleTemplate: "%s · Seedqura",
  defaultDescription:
    "Seedqura is an independent research lab in Roorkee. NeuroVision for cerebral vasculature, Sampoorna for women’s continuous care, and Field Twin for farm-specific sight — systems we can show.",
  keywords: [
    "Seedqura",
    "Seedqura Technologies",
    "independent research lab",
    "NeuroVision",
    "cerebral vasculature",
    "Sampoorna",
    "women's healthcare",
    "Field Twin",
    "agricultural AI",
    "farm-specific intelligence",
    "precision medicine research",
    "Roorkee",
    "Defense Colony Roorkee",
    "Uttarakhand research lab",
    "DPIIT recognised startup",
    "Udyam MSME",
    "LLPIN ADA-3267",
  ],
  home: {
    title: "Seedqura — Independent research lab for clinic & field",
    description:
      "NeuroVision for cerebral vessels. Sampoorna for women’s care. Field Twin for farm-specific sight. An independent lab in Roorkee that ships what it can show.",
  },
  about: {
    title: "About",
    description:
      "Seedqura is an independent research lab in Roorkee, India — founder, chief advisor, and research team building NeuroVision, Sampoorna, and Field Twin.",
  },
  academy: {
    title: "Learnings",
    description:
      "Seedqura Learnings — workshops, courses, and research programs from an independent lab building NeuroVision, Sampoorna, and Field Twin.",
  },
  ogAlt: "Seedqura — independent research lab for clinic and field",
} as const;

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const productsForSchema = [
  {
    name: "NeuroVision",
    description:
      "Research system for understanding cerebral vasculature in 3D, with AR for surgery training and pre-op comprehension.",
    url: absoluteUrl("/#series"),
  },
  {
    name: "Sampoorna",
    description:
      "One companion for women’s continuous care across cycles, habits, and clinical pathways — with dignity.",
    url: absoluteUrl("/#series"),
  },
  {
    name: "Field Twin",
    description:
      "Farm-specific sight that fuses leaf, soil, twin memory, and drone scout so protect stays precise.",
    url: absoluteUrl("/#series"),
  },
] as const;
