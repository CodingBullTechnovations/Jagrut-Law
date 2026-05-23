# Jagrut Law Firm

Production foundation for the Jagrut Law Firm website using the locked stack:

- Next.js App Router
- Supabase PostgreSQL
- Supabase Auth (admin access)
- Supabase Storage (media foundation)
- Server Actions / API Routes
- Vercel-compatible deployment

## Structure

```txt
src/
  app/
    (public)/
    (admin)/admin/
    api/
    sitemap.ts
    robots.ts
    layout.tsx
  components/
    public/
    admin/
    layout/
    seo/
    ui/
  features/
    homepage/
    practice-areas/
    services/
    blog/
    faqs/
    contact/
    admin/
  lib/
    supabase/
    validations/
    seo/
    email/
    security/
    utils/
  types/
  styles/
```

## Included Foundation

- Public and admin route groups with placeholder pages
- Admin route protection middleware scaffold
- Supabase browser/server/admin clients with env validation
- Contact API route scaffold with:
  - strict server-side validation
  - honeypot handling
  - rate limiting
  - email handoff stub
- Revalidation API route with secret check
- SEO foundation:
  - metadata builder
  - canonical/Open Graph/Twitter basics
  - sitemap and robots generation
  - JSON-LD component and schema helpers

## Environment Variables

Copy `.env.example` to `.env.local` and fill all required values.
