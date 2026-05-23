import type { MetadataRoute } from "next";
import { PRACTICE_AREAS } from "@/lib/public-content/placeholders";
import { absoluteUrl } from "@/lib/seo/metadata";
import { isSupabasePublicConfigured } from "@/lib/supabase/config";
import { getPublishedAssociates, getPublishedBlogPosts, getPublishedPracticeAreas } from "@/lib/supabase/public-content";
import { isValidSlug } from "@/lib/validations/slug";

type SitemapEntry = { path: string; priority: number; lastModified?: Date };

const STATIC_PUBLIC_PATHS: SitemapEntry[] = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.7 },
  { path: "/practice-areas", priority: 0.85 },
  { path: "/associates", priority: 0.7 },
  { path: "/blog", priority: 0.65 },
  { path: "/faqs", priority: 0.6 },
  { path: "/contact", priority: 0.75 },
  { path: "/privacy-policy", priority: 0.3 },
  { path: "/disclaimer", priority: 0.3 },
];

async function safeDynamicPaths(): Promise<SitemapEntry[]> {
  const entries: SitemapEntry[] = [];
  const supabaseConfigured = isSupabasePublicConfigured();

  if (!supabaseConfigured) {
    entries.push(
      ...PRACTICE_AREAS.filter((area) => isValidSlug(area.slug)).map((area) => ({ path: `/practice-areas/${area.slug}`, priority: 0.72 })),
    );
    return entries;
  }

  try {
    const practiceAreas = await getPublishedPracticeAreas();
    entries.push(
      ...practiceAreas
        .filter((area) => isValidSlug(area.slug))
        .map((area) => ({ path: `/practice-areas/${area.slug}`, priority: 0.75, lastModified: new Date(area.updated_at) })),
    );
  } catch {
    // Exclude dynamic practice paths when Supabase is configured but unavailable.
  }

  try {
    const associates = await getPublishedAssociates();
    entries.push(
      ...associates
        .filter((associate) => isValidSlug(associate.slug))
        .map((associate) => ({ path: `/associates/${associate.slug}`, priority: 0.62, lastModified: new Date(associate.updated_at) })),
    );
  } catch {
    // Ignore when Supabase env is unavailable locally.
  }

  try {
    const posts = await getPublishedBlogPosts();
    entries.push(
      ...posts
        .filter((post) => isValidSlug(post.slug))
        .map((post) => ({ path: `/blog/${post.slug}`, priority: 0.55, lastModified: post.updated_at ? new Date(post.updated_at) : undefined })),
    );
  } catch {
    // Ignore when Supabase env is unavailable locally.
  }

  return entries;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const dynamicPaths = await safeDynamicPaths();

  return [...STATIC_PUBLIC_PATHS, ...dynamicPaths].map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified: entry.lastModified ?? now,
    changeFrequency: "weekly",
    priority: entry.priority,
  }));
}
