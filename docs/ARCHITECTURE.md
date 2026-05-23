# Architecture

## Framework
Use Next.js App Router.

## Main Structure

```txt
src/
  app/
    (public)/
      page.tsx
      about/
      practice-areas/
      services/
      blog/
      faqs/
      contact/
      disclaimer/
      privacy-policy/
    admin/
      login/
      dashboard/
      site-settings/
      homepage/
      practice-areas/
      service-pages/
      blog-posts/
      faqs/
      testimonials/
      team/
      media/
    api/
      contact/
      revalidate/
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


Public Website Rules
Public pages must be SEO-friendly.
Use server rendering where possible.
Use clean slugs.
Use dynamic metadata.
Avoid hardcoded content where admin-managed content is required later.
Temporary static content is allowed only during UI build phase.
Admin Rules

Admin dashboard manages content only.
Admin dashboard must not allow layout, schema, auth, hosting, or security changes.

Backend Rules

Use Server Actions or API routes for secure server-side operations.
Never expose service role keys to the browser.