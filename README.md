# Clarivo Accounting

Next.js App Router website with Tailwind CSS. The homepage follows the supplied accounting-firm reference and uses a shared design token system, reusable sections, and centralized site content.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and configure the Supabase URL and anon key, plus `RESEND_API_KEY`, `CONTACT_EMAIL`, and a Resend-verified `CONTACT_FROM_EMAIL` for contact-form email delivery.
3. Run the SQL in `supabase/schema.sql` in the Supabase SQL editor.
4. Start the site with `npm run dev`.

## Central settings

- Brand, domain, and navigation: `src/config/site.js`
- Local mock content: `src/data/mock/`
- Content API adapter: `src/lib/api/content.js`
- Colors, fonts, layout width, spacing, and radius tokens: `tailwind.config.js`
- Global styles and responsive UI primitives: `app/globals.css`

The callback form stores requests in the Supabase `leads` table. Configure the environment variables and table policy before accepting production requests.

## Replacing mock content with an API

The site reads local sample content from `src/data/mock/` by default. To connect a CMS or content API, set `CONTENT_API_URL` in `.env.local`. The adapter in `src/lib/api/content.js` expects these GET endpoints:

- `/content/home` returns the homepage object with the same keys as `mockHomeContent`.
- `/content/services` returns the service page array matching `src/data/mock/servicePages.js`.
- `/content/legal/privacy` and `/content/legal/terms` return a legal page object with `eyebrow`, `title`, `intro`, `metaTitle`, `metaDescription`, `openGraphDescription`, and `sections`.

Responses are cached for five minutes. If the API is unset or unavailable, the site falls back to the local mock content. The lead submission API at `/api/leads` is separate and continues to use Supabase.
