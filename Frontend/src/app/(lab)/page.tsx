import type { Metadata } from "next";
import { ClosingQuote } from "@/components/cgr/ClosingQuote";
import { ContactProvider } from "@/components/cgr/ContactDialog";
import { DataSection } from "@/components/cgr/DataSection";
import { HealthathonStrip } from "@/components/cgr/HealthathonStrip";
import { Hero } from "@/components/cgr/Hero";
import { SectionPillNav } from "@/components/cgr/SectionPillNav";
import { SeriesSection } from "@/components/cgr/SeriesSection";
import { SiteFooter } from "@/components/cgr/SiteFooter";
import { SiteNav } from "@/components/cgr/SiteNav";
import { StorySection } from "@/components/cgr/StorySection";
import { TrustMarks } from "@/components/cgr/TrustMarks";
import {
  homePageSchema,
  JsonLd,
  productsSchema,
} from "@/components/cgr/JsonLd";
import { seoCopy, siteConfig } from "@/lib/cgr-seo";

export const metadata: Metadata = {
  title: { absolute: seoCopy.home.title },
  description: seoCopy.home.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: seoCopy.home.title,
    description: seoCopy.home.description,
    url: "/",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seoCopy.home.title,
    description: seoCopy.home.description,
  },
};

export default function Home() {
  return (
    <ContactProvider>
      <div className="lab-shell min-h-full">
        <JsonLd data={[homePageSchema(), ...productsSchema()]} />
        <SiteNav />
        <SectionPillNav />
        <main id="main-content" className="bg-black text-white">
          <Hero />
          <StorySection />
          <SeriesSection />
          <DataSection />
          <TrustMarks />
          <HealthathonStrip />
          <ClosingQuote />
        </main>
        <SiteFooter />
      </div>
    </ContactProvider>
  );
}
