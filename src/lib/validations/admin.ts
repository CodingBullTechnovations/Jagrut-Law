import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const sectionKeyRegex = /^[a-z0-9]+(?:[_-][a-z0-9]+)*$/;

const optionalText = (max: number) => z.string().trim().max(max).nullable().optional();

export const idSchema = z.string().uuid();
export const sortOrderSchema = z.number().int().min(0).max(9999);
export const slugSchema = z.string().trim().min(2).max(160).regex(slugRegex);
export const sectionKeySchema = z.string().trim().min(2).max(160).regex(sectionKeyRegex);
export const urlSchema = z.string().trim().url();

export const seoFieldsSchema = z.object({
  seo_title: optionalText(160),
  seo_description: optionalText(320),
  og_title: optionalText(160),
  og_description: optionalText(320),
  og_image: optionalText(1024),
  og_image_alt: optionalText(180),
});

export const siteSettingsSchema = z.object({
  site_name: z.string().trim().min(2).max(120),
  primary_phone: optionalText(40),
  primary_email: z.string().trim().email().max(254).nullable().optional(),
  office_address: optionalText(400),
  footer_text: optionalText(1000),
  default_seo_title: optionalText(160),
  default_seo_description: optionalText(320),
  default_og_image: optionalText(1024),
  default_og_image_alt: optionalText(180),
  canonical_base_url: z.string().trim().url().nullable().optional(),
  is_published: z.boolean(),
});

export const homepageSectionSchema = z.object({
  section_key: sectionKeySchema,
  title: optionalText(160),
  subtitle: optionalText(320),
  body: optionalText(4000),
  cta_label: optionalText(80),
  cta_href: optionalText(500),
  media_url: optionalText(1024),
  media_alt: optionalText(180),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
}).merge(seoFieldsSchema);

export const homepageMediaItemSchema = z.object({
  section_key: sectionKeySchema,
  image_url: z.string().trim().min(3).max(1024),
  alt_text: z.string().trim().min(3).max(180),
  caption: optionalText(240),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
});

export const practiceAreaSchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  summary: optionalText(500),
  content: optionalText(8000),
  featured_image: optionalText(1024),
  featured_image_alt: optionalText(180),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
}).merge(seoFieldsSchema);

export const servicePageSchema = z.object({
  practice_area_id: z.string().uuid().nullable().optional(),
  title: z.string().trim().min(2).max(160),
  slug: slugSchema,
  excerpt: optionalText(500),
  content: optionalText(8000),
  hero_image: optionalText(1024),
  hero_image_alt: optionalText(180),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
}).merge(seoFieldsSchema);

export const blogCategorySchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  description: optionalText(500),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
}).merge(seoFieldsSchema);

export const blogPostSchema = z.object({
  category_id: z.string().uuid().nullable().optional(),
  title: z.string().trim().min(2).max(200),
  slug: slugSchema,
  excerpt: optionalText(500),
  content: z.string().trim().min(10).max(12000),
  cover_image: optionalText(1024),
  cover_image_alt: optionalText(180),
  published_at: z.string().datetime({ offset: true }).nullable().optional(),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
}).merge(seoFieldsSchema);

export const faqSchema = z.object({
  question: z.string().trim().min(5).max(400),
  answer: z.string().trim().min(5).max(8000),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
}).merge(seoFieldsSchema);

export const testimonialSchema = z.object({
  client_name: optionalText(160),
  designation: optionalText(160),
  location: optionalText(160),
  quote: z.string().trim().min(5).max(2000),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
});

export const associateSchema = z.object({
  full_name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  designation: z.string().trim().min(2).max(160),
  short_description: z.string().trim().min(10).max(600),
  detailed_bio: z.string().trim().min(10).max(10000),
  qualifications: optionalText(4000),
  experience_summary: optionalText(4000),
  practice_focus: z.array(z.string().trim().min(1).max(80)).max(12),
  profile_photo: z.string().trim().min(3).max(1024),
  photo_alt_text: z.string().trim().min(3).max(180),
  display_email: z.string().trim().email().max(254).nullable().optional(),
  display_phone: optionalText(40),
  show_contact_details: z.boolean(),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
}).merge(seoFieldsSchema);

export const teamProfileSchema = z.object({
  full_name: z.string().trim().min(2).max(160),
  slug: slugSchema,
  designation: optionalText(160),
  bio: optionalText(8000),
  photo_url: optionalText(1024),
  photo_alt: optionalText(180),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
}).merge(seoFieldsSchema);

export const mediaAssetSchema = z.object({
  title: z.string().trim().min(2).max(200),
  file_path: z.string().trim().min(3).max(1024),
  public_url: optionalText(1024),
  mime_type: z.string().trim().min(3).max(200),
  file_size_bytes: z.number().int().min(0).max(1024 * 1024 * 1024),
  width: z.number().int().positive().nullable().optional(),
  height: z.number().int().positive().nullable().optional(),
  alt_text: optionalText(180),
  sort_order: sortOrderSchema,
  is_published: z.boolean(),
});
