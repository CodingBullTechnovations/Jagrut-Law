# Supabase Migrations

## Scope

This folder contains the production baseline schema and RLS policies for:

- `site_settings`
- `homepage_sections`
- `associates`
- `practice_areas`
- `service_pages`
- `blog_categories`
- `blog_posts`
- `faqs`
- `testimonials`
- `team_profiles`
- `media_assets`
- `contact_enquiries`
- `admin_audit_logs`

## Migration

- `migrations/20260520190000_jlf_initial_schema.sql`
  - creates all required tables
  - adds timestamps, publish/sort controls, slugs, SEO/OG/image alt fields where applicable
  - enables RLS for all tables
  - adds public-read-published and admin-manage policies
  - restricts `contact_enquiries` and `admin_audit_logs` writes to `service_role`
- `migrations/20260522120000_add_associates.sql`
  - creates the `associates` table
  - adds slug, publish state, display order, SEO, image, contact visibility, and profile fields
  - enables RLS with public-read-published and admin-manage policies

## Local Seed Data

- `seed.local.sql`
  - optional local-only test data for admin and public rendering checks
  - includes published and draft records for practice areas, associates, blog posts, FAQs, testimonials, media assets, and site settings
  - should be applied only to local/development databases, not production

## Notes

- Public clients should always use anon/authenticated keys with RLS.
- `SUPABASE_SERVICE_ROLE_KEY` must be used only in server-only code.
- Contact enquiry persistence is optional at app layer via `STORE_CONTACT_ENQUIRIES=true`.
