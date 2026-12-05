# Bilqis Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a live, fullstack vintage-magazine portfolio for Bilqis Keysa Abiyana with a working Supabase-backed admin panel, deployed on GitHub + Vercel.

**Architecture:** Next.js 15 App Router renders public editorial pages from Supabase (cookie-free anon client, ISR) and a protected admin area (SSR auth client + server actions). GSAP/Lenis drive motion in client islands; the rest is server-rendered. Supabase Postgres/Storage/Auth carry data, images, and the single admin login.

**Tech Stack:** Next.js 15.5, React 19, TypeScript, Tailwind CSS v4, Supabase (`@supabase/ssr`, `supabase-js`), GSAP 3.15 + ScrollTrigger + SplitText, Lenis, zod, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-05-bilqis-portfolio-design.md`

## Global Constraints

- Palette exactly: paper `#F2E9DA`, paper-deep `#E8DCC7`, ink `#231A13`, cocoa `#4B3627`, caramel `#A66B3D`, oxblood `#7B2D2A`, olive `#6D6A4B`.
- Fonts: Fraunces (display), Newsreader (body), DM Mono (labels). No other typefaces.
- All public copy Indonesian, with English editorial accent labels. No lorem ipsum.
- No invented achievements, photos, awards, or social handles.
- Public pages must render fully without JS; motion is progressive enhancement.
- `prefers-reduced-motion` shows all content with no pins/horizontal scroll.
- Admin mutations re-check Supabase auth server-side and call `revalidatePath`.
- Service-role key only in server code; never in `NEXT_PUBLIC_*`.
- Contact form: zod validation + honeypot + 2-second minimum fill time.
- Mobile 360px must be usable; lightbox/nav/forms keyboard accessible.
- Keep `docs/` in the repo.

## Review Focus

1. **Missing Supabase env on first run** — a clear setup error, not a blank page; public pages should fail loudly in server logs and render a branded "belum terhubung" state.
2. **Unauthenticated POST to an admin action** — must redirect/deny before any write, even if the URL is guessed.
3. **Double-submit of contact form / long input** — caps enforced, duplicate accidental submits tolerated, no raw DB error shown.
4. **Broken/oversized image upload** — reject non-image, >5 MB, unsupported type with a readable message; no orphan file left after failed form save.
5. **Reduced motion + keyboard-only** — nav menu, filters, lightbox, admin modals all reachable; no content hidden behind animation.
6. **Empty database** — every public page has an intentional empty state instead of a crash or a blank section.

---

### Task 1: Scaffold + design system

