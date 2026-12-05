# Bilqis Keysa Abiyana — Portfolio Site Design

> **Redesign note (2026-12-05):** The client replaced the initial vintage
> magazine direction with a dark burgundy/cream creative-portfolio
> reference. The shipped site and `DESIGN.md` follow that redesign; the
> sections below are retained as the historical record of the first build.

**Date:** 2026-12-05
**Status:** Approved in conversation ("gas")
**Working name:** The Bilqis Review

## 1. Intent

A fullstack personal portfolio for **Bilqis Keysa Abiyana**, a student at
SMAN 1 Gunungsindur (2024–2027), chair of the Pramuka extracurricular
(2025/2026), public speaker, MC, monologue/poetry performer, and report
writer. The site must make her feel legible as a whole person — confident,
responsible, fast-learning, fluent in English — not just as a list of
activities.

The site is also a working product she owns: she logs into an admin panel
and updates her own profile, works, gallery, and reads contact messages
without touching code.

**Why now:** she needs a credible, distinctive personal site she can share
for school, competitions, scholarships, and future opportunities.

## 2. Goals / Non-goals / Anti-goals

**Goals**
- A memorable editorial experience: vintage magazine, brown/cream, heavy
  but tasteful motion.
- Clear story: who she is, what she has done, proof of work, how to reach
  her.
- Real admin: create/edit/delete works, upload gallery images and portrait,
  edit site copy/skills/timeline, read messages.
- Production deployment on GitHub + Vercel + Supabase.
- Works beautifully on a phone; motion degrades gracefully.

**Non-goals**
- Multi-user authors, comments, payments, newsletter, i18n switcher.
- A blog engine with rich-text WYSIWYG. Work descriptions are plain
  multi-paragraph text.
- Fake social proof, fake photos, invented achievements.

**Anti-goals**
- Generic dark SaaS portfolio, glassmorphism, purple gradients.
- Motion that hides content or blocks reading.
- An admin panel that is a demo: every field must persist.

## 3. Audience & content

Primary audience: teachers, competition/scholarship reviewers, peers, and
organizations looking for a student MC/speaker/organizer. They scan for
credibility and personality in under a minute.

Content is Indonesian as the primary voice, with English editorial
accents (labels, pull quotes) reflecting her fluency. All copy is
editable in admin.

### Content inventory (seed)

- **Identity:** Bilqis Keysa Abiyana; pelajar, pemimpin, pencerita.
- **School:** SMAN 1 Gunungsindur, 2024–2027.
- **Leadership:** Ketua Ekstrakurikuler Pramuka 2025/2026; ketua kelas;
  panitia LDKS; berbagai latihan kepemimpinan.
- **Stage:** MC seminar sekolah; monolog; pembacaan puisi.
- **Craft:** public speaking, penyusunan laporan pertanggungjawaban,
  bahasa Inggris fasih, cepat mempelajari hal baru, eksplorasi banyak hal.
- **Personality:** tanggung jawab tinggi, percaya diri, pembelajar cepat.

All narrative copy (hero, manifesto, about, values, availability note) is
stored in `site_content` and editable in admin. Structural labels and the
masthead wordmark are design, not content. Social channels (email,
Instagram, WhatsApp) render only when filled; the contact form is always
available, so no placeholder handles are ever published.

### Seed works (editable)

1. **Master of Ceremony — Seminar Sekolah** (MC, 2025)
2. **Monolog di Panggung Sekolah** (Pertunjukan, 2025)
3. **Pembacaan Puisi di Panggung Sekolah** (Sastra, 2025)
4. **Laporan Pertanggungjawaban Pramuka 2025/2026** (Organisasi, 2026)
5. **LDKS 2025 — Divisi Acara** (Kepanitiaan, 2025)

No specific literary titles are invented; the monolog and poetry entries
describe the documented performances. All narrative copy is written from
the facts Bilqis supplied and remains editable in admin.

### Gallery seed

