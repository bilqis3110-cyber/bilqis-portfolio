# Bilqis Keysa Abiyana — Portfolio

A fullstack personal portfolio built as a cinematic editorial magazine:
deep burgundy, warm cream, high-contrast serif, and motion that feels like
turning pages in a fashion issue.

**Live:** https://bilqis-portfolio-six.vercel.app

## What is inside

- Public editorial site: home (hero, What I Do, Selected Work, stats,
  My Process, contact), Tentang, Karya (filter + detail), Galeri
  (lightbox), Kontak.
- GSAP + Lenis motion with `prefers-reduced-motion` support: giant
  masthead reveal, portrait mask/parallax, rotating availability badge,
  page curtain, custom cursor, magnetic buttons.
- Supabase admin ("Ruang Editor"):
  - email/password login, middleware-protected routes;
  - dashboard counts and recent messages;
  - profile editor (hero, manifesto, about, principles, contact, portrait,
    skills, timeline);
  - works CRUD with cover/gallery uploads;
  - gallery CRUD with image uploads;
  - contact inbox (read/unread, delete);
  - password change.
- Supabase Postgres + Storage + Auth with RLS.
- SEO: metadata, canonical URLs, JSON-LD Person, sitemap, robots, dynamic
  OG image, favicon.

## Stack

Next.js 15.5 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Supabase (`@supabase/ssr`) · GSAP 3 + ScrollTrigger · Lenis · zod · Vitest.

## Local setup

```bash
npm install
cp .env.example .env.local
# fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
# fill ADMIN_USER_ID with the Supabase Auth user's UID
npm run dev
```

### Database

1. Create a Supabase project.
2. Run `supabase/migrations/0001_init.sql` in the SQL editor.
3. Run `supabase/migrations/0002_lock_admin.sql` (replace the admin UID if needed).
4. Run `supabase/seed.sql` in the SQL editor.
5. Create the admin user in **Authentication → Users → Add user**
   (auto-confirm on), then disable public signups under
   **Authentication → Sign In / Providers → User Signups**.
6. Copy the project URL, publishable/anon key, and admin UID into `.env.local`.

The storage bucket `portfolio` is created by the migration.

### Useful scripts

```bash
npm run dev          # local development
npm run build        # production build
npm test             # unit tests (Vitest)
node --env-file=.env.local scripts/verify-db.mjs
node --env-file=.env.local scripts/security-check.mjs
node scripts/convert-plates.mjs   # rebuild webp plates from SVG sources
```

## Routes

Public: `/`, `/tentang`, `/karya`, `/karya/[slug]`, `/galeri`, `/kontak`.

Admin: `/admin/login`, `/admin`, `/admin/karya`, `/admin/galeri`,
`/admin/profil`, `/admin/pesan`, `/admin/akun`.

## Design

The visual system and its rationale live in [`DESIGN.md`](./DESIGN.md).
The original product spec and implementation plan are in
[`docs/superpowers`](./docs/superpowers).

## Deployment

See [`docs/DEPLOY.md`](./docs/DEPLOY.md). In short: push to GitHub, import
to Vercel, set the three `NEXT_PUBLIC_*` env vars, deploy.

## Content honesty

All narrative copy is written from the facts Bilqis supplied and is fully
editable from the admin. The six gallery plates are original vector
illustrations, not photographs; replace them from `/admin/galeri` when
real documentation is available. No fake awards, social handles, or event
claims are included. The stats band uses real archive counts (works,
plates, chronicle entries, one leadership role), not invented client or
award numbers.

## License

Private project for Bilqis Keysa Abiyana. Illustrations and copy belong to
her.