**Files:** `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `app/layout.tsx`, `app/globals.css`, `app/(site)/layout.tsx` (placeholder), `lib/fonts.ts`, `.gitignore`, `.env.example`, `vitest.config.ts`.

**Interfaces:**
- Produces: CSS tokens (`bg-paper`, `text-ink`, `font-display`, `font-body`, `font-mono`), utilities `.container-editorial`, `.rule`, `.label`, `.dropcap`, `.paper-grain`, `.stamp`, `.link-sweep`.
- Produces: `lib/fonts.ts` exporting `fraunces`, `newsreader`, `dmMono` next/font objects with CSS variables.

- [ ] Scaffold Next.js 15.5 + TypeScript + Tailwind v4 + App Router, no src dir, import alias `@/*`.
- [ ] Install `gsap lenis @supabase/ssr @supabase/supabase-js zod` and dev `vitest @vitejs/plugin-react`.
- [ ] Add fonts and full token/utility layer in `app/globals.css`; base typography, selection, focus ring, noise overlay, scrollbar.
- [ ] Root layout sets metadata defaults, fonts, `lang="id"`, skip link.
- [ ] Add Vitest script + one passing test for `slugify`.
- [ ] Verify `npm run dev` renders a styled placeholder; `npm run test` and `npm run build` pass.
- [ ] `git init`, initial commit.

### Task 2: Supabase schema, clients, types, data layer

**Files:** `supabase/migrations/0001_init.sql`, `supabase/seed.sql`, `lib/types.ts`, `lib/supabase/public.ts`, `lib/supabase/server.ts`, `lib/supabase/client.ts`, `lib/supabase/admin.ts`, `lib/data.ts`, `.env.local` (uncommitted), tests `lib/__tests__/data.test.ts`.

**Interfaces:**
- `SiteContent`, `Work`, `GalleryItem`, `Experience`, `Message`, `WorkCategory`.
- `getSiteContent(): Promise<SiteContent>`, `getWorks(opts?: { includeUnpublished?: boolean; category?: string }): Promise<Work[]>`, `getFeaturedWorks(limit?: number)`, `getWorkBySlug(slug)`, `getWorkById(id)`, `getGallery()`, `getExperiences()`, `getMessages()`, `getDashboardStats()`.
- Public getters throw a typed `MissingConfigError` when env absent; pages catch and render `SiteUnavailable`.

- [ ] Write migration: tables, indexes, `updated_at` trigger, RLS policies, storage bucket `portfolio` + policies, single-row guard for `site_content`.
- [ ] Write seed: site_content copy/skills, 5 works, 6 gallery plates, 6 experiences.
- [ ] Type rows exactly; map snake_case rows to app types where needed.
- [ ] Public client (anon, no cookies, `persistSession:false`), server client (cookies), browser client, admin client (service role, `server-only`).
- [ ] Unit-test slug/filter helpers and `MissingConfigError` behaviour.
- [ ] Provision Supabase project, run migration + seed, write `.env.local`, verify row counts with a node script.

### Task 3: Site shell + motion primitives

**Files:** `app/(site)/layout.tsx`, `app/(site)/template.tsx`, `components/site/site-nav.tsx`, `footer.tsx`, `smooth-scroll.tsx`, `page-transition.tsx`, `cursor.tsx`, `reveal.tsx`, `magnetic.tsx`, `components/ui/{button,seal,rule,label,section-heading,plate}.tsx`.

**Interfaces:**
- `<Reveal as="div" delay={0} y={24} className>` fades/translates on enter, immediately visible under reduced motion.
- `<Magnetic strength={0.2}>`, `<Seal text="BILQIS KEYSA ABIYANA · EST. 2026 · ">`, `<SectionHeading index="01" label="ARSIP" title="Karya Pilihan" />`.
- Nav links: `/tentang`, `/karya`, `/galeri`, `/kontak`; mobile full-screen paper menu; active underline.

- [ ] Build Lenis provider wired to GSAP ticker/ScrollTrigger, disabled for reduced motion and admin.
- [ ] Build curtain page transition that does not trap focus and completes < 800 ms.
- [ ] Build custom cursor (fine pointer only) with `data-cursor` hover labels.
- [ ] Build nav/footer, seal, buttons, rules, section headings.
- [ ] Verify keyboard nav, mobile menu, no hydration warnings, reduced-motion path.

### Task 4: Home page

**Files:** `app/(site)/page.tsx`, `components/site/hero.tsx`, `marquee.tsx`, `manifesto.tsx`, `selected-works.tsx`, `journey.tsx`, `gallery-strip.tsx`, `contact-cta.tsx`.

**Interfaces:** consumes data getters and Task 3 primitives; `WorkCard` from Task 5 is not required here (home uses its own editorial feature layout).

- [ ] Hero: split-line name reveal, arched portrait plate with seeded portrait or monogram fallback, rotating seal, meta rules, scroll cue.
- [ ] Marquee ribbon: skills duplicated, CSS infinite, pause on hover/focus.
- [ ] Manifesto: drop cap, pull quote, four fact cells.
- [ ] Selected works: three offset cards with cover or typographic fallback, hover image zoom + "LIHAT" cursor.
- [ ] Journey: timeline with scrub-drawn rule, six entries.
- [ ] Gallery strip: pinned horizontal scroll desktop, snap scroll mobile, links to `/galeri`.
- [ ] CTA + footer big wordmark.
- [ ] Verify at 360/768/1440 and reduced motion; empty DB still shows intentional states.

### Task 5: Works archive + detail

**Files:** `app/(site)/karya/page.tsx`, `app/(site)/karya/[slug]/page.tsx`, `components/site/work-card.tsx`, `work-filters.tsx`, `lib/utils.ts`, tests.

**Interfaces:** `getWorks({ category })`; `WorkFilters` is a client component syncing `?kategori=`; category list derived from works with "Semua" first.

- [ ] Archive with oversized index numbers, filter chips as stamped labels, count, empty state.
- [ ] Detail: kicker/category/year, title, excerpt, cover plate, paragraphs from `description.split(/\n{2,}/)`, gallery plates, next-work link, metadata.
- [ ] `generateStaticParams` + `generateMetadata` with OG from cover.
- [ ] 404 for unknown slug.
- [ ] Unit tests for slugify, paragraph split, category filter.

### Task 6: About page

**Files:** `app/(site)/tentang/page.tsx`, `components/site/portrait-plate.tsx`, `skills-index.tsx`.

- [ ] Two-column editorial spread: portrait plate, bio, pull quote, values, skills index 01–06, education, English note, CTA.
- [ ] Portrait falls back to monogram/botanical arch when no upload.
- [ ] Metadata.

### Task 7: Gallery + lightbox

**Files:** `app/(site)/galeri/page.tsx`, `components/site/gallery-grid.tsx`, `lightbox.tsx`.

- [ ] Masonry-ish CSS columns/grid with plate numbers and captions; empty state "Arsip sedang dikurasi".
- [ ] Lightbox: focus trap, Esc/arrows, counter, caption, GSAP open/close, body scroll lock, returns focus.
- [ ] Reduced-motion instant open.
- [ ] Verify with 6 seeded plates and 0 items.

### Task 8: Contact page + public action

**Files:** `app/(site)/kontak/page.tsx`, `components/site/contact-form.tsx`, `lib/actions/messages.ts`, `lib/validation.ts`, tests.

**Interfaces:** `sendMessage(prev: ActionState, formData: FormData): Promise<ActionState>`; `ActionState = { status: "idle"|"success"|"error"; message?: string; errors?: Record<string,string> }`.

- [ ] Zod schema: name 2–80, email, subject ≤120, message 10–2000, honeypot empty, elapsed ≥2s.
- [ ] Server action inserts via public/server client; returns generic success; logs errors.
- [ ] Form with `useActionState`, pending state, inline errors, success panel.
- [ ] Unit tests for validation boundaries/honeypot.
- [ ] Verify a submission appears in DB and in admin inbox.

### Task 9: Admin auth + shell

**Files:** `middleware.ts`, `app/admin/login/page.tsx`, `app/admin/layout.tsx`, `app/admin/(protected)/layout.tsx`, `lib/actions/auth.ts`, `components/admin/{sidebar,admin-shell}.tsx`, `app/admin/(protected)/page.tsx`.

**Interfaces:** `signIn(prev, formData)`; `signOut()`; middleware matcher `/admin/:path*`; protected group at `/admin`.

- [ ] SSR auth client cookie handling; middleware refreshes and redirects unauth users (login exempt).
- [ ] Login page on-brand "Ruang Editor"; wrong credentials message; already-logged-in redirect.
- [ ] Protected shell: sidebar, mobile top bar, sign out, "Lihat situs", no site cursor/transition.
- [ ] Dashboard counts + recent messages + quick links.
- [ ] Verify direct unauthenticated `/admin/karya` redirects.

### Task 10: Admin profile + uploads

**Files:** `app/admin/(protected)/profil/page.tsx`, `components/admin/{profile-form,skills-editor,experience-editor,image-uploader}.tsx`, `lib/actions/profile.ts`, `lib/actions/upload.ts`, `lib/upload.ts`.

**Interfaces:** `updateProfile(prev, formData)`, `addExperience`, `deleteExperience`, `uploadImage(formData, folder: "portrait"|"works"|"gallery"): Promise<{url:string}>`.

- [ ] Profile form: identity, hero, manifesto, contact/socials, portrait upload/replace/remove.
- [ ] Skills editor (label + note, reorder up/down, add/remove, max 12) persisted to jsonb.
- [ ] Experience CRUD with year/title/role/description/order.
- [ ] Upload helper validates type/size, writes to Storage, returns public URL, deletes replaced file.
- [ ] Server-side auth guard on every action.
- [ ] Verify save → public page updated after revalidate.

### Task 11: Admin works CRUD

**Files:** `app/admin/(protected)/karya/page.tsx`, `karya/new/page.tsx`, `karya/[id]/page.tsx`, `components/admin/{works-table,work-form}.tsx`, `lib/actions/works.ts`.

**Interfaces:** `createWork`, `updateWork`, `deleteWork`, `toggleWorkPublished`; `WorkForm` mode `"create"|"edit"` with `work?: Work`.

- [ ] Form: title, auto slug (editable), category, year, excerpt, description, cover upload, gallery URLs, featured/published, sort order.
- [ ] Unique slug collision handled with readable error; slug regex; max lengths.
- [ ] List with cover thumb, status pill, featured star, edit/delete confirm.
- [ ] Verify create → public detail; unpublish → 404 public; delete → gone.

### Task 12: Admin gallery + inbox

**Files:** `app/admin/(protected)/galeri/page.tsx`, `components/admin/gallery-manager.tsx`, `app/admin/(protected)/pesan/page.tsx`, `components/admin/messages-list.tsx`, `lib/actions/gallery.ts`, `lib/actions/messages.ts`.

- [ ] Multi-upload with per-file progress state, title/caption/year per plate, reorder, delete.
- [ ] Messages: unread badge, read toggle, detail expand, delete confirm, empty state.
- [ ] Verify upload appears on `/galeri`; message read state persists.

### Task 13: SEO, states, polish

**Files:** `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, `app/icon.svg`, `app/(site)/not-found.tsx`, `app/error.tsx`, `app/loading.tsx`, `lib/seo.ts`.

- [ ] Metadata template, canonical, OG/Twitter, Person JSON-LD.
- [ ] Dynamic OG image in brand style; favicon monogram.
- [ ] Branded 404, error, loading states.
- [ ] Audit keyboard focus, alt text, heading order, contrast; add reduced-motion test checklist.
- [ ] Lighthouse mobile run; fix CLS/perf issues.

### Task 14: Assets + seed visual QA

**Files:** `public/images/plates/*`, `public/images/portrait-placeholder.svg`, seed updates.

- [ ] Generate six vintage collage plates (stage, camp, leadership, report, language, exploration); compress to webp; upload to Supabase Storage and set in seed (or serve local and upload on provision).
- [ ] Add botanical/arch SVG portrait fallback.
- [ ] Visual QA screenshots desktop/mobile for all public pages + admin.
- [ ] Fix overflow, orphan lines, awkward crops.

### Task 15: Deploy GitHub + Vercel + Supabase, verify

**Files:** `README.md`, `.env.example`, `docs/DEPLOY.md`.

- [ ] Create GitHub repo `bilqis-portfolio` (user `bilqis3110-cyber`), push `main`.
- [ ] Vercel import, env vars, production deploy.
- [ ] Create Supabase admin user (auto-confirm), verify login on production.
- [ ] End-to-end production check: pages, filters, lightbox, contact submit, admin create/edit/delete, image upload.
- [ ] Write `README` + usage guide; hand over admin credentials and next steps.

---

## Self-review

- Spec coverage: visual system (1,3), motion (3,4,7), IA (4–8), data/security (2,8,9), admin (9–12), deployment (2,15), quality (13,14). All covered.
- Interfaces consistent: `ActionState` used by all forms; `getWorks` options shared by home/archive; upload folder union shared.
- Review Focus each has an owning task/test: 1→2/13, 2→9–12, 3→8, 4→10/11, 5→3/7/9, 6→4–8.
- Execution method: native (user asked to build immediately).
