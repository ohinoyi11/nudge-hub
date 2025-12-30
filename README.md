# Nudge Innovation Hub Website (Next.js + Tailwind)

This repository contains the official website for **Nudge Innovation Hub**.

## Tech Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- shadcn/ui + lucide-react icons
- Content as MDX files in `/content` (no CMS required)
- Deploy: Vercel

## Brand
- Colors: **Blue, Black, White**
- Logos: stored in `/public/logo` (multiple sizes/variants)

## Site Map (Routes)
Core:
- `/` Home
- `/about`
- `/leadership`
- `/contact`
- `/privacy`
- `/terms`

Departments:
- `/departments`
- `/departments/[slug]` where slug ∈ { lab, studio, solutions, creativity, research }

Services:
- `/services`
- `/services/[slug]` where slug ∈ { innovation-rd, product-venture-development, media-branding, research-meal, training-knowledge-products }

Work:
- `/work`
- `/work/[slug]`

Knowledge:
- `/insights`
- `/insights/[slug]`
- `/publications`
- `/events`

Partners & Careers:
- `/partners`
- `/careers`
- `/careers/[slug]`

## Content System (Important)
All site content is stored in `/content/*` as **MDX** with frontmatter.
Dynamic pages (departments/services/work/insights/careers) are generated from these MDX files.

Folder structure:
- `content/departments/*.mdx`
- `content/services/*.mdx`
- `content/work/*.mdx`
- `content/insights/*.mdx`
- `content/careers/*.mdx`
- `content/publications/*.mdx`
- `content/events/*.mdx`

### Frontmatter Rules
Every MDX file must include:
- `title` (string)
- `description` (string)
- `featured` (boolean, optional)
- `tags` (string[], optional)

Other fields vary by collection. See `lib/content/schema.ts` (Zod schemas).

## Development Setup
1. Install deps:
   - `npm install`
2. Run dev:
   - `npm run dev`
3. Build:
   - `npm run build`

## Contact Form
Placeholders are used by default:
- Email: hello@nudgehub.example
- WhatsApp: +234 800 000 0000
Recommended implementation:
- Option A: Formspree/Basin (fastest)
- Option B: `/app/api/contact/route.ts` + Resend

## Navigation Data
Navigation and footer links must be controlled from a single source of truth:
- `lib/constants.ts` exports `NAV_ITEMS` and `FOOTER_COLUMNS`

## Implementation Notes
- Keep layouts minimal: white background, black text, blue accents.
- Use shared section components and templates to avoid one-off page designs.
- All list pages (Work/Insights/Careers/etc.) should render from content files—no hard-coded items.

## Deployment (Vercel)
- Push to GitHub
- Import into Vercel
- Add env vars only if needed for contact form or analytics