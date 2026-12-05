-- 0001_init.sql — Bilqis portfolio schema
-- Run in Supabase SQL Editor (or `supabase db push`).
--
-- IMPORTANT: run 0002_lock_admin.sql afterwards. It scopes every privileged
-- policy to the single admin UID. 0001 alone uses the broader `authenticated`
-- role and must not be used as the final production policy set.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- helpers
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------- site_content
create table if not exists public.site_content (
  id integer primary key default 1 check (id = 1),
  display_name text not null default 'Bilqis Keysa Abiyana',
  tagline text not null default 'Pelajar. Pemimpin. Pencerita.',
  hero_kicker text not null default 'Portofolio — Edisi 01 / 2026',
  hero_quote text not null default '',
  manifesto_lead text not null default '',
  manifesto_body text not null default '',
  pull_quote text not null default '',
  about_lead text not null default '',
  about_body text not null default '',
  principles jsonb not null default '[]'::jsonb,
  availability text not null default '',
  portrait_url text,
  email text,
  instagram text,
  whatsapp text,
  location text not null default 'Gunungsindur, Bogor',
  school text not null default 'SMAN 1 Gunungsindur',
  period text not null default '2024—2027',
  skills jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists site_content_updated_at on public.site_content;
create trigger site_content_updated_at
before update on public.site_content
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------- works
create table if not exists public.works (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null default 'Karya',
  year text,
  excerpt text,
  description text,
  cover_url text,
  gallery_urls text[] not null default '{}',
  featured boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists works_public_idx
  on public.works (published, sort_order asc, created_at desc);
create index if not exists works_category_idx
  on public.works (category);

drop trigger if exists works_updated_at on public.works;
create trigger works_updated_at
before update on public.works
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------- gallery
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text,
  image_url text not null,
  year text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists gallery_order_idx
  on public.gallery (sort_order asc, created_at desc);

drop trigger if exists gallery_updated_at on public.gallery;
create trigger gallery_updated_at
before update on public.gallery
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------- experiences
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  year text not null,
  title text not null,
  role text,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists experiences_order_idx
  on public.experiences (sort_order asc, created_at asc);

drop trigger if exists experiences_updated_at on public.experiences;
create trigger experiences_updated_at
before update on public.experiences
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------- messages
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists messages_created_idx
  on public.messages (created_at desc);

-- ---------------------------------------------------------------- RLS
alter table public.site_content enable row level security;
alter table public.works enable row level security;
alter table public.gallery enable row level security;
alter table public.experiences enable row level security;
alter table public.messages enable row level security;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated manage site content" on public.site_content;
create policy "Authenticated manage site content"
  on public.site_content for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Public can read published works" on public.works;
create policy "Public can read published works"
  on public.works for select
  to anon, authenticated
  using (published = true);

drop policy if exists "Authenticated manage works" on public.works;
create policy "Authenticated manage works"
  on public.works for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Public can read gallery" on public.gallery;
create policy "Public can read gallery"
  on public.gallery for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated manage gallery" on public.gallery;
create policy "Authenticated manage gallery"
  on public.gallery for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Public can read experiences" on public.experiences;
create policy "Public can read experiences"
  on public.experiences for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated manage experiences" on public.experiences;
create policy "Authenticated manage experiences"
  on public.experiences for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Anyone can send a message" on public.messages;
create policy "Anyone can send a message"
  on public.messages for insert
  to anon, authenticated
  with check (
    char_length(name) between 2 and 80
    and char_length(email) between 5 and 120
    and char_length(message) between 10 and 2000
    and (subject is null or char_length(subject) <= 120)
  );

drop policy if exists "Authenticated read messages" on public.messages;
create policy "Authenticated read messages"
  on public.messages for select
  to authenticated
  using (true);

drop policy if exists "Authenticated update messages" on public.messages;
create policy "Authenticated update messages"
  on public.messages for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated delete messages" on public.messages;
create policy "Authenticated delete messages"
  on public.messages for delete
  to authenticated
  using (true);

-- ---------------------------------------------------------------- storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio',
  'portfolio',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read portfolio images" on storage.objects;
create policy "Public read portfolio images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'portfolio');

drop policy if exists "Authenticated upload portfolio images" on storage.objects;
create policy "Authenticated upload portfolio images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio');

drop policy if exists "Authenticated update portfolio images" on storage.objects;
create policy "Authenticated update portfolio images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio')
  with check (bucket_id = 'portfolio');

drop policy if exists "Authenticated delete portfolio images" on storage.objects;
create policy "Authenticated delete portfolio images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio');

-- single-row site content guard
insert into public.site_content (id)
values (1)
on conflict (id) do nothing;
