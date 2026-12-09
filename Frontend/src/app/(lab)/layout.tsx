import type { Metadata, Viewport } from "next";
import { JsonLd, siteWideJsonLd } from "@/components/cgr/JsonLd";
import { seoCopy, siteConfig } from "@/lib/cgr-seo";
import "./lab.css";

export const metadata: Metadata = {
  keywords: [...seoCopy.keywords],
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.legalName,
  other: {
    "geo.region": "IN-UT",
    "geo.placename": "Roorkee",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

/**
 * Lab surface (`/`, `/about`) — dark story canvas from Frontend-v2.
 * Each page mounts its own nav, footer, and Get in touch provider; the
 * legacy SiteShell chrome in `(site)` stays on legal pages and /research.
 */
export default function LabLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <JsonLd data={siteWideJsonLd()} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black"
      >
        Skip to content
      </a>
      {children}
    </>
  );
}
