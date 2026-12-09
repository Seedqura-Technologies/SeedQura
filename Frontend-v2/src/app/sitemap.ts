import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/about", changeFrequency: "monthly", priority: 0.85 },
    { path: "/academy", changeFrequency: "weekly", priority: 0.8 },
    { path: "/academy/courses", changeFrequency: "weekly", priority: 0.75 },
    { path: "/academy/events", changeFrequency: "weekly", priority: 0.7 },
    { path: "/academy/content", changeFrequency: "weekly", priority: 0.65 },
    { path: "/academy/communities", changeFrequency: "monthly", priority: 0.6 },
    { path: "/academy/whats-new", changeFrequency: "weekly", priority: 0.6 },
  ];

  return routes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
