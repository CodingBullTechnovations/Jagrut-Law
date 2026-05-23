begin;

insert into public.site_settings (
  id,
  site_name,
  primary_phone,
  primary_email,
  office_address,
  footer_text,
  default_seo_title,
  default_seo_description,
  default_og_image,
  default_og_image_alt,
  canonical_base_url,
  social_links,
  is_published
) values (
  '00000000-0000-4000-8000-000000000001',
  'Jagrut Law Firm Local',
  '+91 90000 00000',
  'local-admin@jagrutlaw.test',
  'Local development office address',
  'Local development footer text for admin workflow testing.',
  'Jagrut Law Firm Local',
  'Local development site settings for testing public metadata and contact display.',
  '/hero/hero-poster.jpg',
  'Jagrut Law Firm local preview image',
  'http://localhost:3000',
  '{"linkedin":"https://www.linkedin.com/company/jagrut-law-local"}'::jsonb,
  true
) on conflict (id) do update set
  site_name = excluded.site_name,
  primary_phone = excluded.primary_phone,
  primary_email = excluded.primary_email,
  office_address = excluded.office_address,
  footer_text = excluded.footer_text,
  default_seo_title = excluded.default_seo_title,
  default_seo_description = excluded.default_seo_description,
  default_og_image = excluded.default_og_image,
  default_og_image_alt = excluded.default_og_image_alt,
  canonical_base_url = excluded.canonical_base_url,
  social_links = excluded.social_links,
  is_published = excluded.is_published;

insert into public.practice_areas (
  id,
  name,
  slug,
  summary,
  content,
  featured_image,
  featured_image_alt,
  sort_order,
  is_published,
  seo_title,
  seo_description
) values
  (
    '00000000-0000-4000-8000-000000000101',
    'Local Civil Advisory',
    'local-civil-advisory',
    'Local published practice area used to test public visibility and admin editing.',
    'This local seed record supports development testing only. It should not be treated as approved legal marketing copy.',
    '/hero/hero-poster.jpg',
    'Local civil advisory preview image',
    10,
    true,
    'Local Civil Advisory | Jagrut Law Firm',
    'Local published practice area for development testing.'
  ),
  (
    '00000000-0000-4000-8000-000000000102',
    'Local Draft Advisory',
    'local-draft-advisory',
    'Local draft practice area used to verify unpublished public filtering.',
    'This draft record should remain hidden from public published-content queries.',
    null,
    null,
    20,
    false,
    'Local Draft Advisory | Jagrut Law Firm',
    'Local draft practice area for development testing.'
  )
on conflict (slug) do update set
  name = excluded.name,
  summary = excluded.summary,
  content = excluded.content,
  featured_image = excluded.featured_image,
  featured_image_alt = excluded.featured_image_alt,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description;

insert into public.blog_categories (
  id,
  name,
  slug,
  description,
  sort_order,
  is_published,
  seo_title,
  seo_description
) values (
  '00000000-0000-4000-8000-000000000201',
  'Local Legal Updates',
  'local-legal-updates',
  'Local category for admin blog workflow testing.',
  10,
  true,
  'Local Legal Updates | Jagrut Law Firm',
  'Local blog category for development testing.'
) on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description;

insert into public.blog_posts (
  id,
  category_id,
  title,
  slug,
  excerpt,
  content,
  cover_image,
  cover_image_alt,
  published_at,
  sort_order,
  is_published,
  seo_title,
  seo_description
) values
  (
    '00000000-0000-4000-8000-000000000301',
    '00000000-0000-4000-8000-000000000201',
    'Local Published Legal Resource',
    'local-published-legal-resource',
    'A local published blog record used to verify public listing and detail routing.',
    'This local development article is for admin workflow and public rendering tests only. Replace with firm-approved content before production use.',
    '/hero/hero-poster.jpg',
    'Local legal resource cover image',
    timezone('utc', now()),
    10,
    true,
    'Local Published Legal Resource | Jagrut Law Firm',
    'Local published blog record for development testing.'
  ),
  (
    '00000000-0000-4000-8000-000000000302',
    '00000000-0000-4000-8000-000000000201',
    'Local Draft Legal Resource',
    'local-draft-legal-resource',
    'A local draft blog record used to verify unpublished public filtering.',
    'This draft article should remain hidden from public published-content queries.',
    null,
    null,
    null,
    20,
    false,
    'Local Draft Legal Resource | Jagrut Law Firm',
    'Local draft blog record for development testing.'
  )
on conflict (slug) do update set
  category_id = excluded.category_id,
  title = excluded.title,
  excerpt = excluded.excerpt,
  content = excluded.content,
  cover_image = excluded.cover_image,
  cover_image_alt = excluded.cover_image_alt,
  published_at = excluded.published_at,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description;

