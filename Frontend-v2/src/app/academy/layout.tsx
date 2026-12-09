import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import { AcademyShell } from "@/components/academy/AcademyShell";
import { academyPage } from "@/content/academy-page";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-academy",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: academyPage.meta.title,
    template: "%s · Seedqura Learnings",
  },
  description: academyPage.meta.description,
  alternates: { canonical: "/academy" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: academyPage.meta.title,
    description: academyPage.meta.description,
    url: "/academy",
    type: "website",
  },
}

export default function AcademyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`academy-shell ${instrument.variable} min-h-dvh`}>
      <AcademyShell>{children}</AcademyShell>
    </div>
  );
}
