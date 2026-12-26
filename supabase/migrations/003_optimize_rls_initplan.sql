alter policy "authenticated_select_projects"
  on public.projects
  using (
    status = 'published'
    or ((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com'
  );

alter policy "admin_insert_projects"
  on public.projects
  with check (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');

alter policy "admin_update_projects"
  on public.projects
  using (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');

alter policy "admin_delete_projects"
  on public.projects
  using (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');

alter policy "authenticated_select_project_images"
  on public.project_images
  using (
    ((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com'
    or exists (
      select 1 from public.projects p
      where p.id = project_id and p.status = 'published'
    )
  );

alter policy "admin_insert_project_images"
  on public.project_images
  with check (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');

alter policy "admin_update_project_images"
  on public.project_images
  using (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');

alter policy "admin_delete_project_images"
  on public.project_images
  using (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');

alter policy "admin_insert_site_settings"
  on public.site_settings
  with check (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');

alter policy "admin_update_site_settings"
  on public.site_settings
  using (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');

alter policy "admin_insert_portfolio_media"
  on storage.objects
  with check (
    bucket_id = 'portfolio-media'
    and ((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com'
  );

alter policy "admin_update_portfolio_media"
  on storage.objects
  using (
    bucket_id = 'portfolio-media'
    and ((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com'
  )
  with check (
    bucket_id = 'portfolio-media'
    and ((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com'
  );

alter policy "admin_delete_portfolio_media"
  on storage.objects
  using (
    bucket_id = 'portfolio-media'
    and ((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com'
  );
