import type { MetadataRoute } from "next";
import { seoCopy, siteConfig } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: seoCopy.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    lang: siteConfig.localeHtml,
    categories: ["education", "health", "productivity"],
    icons: [
      {
        src: "/logo-mark-flat-64.png",
        sizes: "64x64",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-mark-flat.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
