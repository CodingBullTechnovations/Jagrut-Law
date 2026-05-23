begin;

create extension if not exists pgcrypto;

do $$
begin
  if not exists (
    select 1
    from pg_type t
    join pg_namespace n on n.oid = t.typnamespace
    where t.typname = 'enquiry_status'
      and n.nspname = 'public'
  ) then
    create type public.enquiry_status as enum ('new', 'in_review', 'closed');
  end if;
end $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  site_name text not null,
  primary_phone text,
  primary_email text,
  office_address text,
  footer_text text,
  default_seo_title text,
  default_seo_description text,
  default_og_image text,
  default_og_image_alt text,
  canonical_base_url text,
  social_links jsonb not null default '{}'::jsonb,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.homepage_sections (
  id uuid primary key default gen_random_uuid(),
  section_key text not null unique,
  title text,
  subtitle text,
  body text,
  cta_label text,
  cta_href text,
  media_url text,
  media_alt text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  seo_title text,
  seo_description text,
  og_title text,
  og_description text,
  og_image text,
  og_image_alt text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.practice_areas (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  summary text,
  content text,
  featured_image text,
  featured_image_alt text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  seo_title text,
  seo_description text,
  og_title text,
  og_description text,
  og_image text,
  og_image_alt text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint practice_areas_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table if not exists public.service_pages (
  id uuid primary key default gen_random_uuid(),
  practice_area_id uuid references public.practice_areas(id) on delete set null,
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  hero_image text,
  hero_image_alt text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  seo_title text,
  seo_description text,
  og_title text,
  og_description text,
  og_image text,
  og_image_alt text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint service_pages_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table if not exists public.blog_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  seo_title text,
  seo_description text,
  og_title text,
  og_description text,
  og_image text,
  og_image_alt text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint blog_categories_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.blog_categories(id) on delete set null,
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null default '',
  cover_image text,
  cover_image_alt text,
  published_at timestamptz,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  seo_title text,
  seo_description text,
  og_title text,
  og_description text,
  og_image text,
  og_image_alt text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint blog_posts_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  seo_title text,
  seo_description text,
  og_title text,
  og_description text,
  og_image text,
  og_image_alt text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text,
  designation text,
  location text,
  quote text not null,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.team_profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  slug text not null unique,
  designation text,
  bio text,
  photo_url text,
  photo_alt text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  seo_title text,
  seo_description text,
  og_title text,
  og_description text,
  og_image text,
  og_image_alt text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint team_profiles_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  file_path text not null unique,
  public_url text,
  mime_type text not null,
  file_size_bytes bigint not null check (file_size_bytes >= 0),
  width integer check (width is null or width > 0),
  height integer check (height is null or height > 0),
  alt_text text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  location text not null,
  legal_category text not null,
  message text not null,
  consent boolean not null check (consent = true),
  status public.enquiry_status not null default 'new',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_homepage_sections_published_sort
  on public.homepage_sections (is_published, sort_order);
create index if not exists idx_practice_areas_published_sort
  on public.practice_areas (is_published, sort_order);
create index if not exists idx_service_pages_published_sort
  on public.service_pages (is_published, sort_order);
create index if not exists idx_blog_categories_published_sort
  on public.blog_categories (is_published, sort_order);
create index if not exists idx_blog_posts_published_date
  on public.blog_posts (is_published, published_at desc, sort_order);
create index if not exists idx_faqs_published_sort
  on public.faqs (is_published, sort_order);
create index if not exists idx_testimonials_published_sort
  on public.testimonials (is_published, sort_order);
create index if not exists idx_team_profiles_published_sort
  on public.team_profiles (is_published, sort_order);
create index if not exists idx_media_assets_published_sort
  on public.media_assets (is_published, sort_order);
create index if not exists idx_contact_enquiries_status_created
  on public.contact_enquiries (status, created_at desc);
create index if not exists idx_admin_audit_logs_created
  on public.admin_audit_logs (created_at desc);

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
before update on public.site_settings
for each row execute function public.set_updated_at();

drop trigger if exists trg_homepage_sections_updated_at on public.homepage_sections;
create trigger trg_homepage_sections_updated_at
before update on public.homepage_sections
for each row execute function public.set_updated_at();

drop trigger if exists trg_practice_areas_updated_at on public.practice_areas;
create trigger trg_practice_areas_updated_at
before update on public.practice_areas
for each row execute function public.set_updated_at();

drop trigger if exists trg_service_pages_updated_at on public.service_pages;
create trigger trg_service_pages_updated_at
before update on public.service_pages
for each row execute function public.set_updated_at();

drop trigger if exists trg_blog_categories_updated_at on public.blog_categories;
create trigger trg_blog_categories_updated_at
before update on public.blog_categories
for each row execute function public.set_updated_at();

drop trigger if exists trg_blog_posts_updated_at on public.blog_posts;
create trigger trg_blog_posts_updated_at
before update on public.blog_posts
for each row execute function public.set_updated_at();

drop trigger if exists trg_faqs_updated_at on public.faqs;
create trigger trg_faqs_updated_at
before update on public.faqs
for each row execute function public.set_updated_at();

drop trigger if exists trg_testimonials_updated_at on public.testimonials;
create trigger trg_testimonials_updated_at
before update on public.testimonials
for each row execute function public.set_updated_at();

drop trigger if exists trg_team_profiles_updated_at on public.team_profiles;
create trigger trg_team_profiles_updated_at
before update on public.team_profiles
for each row execute function public.set_updated_at();

drop trigger if exists trg_media_assets_updated_at on public.media_assets;
create trigger trg_media_assets_updated_at
before update on public.media_assets
for each row execute function public.set_updated_at();

drop trigger if exists trg_contact_enquiries_updated_at on public.contact_enquiries;
create trigger trg_contact_enquiries_updated_at
before update on public.contact_enquiries
for each row execute function public.set_updated_at();

alter table public.site_settings enable row level security;
alter table public.homepage_sections enable row level security;
alter table public.practice_areas enable row level security;
alter table public.service_pages enable row level security;
alter table public.blog_categories enable row level security;
alter table public.blog_posts enable row level security;
alter table public.faqs enable row level security;
alter table public.testimonials enable row level security;
alter table public.team_profiles enable row level security;
alter table public.media_assets enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.admin_audit_logs enable row level security;

create policy "site_settings_read_published"
on public.site_settings
for select
to anon, authenticated
using (is_published = true);

create policy "site_settings_admin_manage"
on public.site_settings
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "homepage_sections_read_published"
on public.homepage_sections
for select
to anon, authenticated
using (is_published = true);

create policy "homepage_sections_admin_manage"
on public.homepage_sections
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "practice_areas_read_published"
on public.practice_areas
for select
to anon, authenticated
using (is_published = true);

create policy "practice_areas_admin_manage"
on public.practice_areas
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "service_pages_read_published"
on public.service_pages
for select
to anon, authenticated
using (is_published = true);

create policy "service_pages_admin_manage"
on public.service_pages
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "blog_categories_read_published"
on public.blog_categories
for select
to anon, authenticated
using (is_published = true);

create policy "blog_categories_admin_manage"
on public.blog_categories
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "blog_posts_read_published"
on public.blog_posts
for select
to anon, authenticated
using (is_published = true);

create policy "blog_posts_admin_manage"
on public.blog_posts
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "faqs_read_published"
on public.faqs
for select
to anon, authenticated
using (is_published = true);

create policy "faqs_admin_manage"
on public.faqs
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "testimonials_read_published"
on public.testimonials
for select
to anon, authenticated
using (is_published = true);

create policy "testimonials_admin_manage"
on public.testimonials
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "team_profiles_read_published"
on public.team_profiles
for select
to anon, authenticated
using (is_published = true);

create policy "team_profiles_admin_manage"
on public.team_profiles
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "media_assets_read_published"
on public.media_assets
for select
to anon, authenticated
using (is_published = true);

create policy "media_assets_admin_manage"
on public.media_assets
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "contact_enquiries_admin_read"
on public.contact_enquiries
for select
to authenticated
using (public.is_admin());

create policy "contact_enquiries_admin_update"
on public.contact_enquiries
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "contact_enquiries_admin_delete"
on public.contact_enquiries
for delete
to authenticated
using (public.is_admin());

create policy "contact_enquiries_server_insert_only"
on public.contact_enquiries
for insert
to service_role
with check (true);

create policy "admin_audit_logs_admin_read"
on public.admin_audit_logs
for select
to authenticated
using (public.is_admin());

create policy "admin_audit_logs_server_insert_only"
on public.admin_audit_logs
for insert
to service_role
with check (true);

commit;
