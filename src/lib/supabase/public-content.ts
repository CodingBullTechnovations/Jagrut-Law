import "server-only";
import { cache } from "react";
import type { PostgrestError } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/supabase";

function assertNoQueryError(error: PostgrestError | null, context: string): void {
  if (error) {
    throw new Error(`${context}: ${error.message}`);
  }
}

export const getPublishedSiteSettings = cache(async (): Promise<Tables<"site_settings"> | null> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("is_published", true)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  assertNoQueryError(error, "Failed to fetch site settings");
  return data;
});

export const getPublishedHomepageSections = cache(async (): Promise<Tables<"homepage_sections">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("homepage_sections")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  assertNoQueryError(error, "Failed to fetch homepage sections");
  return data ?? [];
});

export const getPublishedHomepageMediaItems = cache(async (): Promise<Tables<"homepage_media_items">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("homepage_media_items")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  assertNoQueryError(error, "Failed to fetch homepage media items");
  return data ?? [];
});

export async function getPublishedHomepageMediaItemsBySection(sectionKey: string): Promise<Tables<"homepage_media_items">[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("homepage_media_items")
    .select("*")
    .eq("section_key", sectionKey)
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  assertNoQueryError(error, "Failed to fetch homepage media items by section");
  return data ?? [];
}

export const getPublishedAssociates = cache(async (): Promise<Tables<"associates">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("associates")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  assertNoQueryError(error, "Failed to fetch associates");
  return data ?? [];
});

export async function getPublishedAssociateBySlug(slug: string): Promise<Tables<"associates"> | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("associates")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  assertNoQueryError(error, "Failed to fetch associate by slug");
  return data;
}

export const getPublishedPracticeAreas = cache(async (): Promise<Tables<"practice_areas">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("practice_areas")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  assertNoQueryError(error, "Failed to fetch practice areas");
  return data ?? [];
});

export async function getPublishedPracticeAreaBySlug(slug: string): Promise<Tables<"practice_areas"> | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("practice_areas")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  assertNoQueryError(error, "Failed to fetch practice area by slug");
  return data;
}

export const getPublishedServicePages = cache(async (): Promise<Tables<"service_pages">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("service_pages")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  assertNoQueryError(error, "Failed to fetch service pages");
  return data ?? [];
});

export async function getPublishedServicePageBySlug(slug: string): Promise<Tables<"service_pages"> | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("service_pages")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  assertNoQueryError(error, "Failed to fetch service page by slug");
  return data;
}

export const getPublishedBlogCategories = cache(async (): Promise<Tables<"blog_categories">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("blog_categories")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  assertNoQueryError(error, "Failed to fetch blog categories");
  return data ?? [];
});

export const getPublishedBlogPosts = cache(async (): Promise<Tables<"blog_posts">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("sort_order", { ascending: true });

  assertNoQueryError(error, "Failed to fetch blog posts");
  return data ?? [];
});

export async function getPublishedBlogPostBySlug(slug: string): Promise<Tables<"blog_posts"> | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  assertNoQueryError(error, "Failed to fetch blog post by slug");
  return data;
}

export const getPublishedFaqs = cache(async (): Promise<Tables<"faqs">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("faqs")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  assertNoQueryError(error, "Failed to fetch FAQs");
  return data ?? [];
});

export const getPublishedTestimonials = cache(async (): Promise<Tables<"testimonials">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  assertNoQueryError(error, "Failed to fetch testimonials");
  return data ?? [];
});

export const getPublishedTeamProfiles = cache(async (): Promise<Tables<"team_profiles">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("team_profiles")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  assertNoQueryError(error, "Failed to fetch team profiles");
  return data ?? [];
});

export const getPublishedMediaAssets = cache(async (): Promise<Tables<"media_assets">[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("media_assets")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  assertNoQueryError(error, "Failed to fetch media assets");
  return data ?? [];
});
