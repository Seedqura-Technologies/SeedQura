import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { JsonLd, siteWideJsonLd } from "@/components/seo/JsonLd";
import { seoCopy, siteConfig } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: seoCopy.defaultTitle,
    template: seoCopy.titleTemplate,
  },
  description: seoCopy.defaultDescription,
  keywords: [...seoCopy.keywords],
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.legalName,
  applicationName: siteConfig.name,
  category: "technology",
  classification: "Research Laboratory",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      en: "/",
    },
  },
  icons: {
    icon: [
      { url: "/logo-mark-flat-64.png", sizes: "64x64", type: "image/png" },
      { url: "/logo-mark-flat.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/logo-mark-flat-64.png", sizes: "64x64", type: "image/png" }],
    shortcut: "/logo-mark-flat-64.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: seoCopy.defaultTitle,
    description: seoCopy.defaultDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: seoCopy.ogAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoCopy.defaultTitle,
    description: seoCopy.defaultDescription,
    images: ["/twitter-image"],
  },
  other: {
    "geo.region": "IN-UT",
    "geo.placename": "Roorkee",
  },
};

/** Allow pinch / browser zoom — premium sites never lock scale. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f5" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={siteConfig.localeHtml}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans antialiased">
        <JsonLd data={siteWideJsonLd()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
