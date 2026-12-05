-- 0002_lock_admin.sql — scope every privileged policy to the single admin.
-- Run after 0001_init.sql.
--
-- The admin UID belongs to bilqis3110@gmail.com. Replace it if the auth user
-- is ever recreated.

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select auth.uid() = 'd22da832-0eda-4585-a6c8-5c137898295a'::uuid;
$$;

-- ---------------------------------------------------------------- site_content
drop policy if exists "Authenticated manage site content" on public.site_content;
create policy "Admin manage site content"
  on public.site_content for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------- works
drop policy if exists "Authenticated manage works" on public.works;
create policy "Admin manage works"
  on public.works for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------- gallery
drop policy if exists "Authenticated manage gallery" on public.gallery;
create policy "Admin manage gallery"
  on public.gallery for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------- experiences
drop policy if exists "Authenticated manage experiences" on public.experiences;
create policy "Admin manage experiences"
  on public.experiences for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------- messages
drop policy if exists "Authenticated read messages" on public.messages;
create policy "Admin read messages"
  on public.messages for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Authenticated update messages" on public.messages;
create policy "Admin update messages"
  on public.messages for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Authenticated delete messages" on public.messages;
create policy "Admin delete messages"
  on public.messages for delete
  to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------- storage
drop policy if exists "Authenticated upload portfolio images" on storage.objects;
create policy "Admin upload portfolio images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio' and public.is_admin());

drop policy if exists "Authenticated update portfolio images" on storage.objects;
create policy "Admin update portfolio images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio' and public.is_admin())
  with check (bucket_id = 'portfolio' and public.is_admin());

drop policy if exists "Authenticated delete portfolio images" on storage.objects;
create policy "Admin delete portfolio images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio' and public.is_admin());
