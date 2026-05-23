import type { Metadata } from "next";
import { SEO_DEFAULTS } from "@/lib/seo/constants";

type MetadataInput = {
  title?: string;
  description?: string;
  canonicalPath?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function getSiteUrl(): string {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return value && URL.canParse(value) ? value : "http://localhost:3000";
}

export function absoluteUrl(pathOrUrl: string): string {
  if (URL.canParse(pathOrUrl)) {
    return pathOrUrl;
  }

  return new URL(pathOrUrl, getSiteUrl()).toString();
}

export function buildMetadata(input: MetadataInput = {}): Metadata {
  const title = input.title ?? SEO_DEFAULTS.title;
  const description = input.description ?? SEO_DEFAULTS.description;
  const canonicalPath = input.canonicalPath ?? SEO_DEFAULTS.canonicalPath;
  const canonical = absoluteUrl(canonicalPath);
  const ogTitle = input.ogTitle ?? title;
  const ogDescription = input.ogDescription ?? description;
  const ogImage = absoluteUrl(input.ogImage ?? SEO_DEFAULTS.ogImagePath);
  const ogImageAlt = input.ogImageAlt ?? SEO_DEFAULTS.ogImageAlt;

  return {
    title: input.title
      ? title
      : {
          default: SEO_DEFAULTS.title,
          template: `%s | ${SEO_DEFAULTS.siteName}`,
        },
    description,
    metadataBase: new URL(getSiteUrl()),
    alternates: {
      canonical
    },
    robots: {
      index: !input.noIndex,
      follow: !input.noIndex,
      googleBot: {
        index: !input.noIndex,
        follow: !input.noIndex,
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: SEO_DEFAULTS.siteName,
      type: input.type ?? "website",
      images: [{ url: ogImage, alt: ogImageAlt }]
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage]
    }
  };
}
