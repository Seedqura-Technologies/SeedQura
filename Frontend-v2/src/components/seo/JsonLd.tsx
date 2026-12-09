import { absoluteUrl, productsForSchema, siteConfig } from "@/lib/seo";
import { cgrPage } from "@/content/cgr-page";

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  const payload = Array.isArray(data) ? data : [data];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload.length === 1 ? payload[0] : payload),
      }}
    />
  );
}

export function organizationSchema() {
  const { address } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ResearchOrganization"],
    "@id": absoluteUrl("/#organization"),
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl("/logo-mark-flat.svg"),
    image: absoluteUrl("/opengraph-image"),
    email: siteConfig.email,
    foundingDate: String(siteConfig.foundingYear),
    description: cgrPage.meta.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.locality,
      addressRegion: address.region,
      addressCountry: address.country,
    },
    areaServed: {
      "@type": "Country",
      name: address.countryName,
    },
    sameAs: siteConfig.sameAs,
    identifier: [
      {
        "@type": "PropertyValue",
        name: "LLPIN",
        value: "ADA-3267",
      },
    ],
    award: [
      "DPIIT Recognised Startup",
      "Udyam MSME Registered",
    ],
    knowsAbout: [
      "NeuroVision",
      "cerebral vasculature",
      "Sampoorna",
      "women's healthcare",
      "Field Twin",
      "agricultural intelligence",
      "independent research",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": absoluteUrl("/#organization") },
    inLanguage: siteConfig.localeHtml,
    description: cgrPage.meta.description,
  };
}

export function homePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": absoluteUrl("/#webpage"),
    url: absoluteUrl("/"),
    name: seoSafeTitle(),
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#organization") },
    description: cgrPage.meta.description,
    inLanguage: siteConfig.localeHtml,
    primaryImageOfPage: absoluteUrl("/opengraph-image"),
  };
}

function seoSafeTitle() {
  return "Seedqura — Independent research lab for clinic & field";
}

export function productsSchema() {
  return productsForSchema.map((p) => ({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    description: p.description,
    url: p.url,
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    provider: { "@id": absoluteUrl("/#organization") },
  }));
}

export function aboutPageSchema() {
  const people = cgrPage.about.members.map((m) => ({
    "@type": "Person",
    name: m.name,
    jobTitle: m.role,
    worksFor: { "@id": absoluteUrl("/#organization") },
    image: absoluteUrl(m.image),
    description: m.blurb,
  }));

  return [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": absoluteUrl("/about#webpage"),
      url: absoluteUrl("/about"),
      name: "About · Seedqura",
      isPartOf: { "@id": absoluteUrl("/#website") },
      about: { "@id": absoluteUrl("/#organization") },
      inLanguage: siteConfig.localeHtml,
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Seedqura team",
      itemListElement: people.map((person, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: person,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: absoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: absoluteUrl("/about"),
        },
      ],
    },
  ];
}

export function siteWideJsonLd() {
  return [organizationSchema(), websiteSchema()];
}
