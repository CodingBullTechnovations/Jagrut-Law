# Final QA Checklist

Last validated: 2026-05-20

## Build & Quality Gates

- [x] `npm run typecheck`
- [x] `npm run lint`
- [x] `npm run build`

## Security & Access

- [x] Admin route protection enabled in `src/proxy.ts` for `/admin/:path*` except `/admin/login`.
- [x] Admin role enforcement enabled:
  - Middleware checks `user.app_metadata.role === "admin"`.
  - Server-side checks in `src/lib/security/auth.ts` (`requireAdminSession`, `requireAdminActionUser`).
- [x] Service-role key usage is server-only:
  - `src/lib/supabase/admin.ts` has `server-only`.
  - No client component imports admin client/server config.
- [x] Public/private route separation:
  - Public pages under `src/app/(public)`.
  - Admin pages under `src/app/(admin)/admin`.

## Contact Form Backend

- [x] Server-side validation via Zod (`src/lib/security/contact.ts`).
- [x] Honeypot field (`website`) handled server-side.
- [x] Rate limiting in API route (`src/lib/security/rate-limit.ts`).
- [x] Distributed rate limiting uses Upstash Redis in configured environments.
- [x] Local in-memory fallback is development-only when Upstash is not configured.
- [x] Consent required (`consent: z.literal(true)`).
- [x] Optional DB storage behavior:
  - `CONTACT_STORE_ENQUIRIES=true` -> store to `contact_enquiries`.
  - `false` or unset -> email-only mode.
- [x] No sensitive field collection or file upload support.
- [x] Safe error handling without sensitive data logging.

## Supabase & RLS Assumptions

- [x] Assumes migration `supabase/migrations/20260520190000_jlf_initial_schema.sql` is applied.
- [x] Assumes RLS policies from migration are active in the target Supabase project.
- [x] Assumes admin users are tagged with `app_metadata.role = "admin"`.

## SEO & Indexing

- [x] Dynamic metadata implemented on all public pages.
- [x] Canonical URLs generated from `NEXT_PUBLIC_SITE_URL`.
- [x] Open Graph and Twitter card metadata present.
- [x] Sitemap includes static public pages plus service/blog detail pages.
- [x] Sitemap excludes draft legal pages currently marked `noindex`:
  - `/disclaimer`
  - `/privacy-policy`
- [x] Robots file allows public crawl and disallows `/admin/` and `/api/`.
- [x] JSON-LD helpers present:
  - Organization / LegalService
  - BreadcrumbList
  - FAQPage
  - BlogPosting
- [x] JSON-LD script output is escaped for `<` to reduce script-break injection risk.
- [x] Draft legal pages marked `noindex`.

## Scope Compliance

- [x] No client portal.
- [x] No document upload module.
- [x] No payment system.
- [x] No CRM or case tracking.
- [x] No court-date system.
- [x] No WhatsApp/SMS automation.

## Content Safety Checks

- [x] No fake testimonials or fabricated success claims in public copy.
- [x] No guaranteed outcome/ranking/lead claims.
- [x] Draft/unapproved notices are visible on legal-resource draft content and legal pages.

## Remaining Risk Notes

- Distributed rate limiting requires `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in production.
- Hero now uses approved 48-frame JPG sequence (`public/hero/jpg`) with versioned frame URLs; monitor visual quality and Core Web Vitals after deployment.
- Hero still streams multiple cinematic frames; mobile bandwidth and decode cost should be monitored on low-end devices.
