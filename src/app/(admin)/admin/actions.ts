"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ZodError } from "zod";
import {
  createRecord,
  deleteRecord,
  parseJsonObject,
  updateRecord,
} from "@/lib/admin/content-service";
import { requireAdminActionUser } from "@/lib/security/auth";
import {
  associateSchema,
  blogCategorySchema,
  blogPostSchema,
  faqSchema,
  homepageMediaItemSchema,
  homepageSectionSchema,
  idSchema,
  mediaAssetSchema,
  practiceAreaSchema,
  servicePageSchema,
  siteSettingsSchema,
  teamProfileSchema,
  testimonialSchema,
} from "@/lib/validations/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function toOptionalText(formData: FormData, key: string): string | null {
  const raw = formData.get(key);
  if (typeof raw !== "string") return null;
  const value = raw.trim();
  return value.length === 0 ? null : value;
}

function toRequiredText(formData: FormData, key: string): string {
  const raw = formData.get(key);
  if (typeof raw !== "string") return "";
  return raw.trim();
}

function toBoolean(formData: FormData, key: string): boolean {
  return formData.get(key) === "on";
}

function toInteger(formData: FormData, key: string): number {
  const value = toRequiredText(formData, key);
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function toStringList(formData: FormData, key: string): string[] {
  const value = toOptionalText(formData, key);
  if (!value) return [];

  return Array.from(
    new Set(
      value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  );
}

function toUuidOrNull(formData: FormData, key: string): string | null {
  const value = toOptionalText(formData, key);
  return value ?? null;
}

function toIsoDateTimeOrNull(formData: FormData, key: string): string | null {
  const value = toOptionalText(formData, key);
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed.toISOString();
}

function toErrorCode(error: unknown): string {
  if (error instanceof ZodError) return "invalid_input";
  if (error instanceof Error) {
    if (error.message.includes("Invalid")) return "invalid_input";
    if (error.message.includes("duplicate key")) return "duplicate_value";
    if (error.message.includes("Unauthorized")) return "admin_access_required";
  }
  return "unexpected";
}

function successRedirect(path: string, status: string) {
  revalidatePath(path);
  redirect(`${path}?status=${status}`);
}

function errorRedirect(path: string, error: unknown) {
  const errorCode = toErrorCode(error);
  redirect(`${path}?error=${errorCode}`);
}

export async function loginAction(formData: FormData) {
  const email = toRequiredText(formData, "email");
  const password = toRequiredText(formData, "password");

  if (!email || !password) {
    redirect("/admin/login?error=invalid_input");
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error || !data.user) {
    redirect("/admin/login?error=invalid_credentials");
  }

  const role = data.user.app_metadata?.role;
  if (role !== "admin") {
    await supabase.auth.signOut();
    redirect("/admin/login?error=admin_access_required");
  }

  redirect("/admin/dashboard?status=logged_in");
}

export async function logoutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login?status=logged_out");
}

export async function createSiteSettingsAction(formData: FormData) {
  const path = "/admin/site-settings";
  try {
    const user = await requireAdminActionUser();
    const payload = siteSettingsSchema.parse({
      site_name: toRequiredText(formData, "site_name"),
      primary_phone: toOptionalText(formData, "primary_phone"),
      primary_email: toOptionalText(formData, "primary_email"),
      office_address: toOptionalText(formData, "office_address"),
      footer_text: toOptionalText(formData, "footer_text"),
      default_seo_title: toOptionalText(formData, "default_seo_title"),
      default_seo_description: toOptionalText(formData, "default_seo_description"),
      default_og_image: toOptionalText(formData, "default_og_image"),
      default_og_image_alt: toOptionalText(formData, "default_og_image_alt"),
      canonical_base_url: toOptionalText(formData, "canonical_base_url"),
      is_published: toBoolean(formData, "is_published"),
    });

    await createRecord(
      "site_settings",
      {
        ...payload,
        social_links: parseJsonObject(toOptionalText(formData, "social_links")),
      },
      user.id,
    );

    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateSiteSettingsAction(formData: FormData) {
  const path = "/admin/site-settings";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = siteSettingsSchema.parse({
      site_name: toRequiredText(formData, "site_name"),
      primary_phone: toOptionalText(formData, "primary_phone"),
      primary_email: toOptionalText(formData, "primary_email"),
      office_address: toOptionalText(formData, "office_address"),
      footer_text: toOptionalText(formData, "footer_text"),
      default_seo_title: toOptionalText(formData, "default_seo_title"),
      default_seo_description: toOptionalText(formData, "default_seo_description"),
      default_og_image: toOptionalText(formData, "default_og_image"),
      default_og_image_alt: toOptionalText(formData, "default_og_image_alt"),
      canonical_base_url: toOptionalText(formData, "canonical_base_url"),
      is_published: toBoolean(formData, "is_published"),
    });

    await updateRecord(
      "site_settings",
      id,
      {
        ...payload,
        social_links: parseJsonObject(toOptionalText(formData, "social_links")),
      },
      user.id,
    );

    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteSiteSettingsAction(formData: FormData) {
  const path = "/admin/site-settings";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("site_settings", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createHomepageSectionAction(formData: FormData) {
  const path = "/admin/homepage";
  try {
    const user = await requireAdminActionUser();
    const payload = homepageSectionSchema.parse({
      section_key: toRequiredText(formData, "section_key"),
      title: toOptionalText(formData, "title"),
      subtitle: toOptionalText(formData, "subtitle"),
      body: toOptionalText(formData, "body"),
      cta_label: toOptionalText(formData, "cta_label"),
      cta_href: toOptionalText(formData, "cta_href"),
      media_url: toOptionalText(formData, "media_url"),
      media_alt: toOptionalText(formData, "media_alt"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await createRecord("homepage_sections", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateHomepageSectionAction(formData: FormData) {
  const path = "/admin/homepage";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = homepageSectionSchema.parse({
      section_key: toRequiredText(formData, "section_key"),
      title: toOptionalText(formData, "title"),
      subtitle: toOptionalText(formData, "subtitle"),
      body: toOptionalText(formData, "body"),
      cta_label: toOptionalText(formData, "cta_label"),
      cta_href: toOptionalText(formData, "cta_href"),
      media_url: toOptionalText(formData, "media_url"),
      media_alt: toOptionalText(formData, "media_alt"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await updateRecord("homepage_sections", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteHomepageSectionAction(formData: FormData) {
  const path = "/admin/homepage";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("homepage_sections", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createHomepageMediaItemAction(formData: FormData) {
  const path = "/admin/homepage";
  try {
    const user = await requireAdminActionUser();
    const payload = homepageMediaItemSchema.parse({
      section_key: toRequiredText(formData, "section_key"),
      image_url: toRequiredText(formData, "image_url"),
      alt_text: toRequiredText(formData, "alt_text"),
      caption: toOptionalText(formData, "caption"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
    });

    await createRecord("homepage_media_items", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateHomepageMediaItemAction(formData: FormData) {
  const path = "/admin/homepage";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = homepageMediaItemSchema.parse({
      section_key: toRequiredText(formData, "section_key"),
      image_url: toRequiredText(formData, "image_url"),
      alt_text: toRequiredText(formData, "alt_text"),
      caption: toOptionalText(formData, "caption"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
    });

    await updateRecord("homepage_media_items", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteHomepageMediaItemAction(formData: FormData) {
  const path = "/admin/homepage";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("homepage_media_items", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createPracticeAreaAction(formData: FormData) {
  const path = "/admin/practice-areas";
  try {
    const user = await requireAdminActionUser();
    const payload = practiceAreaSchema.parse({
      name: toRequiredText(formData, "name"),
      slug: toRequiredText(formData, "slug"),
      summary: toOptionalText(formData, "summary"),
      content: toOptionalText(formData, "content"),
      featured_image: toOptionalText(formData, "featured_image"),
      featured_image_alt: toOptionalText(formData, "featured_image_alt"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await createRecord("practice_areas", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updatePracticeAreaAction(formData: FormData) {
  const path = "/admin/practice-areas";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = practiceAreaSchema.parse({
      name: toRequiredText(formData, "name"),
      slug: toRequiredText(formData, "slug"),
      summary: toOptionalText(formData, "summary"),
      content: toOptionalText(formData, "content"),
      featured_image: toOptionalText(formData, "featured_image"),
      featured_image_alt: toOptionalText(formData, "featured_image_alt"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await updateRecord("practice_areas", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deletePracticeAreaAction(formData: FormData) {
  const path = "/admin/practice-areas";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("practice_areas", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createServicePageAction(formData: FormData) {
  const path = "/admin/service-pages";
  try {
    const user = await requireAdminActionUser();
    const payload = servicePageSchema.parse({
      practice_area_id: toUuidOrNull(formData, "practice_area_id"),
      title: toRequiredText(formData, "title"),
      slug: toRequiredText(formData, "slug"),
      excerpt: toOptionalText(formData, "excerpt"),
      content: toOptionalText(formData, "content"),
      hero_image: toOptionalText(formData, "hero_image"),
      hero_image_alt: toOptionalText(formData, "hero_image_alt"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await createRecord("service_pages", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateServicePageAction(formData: FormData) {
  const path = "/admin/service-pages";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = servicePageSchema.parse({
      practice_area_id: toUuidOrNull(formData, "practice_area_id"),
      title: toRequiredText(formData, "title"),
      slug: toRequiredText(formData, "slug"),
      excerpt: toOptionalText(formData, "excerpt"),
      content: toOptionalText(formData, "content"),
      hero_image: toOptionalText(formData, "hero_image"),
      hero_image_alt: toOptionalText(formData, "hero_image_alt"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await updateRecord("service_pages", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteServicePageAction(formData: FormData) {
  const path = "/admin/service-pages";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("service_pages", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createBlogCategoryAction(formData: FormData) {
  const path = "/admin/blog-categories";
  try {
    const user = await requireAdminActionUser();
    const payload = blogCategorySchema.parse({
      name: toRequiredText(formData, "name"),
      slug: toRequiredText(formData, "slug"),
      description: toOptionalText(formData, "description"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await createRecord("blog_categories", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateBlogCategoryAction(formData: FormData) {
  const path = "/admin/blog-categories";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = blogCategorySchema.parse({
      name: toRequiredText(formData, "name"),
      slug: toRequiredText(formData, "slug"),
      description: toOptionalText(formData, "description"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await updateRecord("blog_categories", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteBlogCategoryAction(formData: FormData) {
  const path = "/admin/blog-categories";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("blog_categories", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createBlogPostAction(formData: FormData) {
  const path = "/admin/blog-posts";
  try {
    const user = await requireAdminActionUser();
    const payload = blogPostSchema.parse({
      category_id: toUuidOrNull(formData, "category_id"),
      title: toRequiredText(formData, "title"),
      slug: toRequiredText(formData, "slug"),
      excerpt: toOptionalText(formData, "excerpt"),
      content: toRequiredText(formData, "content"),
      cover_image: toOptionalText(formData, "cover_image"),
      cover_image_alt: toOptionalText(formData, "cover_image_alt"),
      published_at: toIsoDateTimeOrNull(formData, "published_at"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await createRecord("blog_posts", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateBlogPostAction(formData: FormData) {
  const path = "/admin/blog-posts";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = blogPostSchema.parse({
      category_id: toUuidOrNull(formData, "category_id"),
      title: toRequiredText(formData, "title"),
      slug: toRequiredText(formData, "slug"),
      excerpt: toOptionalText(formData, "excerpt"),
      content: toRequiredText(formData, "content"),
      cover_image: toOptionalText(formData, "cover_image"),
      cover_image_alt: toOptionalText(formData, "cover_image_alt"),
      published_at: toIsoDateTimeOrNull(formData, "published_at"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await updateRecord("blog_posts", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteBlogPostAction(formData: FormData) {
  const path = "/admin/blog-posts";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("blog_posts", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createFaqAction(formData: FormData) {
  const path = "/admin/faqs";
  try {
    const user = await requireAdminActionUser();
    const payload = faqSchema.parse({
      question: toRequiredText(formData, "question"),
      answer: toRequiredText(formData, "answer"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await createRecord("faqs", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateFaqAction(formData: FormData) {
  const path = "/admin/faqs";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = faqSchema.parse({
      question: toRequiredText(formData, "question"),
      answer: toRequiredText(formData, "answer"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await updateRecord("faqs", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteFaqAction(formData: FormData) {
  const path = "/admin/faqs";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("faqs", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createTestimonialAction(formData: FormData) {
  const path = "/admin/testimonials";
  try {
    const user = await requireAdminActionUser();
    const payload = testimonialSchema.parse({
      client_name: toOptionalText(formData, "client_name"),
      designation: toOptionalText(formData, "designation"),
      location: toOptionalText(formData, "location"),
      quote: toRequiredText(formData, "quote"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
    });

    await createRecord("testimonials", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateTestimonialAction(formData: FormData) {
  const path = "/admin/testimonials";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = testimonialSchema.parse({
      client_name: toOptionalText(formData, "client_name"),
      designation: toOptionalText(formData, "designation"),
      location: toOptionalText(formData, "location"),
      quote: toRequiredText(formData, "quote"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
    });

    await updateRecord("testimonials", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteTestimonialAction(formData: FormData) {
  const path = "/admin/testimonials";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("testimonials", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createAssociateAction(formData: FormData) {
  const path = "/admin/associates";
  try {
    const user = await requireAdminActionUser();
    const payload = associateSchema.parse({
      full_name: toRequiredText(formData, "full_name"),
      slug: toRequiredText(formData, "slug"),
      designation: toRequiredText(formData, "designation"),
      short_description: toRequiredText(formData, "short_description"),
      detailed_bio: toRequiredText(formData, "detailed_bio"),
      qualifications: toOptionalText(formData, "qualifications"),
      experience_summary: toOptionalText(formData, "experience_summary"),
      practice_focus: toStringList(formData, "practice_focus"),
      profile_photo: toRequiredText(formData, "profile_photo"),
      photo_alt_text: toRequiredText(formData, "photo_alt_text"),
      display_email: toOptionalText(formData, "display_email"),
      display_phone: toOptionalText(formData, "display_phone"),
      show_contact_details: toBoolean(formData, "show_contact_details"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await createRecord("associates", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateAssociateAction(formData: FormData) {
  const path = "/admin/associates";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = associateSchema.parse({
      full_name: toRequiredText(formData, "full_name"),
      slug: toRequiredText(formData, "slug"),
      designation: toRequiredText(formData, "designation"),
      short_description: toRequiredText(formData, "short_description"),
      detailed_bio: toRequiredText(formData, "detailed_bio"),
      qualifications: toOptionalText(formData, "qualifications"),
      experience_summary: toOptionalText(formData, "experience_summary"),
      practice_focus: toStringList(formData, "practice_focus"),
      profile_photo: toRequiredText(formData, "profile_photo"),
      photo_alt_text: toRequiredText(formData, "photo_alt_text"),
      display_email: toOptionalText(formData, "display_email"),
      display_phone: toOptionalText(formData, "display_phone"),
      show_contact_details: toBoolean(formData, "show_contact_details"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await updateRecord("associates", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteAssociateAction(formData: FormData) {
  const path = "/admin/associates";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("associates", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createTeamProfileAction(formData: FormData) {
  const path = "/admin/team";
  try {
    const user = await requireAdminActionUser();
    const payload = teamProfileSchema.parse({
      full_name: toRequiredText(formData, "full_name"),
      slug: toRequiredText(formData, "slug"),
      designation: toOptionalText(formData, "designation"),
      bio: toOptionalText(formData, "bio"),
      photo_url: toOptionalText(formData, "photo_url"),
      photo_alt: toOptionalText(formData, "photo_alt"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await createRecord("team_profiles", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateTeamProfileAction(formData: FormData) {
  const path = "/admin/team";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = teamProfileSchema.parse({
      full_name: toRequiredText(formData, "full_name"),
      slug: toRequiredText(formData, "slug"),
      designation: toOptionalText(formData, "designation"),
      bio: toOptionalText(formData, "bio"),
      photo_url: toOptionalText(formData, "photo_url"),
      photo_alt: toOptionalText(formData, "photo_alt"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
      seo_title: toOptionalText(formData, "seo_title"),
      seo_description: toOptionalText(formData, "seo_description"),
      og_title: toOptionalText(formData, "og_title"),
      og_description: toOptionalText(formData, "og_description"),
      og_image: toOptionalText(formData, "og_image"),
      og_image_alt: toOptionalText(formData, "og_image_alt"),
    });

    await updateRecord("team_profiles", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteTeamProfileAction(formData: FormData) {
  const path = "/admin/team";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("team_profiles", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function createMediaAssetAction(formData: FormData) {
  const path = "/admin/media";
  try {
    const user = await requireAdminActionUser();
    const payload = mediaAssetSchema.parse({
      title: toRequiredText(formData, "title"),
      file_path: toRequiredText(formData, "file_path"),
      public_url: toOptionalText(formData, "public_url"),
      mime_type: toRequiredText(formData, "mime_type"),
      file_size_bytes: toInteger(formData, "file_size_bytes"),
      width: toOptionalText(formData, "width") ? toInteger(formData, "width") : null,
      height: toOptionalText(formData, "height") ? toInteger(formData, "height") : null,
      alt_text: toOptionalText(formData, "alt_text"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
    });

    await createRecord("media_assets", payload, user.id);
    successRedirect(path, "created");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function updateMediaAssetAction(formData: FormData) {
  const path = "/admin/media";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    const payload = mediaAssetSchema.parse({
      title: toRequiredText(formData, "title"),
      file_path: toRequiredText(formData, "file_path"),
      public_url: toOptionalText(formData, "public_url"),
      mime_type: toRequiredText(formData, "mime_type"),
      file_size_bytes: toInteger(formData, "file_size_bytes"),
      width: toOptionalText(formData, "width") ? toInteger(formData, "width") : null,
      height: toOptionalText(formData, "height") ? toInteger(formData, "height") : null,
      alt_text: toOptionalText(formData, "alt_text"),
      sort_order: toInteger(formData, "sort_order"),
      is_published: toBoolean(formData, "is_published"),
    });

    await updateRecord("media_assets", id, payload, user.id);
    successRedirect(path, "updated");
  } catch (error) {
    errorRedirect(path, error);
  }
}

export async function deleteMediaAssetAction(formData: FormData) {
  const path = "/admin/media";
  try {
    const user = await requireAdminActionUser();
    const id = idSchema.parse(toRequiredText(formData, "id"));
    await deleteRecord("media_assets", id, user.id);
    successRedirect(path, "deleted");
  } catch (error) {
    errorRedirect(path, error);
  }
}
