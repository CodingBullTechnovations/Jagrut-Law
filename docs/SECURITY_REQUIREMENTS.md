# Security Requirements

## Authentication
Use Supabase Auth for admin users only.

## Authorization
Use Supabase Row Level Security.

## Environment Variables
Never expose secret keys to the browser.
Use service role key only server-side if absolutely required.

## Contact Form
- Server-side validation
- Rate limiting
- Honeypot
- Consent checkbox
- No sensitive document collection
- No file upload

## Admin
- Protected routes
- Session validation
- Audit logs
- Secure image upload validation

## Content
- Sanitize rich text
- Validate slugs
- Prevent stored XSS
- Validate image MIME/type/size