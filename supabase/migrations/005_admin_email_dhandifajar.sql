-- Switch admin email across site_settings default and all admin RLS policies
-- from jackyfarsy@gmail.com to dhandifajar@gmail.com.

alter table public.site_settings
  alter column email set default 'dhandifajar@gmail.com';

-- public.projects
drop policy if exists "authenticated_select_projects" on public.projects;
create policy "authenticated_select_projects"
  on public.projects
  for select
  to authenticated
  using (
    status = 'published'::public.project_status
    or ((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com'
  );

drop policy if exists "admin_insert_projects" on public.projects;
create policy "admin_insert_projects"
  on public.projects
  for insert
  to authenticated
  with check (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

drop policy if exists "admin_update_projects" on public.projects;
create policy "admin_update_projects"
  on public.projects
  for update
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

drop policy if exists "admin_delete_projects" on public.projects;
create policy "admin_delete_projects"
  on public.projects
  for delete
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

-- public.project_images
drop policy if exists "authenticated_select_project_images" on public.project_images;
create policy "authenticated_select_project_images"
  on public.project_images
  for select
  to authenticated
  using (
    ((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com'
    or exists (
      select 1
      from public.projects p
      where p.id = project_images.project_id
        and p.status = 'published'::public.project_status
    )
  );

drop policy if exists "admin_insert_project_images" on public.project_images;
create policy "admin_insert_project_images"
  on public.project_images
  for insert
  to authenticated
  with check (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

drop policy if exists "admin_update_project_images" on public.project_images;
create policy "admin_update_project_images"
  on public.project_images
  for update
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

drop policy if exists "admin_delete_project_images" on public.project_images;
create policy "admin_delete_project_images"
  on public.project_images
  for delete
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

-- public.site_settings
drop policy if exists "admin_insert_site_settings" on public.site_settings;
create policy "admin_insert_site_settings"
  on public.site_settings
  for insert
  to authenticated
  with check (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

drop policy if exists "admin_update_site_settings" on public.site_settings;
create policy "admin_update_site_settings"
  on public.site_settings
  for update
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

-- public.contact_messages
drop policy if exists "admin_select_contact_messages" on public.contact_messages;
create policy "admin_select_contact_messages"
  on public.contact_messages
  for select
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

drop policy if exists "admin_update_contact_messages" on public.contact_messages;
create policy "admin_update_contact_messages"
  on public.contact_messages
  for update
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

drop policy if exists "admin_delete_contact_messages" on public.contact_messages;
create policy "admin_delete_contact_messages"
  on public.contact_messages
  for delete
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com');

-- storage.objects
drop policy if exists "admin_insert_portfolio_media" on storage.objects;
create policy "admin_insert_portfolio_media"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'portfolio-media'
    and ((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com'
  );

drop policy if exists "admin_update_portfolio_media" on storage.objects;
create policy "admin_update_portfolio_media"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'portfolio-media'
    and ((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com'
  )
  with check (
    bucket_id = 'portfolio-media'
    and ((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com'
  );

drop policy if exists "admin_delete_portfolio_media" on storage.objects;
create policy "admin_delete_portfolio_media"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'portfolio-media'
    and ((select auth.jwt()) ->> 'email') = 'dhandifajar@gmail.com'
  );
