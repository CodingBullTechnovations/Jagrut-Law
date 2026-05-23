begin;

create table if not exists public.associates (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  slug text not null unique,
  designation text not null,
  short_description text not null,
  detailed_bio text not null,
  qualifications text,
  experience_summary text,
  practice_focus text[] not null default '{}'::text[],
  profile_photo text not null,
  photo_alt_text text not null,
  display_email text,
  display_phone text,
  show_contact_details boolean not null default false,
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
  constraint associates_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create index if not exists idx_associates_slug
  on public.associates (slug);
create index if not exists idx_associates_published_sort
  on public.associates (is_published, sort_order);
create index if not exists idx_associates_sort_order
  on public.associates (sort_order);

drop trigger if exists trg_associates_updated_at on public.associates;
create trigger trg_associates_updated_at
before update on public.associates
for each row execute function public.set_updated_at();

alter table public.associates enable row level security;

drop policy if exists "associates_read_published" on public.associates;
create policy "associates_read_published"
on public.associates
for select
to anon, authenticated
using (is_published = true);

drop policy if exists "associates_admin_manage" on public.associates;
create policy "associates_admin_manage"
on public.associates
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

commit;
