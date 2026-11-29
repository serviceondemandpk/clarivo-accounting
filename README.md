# Clarivo Accounting

Next.js App Router website with Tailwind CSS. The homepage follows the supplied accounting-firm reference and uses a shared design token system, reusable sections, and centralized site content.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add the Supabase URL and anon key.
3. Run the SQL in `supabase/schema.sql` in the Supabase SQL editor.
4. Start the site with `npm run dev`.

## Central settings

- Brand, domain, and navigation: `src/config/site.js`
- Home page copy and service information: `src/data/home.js`
- Colors, fonts, layout width, spacing, and radius tokens: `tailwind.config.js`
- Global styles and responsive UI primitives: `app/globals.css`

The callback form stores requests in the Supabase `leads` table. Configure the environment variables and table policy before accepting production requests.
