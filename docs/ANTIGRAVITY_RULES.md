
---

# 3. `docs/ANTIGRAVITY_RULES.md`

```md
# Antigravity Rules

## Responsibility
Antigravity is responsible only for public-facing UI/UX and visual layout.

## Allowed Work
- Homepage design
- Public page layouts
- Hero section
- Scroll-based PNG frame animation
- Responsive sections
- Visual cards
- Motion effects
- Public components
- Placeholder static data for UI preview only

## Not Allowed
- Do not create Supabase schema
- Do not create RLS policies
- Do not implement admin auth
- Do not implement admin CRUD logic
- Do not implement contact form backend
- Do not implement deployment logic
- Do not change project stack
- Do not add client portal
- Do not add document upload
- Do not add payment system
- Do not add case tracking

## Design Direction
- Premium legal institution
- Woman-led firm, but no humans/persons in visuals
- Indian law/court symbolism
- Courtroom entry feel
- Calm, serious, professional, trustworthy
- No cyberpunk
- No neon
- No fake courtroom people
- No stock corporate humans
- No aggressive marketing tone

## Hero Frame Usage
Use frames from:

```txt
JLF_hero/ezgif-frame-001.png
JLF_hero/ezgif-frame-002.png
...
JLF_hero/ezgif-frame-016.png


The hero should feel scrollable and cinematic.
The frame sequence should change smoothly based on scroll/progress.
Must work on mobile without heavy performance cost.