import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import { AcademyShell } from "@/learnings/components/AcademyShell";
import { academyPage } from "@/learnings/content/academy-page";
import "./learnings.css";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-academy",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: academyPage.meta.title,
  description: academyPage.meta.description,
};

/**
 * Standalone Learnings shell (v2 face) — SiteShell chrome stays off.
 * Checkout remains on /enroll/* (production Razorpay).
 */
export default function AcademyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`academy-shell ${instrument.variable} min-h-dvh`}>
      <AcademyShell>{children}</AcademyShell>
    </div>
  );
}
