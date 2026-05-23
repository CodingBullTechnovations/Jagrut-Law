begin;

create table if not exists public.homepage_media_items (
  id uuid primary key default gen_random_uuid(),
  section_key text not null,
  image_url text not null,
  alt_text text not null,
  caption text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint homepage_media_items_section_key_format check (section_key ~ '^[a-z0-9]+(?:[_-][a-z0-9]+)*$')
);

create index if not exists idx_homepage_media_items_section_published_sort
  on public.homepage_media_items (section_key, is_published, sort_order);

create index if not exists idx_homepage_media_items_published_sort
  on public.homepage_media_items (is_published, sort_order);

drop trigger if exists trg_homepage_media_items_updated_at on public.homepage_media_items;
create trigger trg_homepage_media_items_updated_at
before update on public.homepage_media_items
for each row execute function public.set_updated_at();

alter table public.homepage_media_items enable row level security;

drop policy if exists "homepage_media_items_read_published" on public.homepage_media_items;
create policy "homepage_media_items_read_published"
on public.homepage_media_items
for select
to anon, authenticated
using (is_published = true);

drop policy if exists "homepage_media_items_admin_manage" on public.homepage_media_items;
create policy "homepage_media_items_admin_manage"
on public.homepage_media_items
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

commit;
