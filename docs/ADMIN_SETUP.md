# Admin Setup

## First Admin User Setup

Use Supabase Auth and set admin role in `app_metadata`.

### Option A: Supabase Dashboard

1. Create user in Supabase Auth (email/password).
2. Open the created user.
3. Set:

```json
{
  "role": "admin"
}
```

inside `app_metadata`.

4. Save user metadata.
5. Sign in at `/admin/login` and verify access to `/admin/dashboard`.

### Option B: SQL (from Supabase SQL editor)

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'admin@example.com';
```

## Security Rules

- Do not expose `SUPABASE_SERVICE_ROLE_KEY` to client-side code.
- Do not create public self-admin signup.
- Admin access must remain role-gated (`app_metadata.role = "admin"`).
- Use admin dashboard only for content fields in approved scope.

## Admin Scope Reminder

Allowed admin operations:

- Site settings and approved content CRUD
- SEO field updates
- Publish/draft state
- Sort order

Not allowed via admin panel:

- Layout structure changes
- Database schema/RLS edits
- Auth system logic changes
- Hosting/DNS changes
- Contact/email backend architecture changes

## Operational Checks After Setup

1. Confirm non-admin authenticated users cannot access `/admin/*`.
2. Confirm admin create/update/delete writes audit logs.
3. Confirm admin can sign out and session invalidation works.
