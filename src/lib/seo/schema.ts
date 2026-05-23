import { absoluteUrl, getSiteUrl } from "@/lib/seo/metadata";
import { JAGRUT_LAW_LOCATION } from "@/lib/public-content/location";

export type JsonLd = Record<string, unknown>;

export function buildOrganizationSchema(): JsonLd {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LegalService"],
    name: "Jagrut Law Firm",
    url: siteUrl,
    image: absoluteUrl("/hero/hero-poster.jpg")
  };
}

export function buildLocalLegalServiceSchema(): JsonLd {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: JAGRUT_LAW_LOCATION.firmName,
    url: siteUrl,
    image: absoluteUrl("/hero/hero-poster.jpg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: "304, Third Floor, Kamdhenu Complex, Ashram Rd, behind Toran Dining Hall, opposite Sales India, Shreyas Colony, Navrangpura",
      addressLocality: JAGRUT_LAW_LOCATION.city,
      addressRegion: JAGRUT_LAW_LOCATION.region,
      postalCode: JAGRUT_LAW_LOCATION.postalCode,
      addressCountry: JAGRUT_LAW_LOCATION.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: JAGRUT_LAW_LOCATION.latitude,
      longitude: JAGRUT_LAW_LOCATION.longitude,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Ahmedabad",
      },
      {
        "@type": "AdministrativeArea",
        name: "Gujarat",
      },
    ],
  };
}

export function buildPersonSchema(input: {
  name: string;
  description?: string | null;
  jobTitle?: string | null;
  image?: string | null;
  path: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: input.name,
    description: input.description ?? undefined,
    jobTitle: input.jobTitle ?? undefined,
    image: input.image ? absoluteUrl(input.image) : undefined,
    url: absoluteUrl(input.path),
    worksFor: {
      "@type": "Organization",
      name: "Jagrut Law Firm",
      url: getSiteUrl(),
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function buildFaqSchema(items: Array<{ question: string; answer: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

export function buildArticleSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
}): JsonLd {
  const publishedDate = input.datePublished && !Number.isNaN(Date.parse(input.datePublished))
    ? new Date(input.datePublished).toISOString()
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    datePublished: publishedDate,
    dateModified: input.dateModified ?? publishedDate,
    author: {
      "@type": "Organization",
      name: "Jagrut Law Firm",
      url: getSiteUrl()
    },
    publisher: {
      "@type": "Organization",
      name: "Jagrut Law Firm",
      url: getSiteUrl()
    }
  };
}
