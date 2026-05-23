# Production Environment

## Required Environment Variables

Set all values in Vercel (Production + Preview as applicable).

### Public

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Server-Only (Never Expose in Browser)

- `SUPABASE_SERVICE_ROLE_KEY`
- `REVALIDATE_SECRET`

### Contact Flow

- `CONTACT_EMAIL_PROVIDER`
- `CONTACT_EMAIL_TO`
- `CONTACT_EMAIL_FROM`
- `RESEND_API_KEY`

### Optional Contact Flow

- `CONTACT_EMAIL_REPLY_TO` (if unset, sender reply defaults to enquiry email)
- `CONTACT_STORE_ENQUIRIES` (`true`/`false`)
- `STORE_CONTACT_ENQUIRIES` (legacy fallback only; keep `false` unless needed)
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

## Contact Email Provider Setup

Current implementation supports:

- `CONTACT_EMAIL_PROVIDER=resend`

Required for resend:

- `RESEND_API_KEY`
- Verified sender domain/address for `CONTACT_EMAIL_FROM`

Operational reminder:

- `CONTACT_EMAIL_TO` must be a monitored firm inbox.

## Supabase Setup Reminders

1. Apply migrations in target Supabase project.
2. Confirm RLS policies are active for all public/admin tables.
3. Ensure `contact_enquiries` insert path is service-role only.
4. Ensure admin users are assigned `app_metadata.role = "admin"`.
5. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only in Vercel env.

## Vercel Deployment Checklist

1. Connect repository and select correct branch strategy.
2. Configure all required env vars for Preview and Production.
3. Confirm `NEXT_PUBLIC_SITE_URL` matches final domain.
4. Deploy and verify:
   - Public routes render
   - Admin login + protected routes work
   - Contact form sends email
   - Optional DB storage behavior matches `CONTACT_STORE_ENQUIRIES`
   - Distributed rate limit works (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` set)
   - `sitemap.xml` and `robots.txt` resolve
5. Add custom domain and TLS.
6. Re-run smoke tests after DNS propagation.

## Hero Asset Notes

Current hero source uses the approved 48-frame JPG sequence:

- `public/hero/jpg/ezgif-frame-001.jpg` ... `public/hero/jpg/ezgif-frame-048.jpg`

Runtime behavior:

- First frame remains the primary LCP candidate and is eager/priority loaded.
- Remaining frames are progressively preloaded (idle/scroll-aware) instead of all-at-once.
- Frame URLs include a version query to avoid stale optimizer/browser caches after asset updates.

## Production Risks to Monitor

- Ensure Upstash credentials are present in production to avoid contact-form rate-limit `503`.
- Hero image sequence is significantly reduced in transfer size, but mobile decode/render cost still needs monitoring in Web Vitals.