Six illustrated "archive plates" (AI-generated vintage collage art, not
photographs) themed around stage, camp, leadership, writing, language,
and exploration. They carry honest thematic captions (e.g. "Panggung &
Suara") and are replaceable from admin. No fabricated event photography.

## 4. Approaches considered

| Approach | Trade-off | Decision |
| --- | --- | --- |
| **Next.js App Router + Supabase + Vercel** | More code, but real auth, DB, storage, SSR/SEO, full motion freedom | **Chosen** |
| Astro + Supabase | Excellent public performance; admin/auth/actions more assembly | Rejected: admin and motion are first-class requirements |
| Framer / Notion embed | Fast, but not fullstack, weak custom motion, limited ownership | Rejected |

## 5. Visual direction

**Concept:** a printed arts-and-culture magazine issue about one person.
Editorial, warm, tactile, slightly imperfect — not a startup landing page.

**Palette (OKLCH + hex fallbacks)**
- Paper `#F2E9DA` / deep paper `#E8DCC7`
- Ink `#231A13`
- Cocoa `#4B3627`
- Caramel `#A66B3D`
- Oxblood `#7B2D2A`
- Olive `#6D6A4B`
- Rule lines: ink at 18–30% opacity

**Type**
- Display: **Fraunces** (variable, high optical size, soft serif) — huge
  mastheads, italic accents, tight leading.
- Body: **Newsreader** — 17–20px, generous leading.
- Labels/meta: **DM Mono** — uppercase, tracked, 10–12px.

**Layout language**
- 12-column editorial grid; asymmetric spreads; oversized folio numbers.
- Hairline rules, corner registration marks, "VOL. 01 / 2026" masthead,
  running heads, drop caps, pull quotes, figure captions.
- Paper grain via SVG noise overlay; subtle vignette; no glossy shadows.
- Images framed like plates with captions and plate numbers.
- Buttons as stamped labels with arrow, not pills.
- Brown/cream throughout, oxblood for emphasis only.

**No-photo strategy:** the hero is typographic and works with zero
images. Portrait sits in an arched plate with a botanical/arch line-art
placeholder; admin uploads a real portrait to replace it. Work covers are
typographic compositions, not stock photos.

## 6. Motion direction

Motion tells the story of turning pages, not decoration.

- Lenis smooth scroll wired into GSAP ticker + ScrollTrigger.
- Hero: letter-by-letter/line reveal, clip-path plate reveal, rotating
  seal, floating meta labels, slow parallax.
- Marquee ribbon of skills (CSS + duplicate track, pauses on hover).
- Scroll reveals: line masks, image clip reveals, text stagger.
- Home gallery: pinned horizontal scroll on desktop; native horizontal
  scroll-snap on mobile.
- Journey timeline: path/line drawn with scrub, entries reveal.
- Work cards: image zoom + caption slide, custom cursor label "LIHAT".
- Page transition: cream/ink curtain wipe on navigation (0.5–0.7s).
- Magnetic buttons and link underline sweeps on desktop.
- Gallery lightbox with GSAP open/close and keyboard navigation.
- Admin: restrained fades only; no scroll hijacking.
- `prefers-reduced-motion`: all content visible immediately, no Lenis,
  no pins; simple opacity transitions only.

## 7. Information architecture

Public:
- `/` — masthead nav, hero, marquee, editor's note/manifesto, selected
  works, journey, gallery strip, contact CTA, footer.
- `/tentang` — full profile spread: portrait plate, biography, values,
  skills index, education, fast facts.
- `/karya` — archive index with category filter, numbered list/grid,
  featured work.
- `/karya/[slug]` — article-style case page: kicker, title, meta, cover,
  body paragraphs, plate gallery, next work.
- `/galeri` — masonry archive with plate numbers, lightbox, captions.
- `/kontak` — contact form + direct channels, availability note.
- `not-found` — editorial 404.

Admin (Supabase Auth):
- `/admin/login`
- `/admin` — overview: counts, recent messages, quick actions.
- `/admin/karya` — list, publish toggle, delete.
- `/admin/karya/new`, `/admin/karya/[id]` — form + cover upload.
- `/admin/galeri` — upload grid, edit caption, delete.
- `/admin/profil` — hero copy, manifesto, contact/socials, portrait,
  skills, timeline.
- `/admin/pesan` — inbox, mark read, delete.
- `/admin/akun` — change password for the signed-in admin, guidance to
  keep recovery in the Supabase dashboard.

Nav labels: **Tentang · Karya · Galeri · Kontak** + monogram home.
Footer: big wordmark, admin link, credits, year.

Work-detail image galleries are plate-numbered with alt text derived from
the work title; per-image captions live only in the standalone gallery,
where the `gallery` table supports them.

## 8. Data model & security

Supabase Postgres, single-row `site_content`, plus:

```sql
site_content(id=1, display_name, tagline, hero_kicker, hero_quote,
  manifesto_lead, manifesto_body, pull_quote, about_lead, about_body,
  principles jsonb, availability, portrait_url, email, instagram, whatsapp,
  location, school, period, skills jsonb, updated_at)

works(id uuid, title, slug unique, category, year, excerpt, description,
  cover_url, gallery_urls text[], featured bool, published bool,
  sort_order int, created_at)

gallery(id uuid, title, caption, image_url, year, sort_order int,
  created_at)

experiences(id uuid, year, title, role, description, sort_order int,
  created_at)

messages(id uuid, name, email, subject, message, read bool, created_at)
```

- RLS on every table.
- Public `select` on `site_content`, `works` (published only), `gallery`,
  `experiences`; public `insert` on `messages` only.
- Authenticated admin: full access on all tables.
- Storage bucket `portfolio` (public read), authenticated/service write;
  5 MB limit; jpg/png/webp/avif.
- `/admin/*` protected by Supabase session middleware; every server action
  re-verifies `getUser()`.
- Contact form: zod validation, honeypot, 2s minimum fill time, length
  caps; generic success message.
- Service-role key used only server-side for image uploads; never exposed.

## 9. Admin panel

Same paper/ink design language, but utilitarian. Sidebar with monogram,
sections, "Lihat situs", sign out. Dashboard cards show counts and latest
messages. Forms use plain inputs with mono labels, clear errors, save
state, and optimistic redirect + toast. Image uploader shows preview,
progress state, replace/remove. Delete actions require confirm. Empty
states teach what to do. Mobile: stacked cards, no tables.

Admin account is created in Supabase Auth with auto-confirm; credentials
handed to Bilqis with instruction to change the password.

## 10. Technical architecture

- **Next.js 15.5** App Router, TypeScript, React 19.
- **Tailwind CSS v4** with CSS-first theme tokens.
- **Supabase**: Postgres, Auth, Storage via `@supabase/ssr` and
  `@supabase/supabase-js`.
- **GSAP 3.15 + ScrollTrigger + SplitText**, **Lenis**.
- **zod** for validation.
- Server Components for reads; server actions for mutations; public reads
  use a cookie-free anon client with ISR (`revalidate = 60`) and
  `revalidatePath` after writes.
- Fonts through `next/font/google`.
- Images through `next/image`, remote patterns for Supabase host.
- `sitemap.ts`, `robots.ts`, JSON-LD Person, dynamic OG image.
- No component library; bespoke components.

**File structure (planned)**

```
app/
  (site)/layout.tsx, page.tsx, tentang, karya, karya/[slug], galeri,
  kontak, not-found
  admin/... (login + protected)
  api/ (only if needed)
components/
  site/ (nav, footer, hero, marquee, work-card, gallery, timeline, cursor,
        page-transition, smooth-scroll, reveal, lightbox, contact-form)
  admin/ (sidebar, forms, uploader, tables, toast)
  ui/ (button, field, label, seal, rule)
lib/
  supabase/{public,server,client,admin}.ts
  data.ts, actions/, validation.ts, utils.ts, seo.ts
supabase/
  migrations/0001_init.sql, seed.sql
public/
  images/ (generated plates, textures, favicon)
docs/
```

## 11. Deployment

1. Create Supabase project (Singapore), run migration + seed, create
   storage bucket and admin user.
2. Create GitHub repo `bilqis-portfolio` under `bilqis3110-cyber`, push.
3. Import repo into Vercel, set env vars, deploy production.
4. Verify public pages, login, CRUD, upload, contact form on the live URL.
5. Hand over credentials + short usage guide.

Browser automation is used where CLIs are unauthenticated (Supabase,
GitHub, Vercel dashboards are logged in in Chrome).

## 12. Quality bars

- Lighthouse mobile performance ≥ 85, accessibility ≥ 95 (best effort on
  motion-heavy hero; content never hidden from AT).
- No layout shift from fonts/images; all images sized.
- Keyboard usable: nav, filters, lightbox, forms, admin.
- 360px–1920px responsive.
- Reduced motion respected.
- Copy contains no lorem ipsum and no invented achievements.
- All admin mutations persist and revalidate public pages.

## 13. Acceptance criteria

- Public site is live on Vercel with the custom content and vintage
  magazine look.
- Tabs Tentang, Karya, Galeri, Kontak all work; work detail pages render.
- Admin can log in, edit profile copy/portrait, create/edit/delete a work
  with cover image, upload/delete gallery images, and read messages.
- Contact form saves a message visible in admin.
- GitHub repo contains source; Vercel auto-deploys from it.
- Supabase RLS prevents anonymous writes outside message insert.
- Mobile and desktop pass visual review; motion is smooth; reduced motion
  works.

## 14. Left to the builder

Exact section rhythm, illustrative plate art, microcopy refinements,
animation timings, and admin table ergonomics. The builder may adjust
layout details but not the palette, typographic hierarchy, content
inventory, or the fullstack/admin requirement.
