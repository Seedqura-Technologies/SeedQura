import type { MetadataRoute } from "next";
import { getCourseIds } from "@/learnings/content/courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.seedqura.com";
  const lastModified = new Date();

  const pages = [
    "",
    "/about",
    "/research",
    "/academy",
    "/academy/courses",
    "/academy/events",
    "/academy/content",
    ...getCourseIds().map((id) => `/academy/courses/${id}`),
    // Legacy course URLs still redirect
    ...getCourseIds().map((id) => `/academy/${id}`),
    "/privacy",
    "/terms",
    "/cookies",
    "/refund-policy",
    "/disclaimer",
  ];

  return pages.map((path) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency: path.match(/^\/(privacy|terms|cookies|refund|disclaimer)/)
      ? ("yearly" as const)
      : ("monthly" as const),
    priority:
      path === ""
        ? 1
        : path.match(/^\/(privacy|terms|cookies|refund|disclaimer)/)
          ? 0.5
          : 0.8,
  }));
}
