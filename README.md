# Clarivo Accounting

Next.js App Router website with Tailwind CSS. The homepage follows the supplied accounting-firm reference and uses a shared design token system, reusable sections, and centralized site content.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add the EmailJS service ID, template ID, and public key. Add the Supabase URL and anon key as well if you want callback requests saved in the `leads` table.
3. If using Supabase lead storage, run `supabase/schema.sql` in the Supabase SQL editor.
4. Start the site with `npm run dev`.

## Central settings

- Brand, domain, and navigation: `src/config/site.js`
- Local mock content: `src/data/mock/`
- Content API adapter: `src/lib/api/content.js`
- Colors, fonts, layout width, spacing, and radius tokens: `tailwind.config.js`
- Global styles and responsive UI primitives: `app/globals.css`

The callback form emails requests through EmailJS. Configure the EmailJS environment variables before accepting production requests. If Supabase is configured too, requests are also saved in the `leads` table; configure its table policy as described in `supabase/schema.sql`.

## Replacing mock content with an API

The site reads local sample content from `src/data/mock/` by default. To connect a CMS or content API, set `CONTENT_API_URL` in `.env.local`. The adapter in `src/lib/api/content.js` expects these GET endpoints:

- `/content/home` returns the homepage object with the same keys as `mockHomeContent`.
- `/content/services` returns the service page array matching `src/data/mock/servicePages.js`.
- `/content/legal/privacy` and `/content/legal/terms` return a legal page object with `eyebrow`, `title`, `intro`, `metaTitle`, `metaDescription`, `openGraphDescription`, and `sections`.

Responses are cached for five minutes. If the API is unset or unavailable, the site falls back to the local mock content. The lead submission API at `/api/leads` is separate and continues to use Supabase.
