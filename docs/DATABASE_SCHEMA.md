
---

# 7. `docs/DATABASE_SCHEMA.md`

```md
# Database Schema

## Tables Required

```txt
site_settings
homepage_sections
practice_areas
service_pages
blog_categories
blog_posts
faqs
testimonials
team_profiles
media_assets
contact_enquiries
admin_audit_logs

Common Fields

Most content tables should include:

id
title/name
slug where needed
content fields
sort_order
is_published
seo_title
seo_description
og_image
created_at
updated_at
Publishing

Public website should only display published records.

Admin

Admin can create, update, delete, publish, unpublish.

Contact Enquiries

Persistent enquiry storage should be optional and should only store allowed basic enquiry fields.