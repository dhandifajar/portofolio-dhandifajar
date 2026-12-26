insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880,
  array['image/avif', 'image/webp', 'image/png', 'image/jpeg', 'application/pdf']
)
on conflict (id) do nothing;

create policy "public_read_portfolio_media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'portfolio-media');

create policy "admin_insert_portfolio_media"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'portfolio-media'
    and (select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com'
  );

create policy "admin_update_portfolio_media"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'portfolio-media'
    and (select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com'
  )
  with check (
    bucket_id = 'portfolio-media'
    and (select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com'
  );

create policy "admin_delete_portfolio_media"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'portfolio-media'
    and (select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com'
  );
