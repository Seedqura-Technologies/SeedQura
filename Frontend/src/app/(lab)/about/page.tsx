import type { Metadata } from "next";
import { AboutSection } from "@/components/cgr/AboutSection";
import { ContactProvider } from "@/components/cgr/ContactDialog";
import { SiteFooter } from "@/components/cgr/SiteFooter";
import { SiteNav } from "@/components/cgr/SiteNav";
import { aboutPageSchema, JsonLd } from "@/components/cgr/JsonLd";
import { seoCopy, siteConfig } from "@/lib/cgr-seo";

export const metadata: Metadata = {
  title: { absolute: seoCopy.about.title },
  description: seoCopy.about.description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: seoCopy.about.title,
    description: seoCopy.about.description,
    url: "/about",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seoCopy.about.title,
    description: seoCopy.about.description,
  },
  keywords: [
    "about Seedqura",
    "Seedqura team",
    "Seedqura founder",
    "research lab Roorkee",
  ],
};

export default function AboutPage() {
  return (
    <ContactProvider>
      <div id="top" className="lab-shell min-h-full">
        <JsonLd data={aboutPageSchema()} />
        <SiteNav />
        <main id="main-content" className="bg-black pt-16 text-white">
          <AboutSection />
        </main>
        <SiteFooter />
      </div>
    </ContactProvider>
  );
}