insert into public.faqs (
  id,
  question,
  answer,
  sort_order,
  is_published,
  seo_title,
  seo_description
) values
  (
    '00000000-0000-4000-8000-000000000401',
    'How is local development data used?',
    'Local development data is used only to verify admin CRUD, public rendering, and published/draft filtering behavior.',
    10,
    true,
    'Local FAQ | Jagrut Law Firm',
    'Local FAQ record for development testing.'
  ),
  (
    '00000000-0000-4000-8000-000000000402',
    'Should this draft FAQ appear publicly?',
    'No. This local draft FAQ should remain hidden from public published-content queries.',
    20,
    false,
    'Local Draft FAQ | Jagrut Law Firm',
    'Local draft FAQ record for development testing.'
  )
on conflict (id) do update set
  question = excluded.question,
  answer = excluded.answer,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description;

insert into public.testimonials (
  id,
  client_name,
  designation,
  location,
  quote,
  sort_order,
  is_published
) values
  (
    '00000000-0000-4000-8000-000000000501',
    'Local Test Client',
    'Development Review',
    'Local Environment',
    'This local testimonial exists only to verify admin publish and ordering behavior.',
    10,
    true
  ),
  (
    '00000000-0000-4000-8000-000000000502',
    'Local Draft Client',
    'Development Review',
    'Local Environment',
    'This local draft testimonial should remain hidden from public published-content queries.',
    20,
    false
  )
on conflict (id) do update set
  client_name = excluded.client_name,
  designation = excluded.designation,
  location = excluded.location,
  quote = excluded.quote,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.media_assets (
  id,
  title,
  file_path,
  public_url,
  mime_type,
  file_size_bytes,
  width,
  height,
  alt_text,
  sort_order,
  is_published
) values
  (
    '00000000-0000-4000-8000-000000000601',
    'Local Hero Poster',
    'local/hero-poster.jpg',
    '/hero/hero-poster.jpg',
    'image/jpeg',
    0,
    1600,
    900,
    'Local hero poster used for development media tests',
    10,
    true
  ),
  (
    '00000000-0000-4000-8000-000000000602',
    'Local Draft Media',
    'local/draft-media.jpg',
    '/hero/hero-poster.jpg',
    'image/jpeg',
    0,
    1600,
    900,
    'Local draft media used for unpublished filtering tests',
    20,
    false
  )
on conflict (file_path) do update set
  title = excluded.title,
  public_url = excluded.public_url,
  mime_type = excluded.mime_type,
  file_size_bytes = excluded.file_size_bytes,
  width = excluded.width,
  height = excluded.height,
  alt_text = excluded.alt_text,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.associates (
  id,
  full_name,
  slug,
  designation,
  short_description,
  detailed_bio,
  qualifications,
  experience_summary,
  practice_focus,
  profile_photo,
  photo_alt_text,
  display_email,
  display_phone,
  show_contact_details,
  sort_order,
  is_published,
  seo_title,
  seo_description,
  og_image,
  og_image_alt
) values
  (
    '00000000-0000-4000-8000-000000000701',
    'Local Published Associate',
    'local-published-associate',
    'Associate Advocate',
    'A local published associate record used to verify listing cards, profile detail pages, and SEO metadata.',
    'This local associate profile is for development testing only. It verifies that the shared associate detail template renders bio, qualifications, experience, practice focus, and optional contact fields consistently.',
    'LL.B. local development qualification record.\n\nBar enrollment details should be replaced with verified firm-approved information before production use.',
    'Supports local testing of associate profile rendering, ordering, publish status, and admin CRUD updates.',
    array['Civil Advisory', 'Family Matters', 'Documentation'],
    '/hero/hero-poster.jpg',
    'Local published associate profile image',
    'associate.local@jagrutlaw.test',
    '+91 90000 00001',
    true,
    10,
    true,
    'Local Published Associate | Jagrut Law Firm',
    'Local published associate profile for development testing.',
    '/hero/hero-poster.jpg',
    'Local published associate social preview image'
  ),
  (
    '00000000-0000-4000-8000-000000000702',
    'Local Draft Associate',
    'local-draft-associate',
    'Draft Associate',
    'A local draft associate record used to verify unpublished public filtering.',
    'This local draft associate should remain hidden from public listing and detail pages while remaining editable in admin.',
    'Draft qualification record for local testing.',
    'Draft experience record for local testing.',
    array['Draft Visibility Test'],
    '/hero/hero-poster.jpg',
    'Local draft associate profile image',
    null,
    null,
    false,
    20,
    false,
    'Local Draft Associate | Jagrut Law Firm',
    'Local draft associate profile for development testing.',
    '/hero/hero-poster.jpg',
    'Local draft associate social preview image'
  )
on conflict (slug) do update set
  full_name = excluded.full_name,
  designation = excluded.designation,
  short_description = excluded.short_description,
  detailed_bio = excluded.detailed_bio,
  qualifications = excluded.qualifications,
  experience_summary = excluded.experience_summary,
  practice_focus = excluded.practice_focus,
  profile_photo = excluded.profile_photo,
  photo_alt_text = excluded.photo_alt_text,
  display_email = excluded.display_email,
  display_phone = excluded.display_phone,
  show_contact_details = excluded.show_contact_details,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  og_image = excluded.og_image,
  og_image_alt = excluded.og_image_alt;

commit;
