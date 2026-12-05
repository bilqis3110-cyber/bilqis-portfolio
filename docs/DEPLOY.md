# Deployment

The site runs on **Vercel**, talks to **Supabase**, and lives in a
**GitHub** repository.

## 1. Supabase

1. Project: `bilqis3110-cyber's Project` (ref `naogrpekyksaubvlvzqs`).
2. SQL editor: `supabase/migrations/0001_init.sql`, then
   `0002_lock_admin.sql`, then `supabase/seed.sql`.
   - `0002_lock_admin.sql` scopes every privileged RLS policy to the single
     admin UID. Re-run it with the new UID if the auth user is recreated.
3. **Disable public signups:** Authentication → Sign In / Providers →
   User Signups → turn off “Allow new users to sign up”. Required.
4. Storage bucket `portfolio` is public for reads and writable only by the
   admin.
5. Admin user: Authentication → Users. The account is auto-confirmed.
   Copy its UID into `ADMIN_USER_ID`.
6. Project Settings → API:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - Publishable/anon key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Admin UID → `ADMIN_USER_ID` (server-only)

Never put the secret/service-role key in this repo or in a
`NEXT_PUBLIC_*` variable. The app does not need it: image uploads run from
the authenticated browser session, so Storage RLS protects them.

## 2. GitHub

```bash
git status
git add -A
git commit -m "feat: ..."
git push origin main
```

Repository: `https://github.com/bilqis3110-cyber/bilqis-portfolio`.

## 3. Vercel

1. Vercel dashboard → Add New → Project → import `bilqis-portfolio`.
2. Framework preset: Next.js. Root directory: `./`.
3. Environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` = the production URL
     (`https://bilqis-portfolio-six.vercel.app`)
   - `ADMIN_USER_ID` = the auth user's UID
4. Deploy. If the production URL differs, update `NEXT_PUBLIC_SITE_URL`
   and redeploy so canonical URLs, sitemap and OG metadata are correct.
5. Add the custom domain in Vercel → Settings → Domains when ready.

## 4. Post-deploy checks

- `/` renders the hero, What I Do card, Selected Work, stats, My Process,
  and contact CTA.
- `/tentang`, `/karya`, one `/karya/[slug]`, `/galeri`, `/kontak` render.
- A contact submission appears in `/admin/pesan`.
- `/admin` redirects to `/admin/login` when signed out.
- Sign in, edit a work, upload a plate, and check the public page updates.
- Run the production URL through a Lighthouse mobile pass.

## 5. Content handover

- Admin URL: `/admin`
- Email: the Supabase auth user (currently Bilqis's Gmail).
- Password: handed over separately; change it at `/admin/akun`.
- Recovery: Supabase dashboard → Authentication → Users → reset password.

## 6. Common issues

- **Blank page / 500 after deploy:** env vars missing. Check Vercel →
  Settings → Environment Variables, then redeploy.
- **Images 403/404:** make sure the Supabase storage bucket is `portfolio`
  and public. The hostname must match `next.config.ts`.
- **Admin login loops:** the Supabase URL/key must match the project; the
  middleware uses the same env.
- **Uploads fail:** user session expired or the storage policy is missing.
  Re-run the storage section of the migration.
