create extension if not exists "pgcrypto";

create type public.project_status as enum ('draft', 'published', 'archived');
create type public.project_category as enum ('fullstack', 'backend', 'frontend', 'mobile', 'opensource');

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  status public.project_status not null default 'draft',
  category public.project_category not null default 'fullstack',
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  year smallint not null default (extract(year from now()))::smallint,

  title_en text not null,
  title_id text not null,
  summary_en text not null,
  summary_id text not null,
  role_en text not null default 'Fullstack Software Engineer',
  role_id text not null default 'Fullstack Software Engineer',

  problem_en text,
  problem_id text,
  solution_en text,
  solution_id text,
  content_md_en text not null default '',
  content_md_id text not null default '',

  impact_metrics jsonb not null default '[]'::jsonb,
  tech_stack text[] not null default '{}',

  cover_url text,
  cover_storage_path text,
  cover_alt_en text not null default '',
  cover_alt_id text not null default '',
  live_url text,
  repo_url text,

  seo_title_en text,
  seo_title_id text,
  seo_description_en text,
  seo_description_id text,

  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_projects_public_list
  on public.projects (status, is_featured desc, sort_order asc, year desc);

create table public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  url text not null,
  storage_path text not null,
  alt_en text not null default '',
  alt_id text not null default '',
  caption_en text,
  caption_id text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index idx_project_images_project_id
  on public.project_images (project_id, sort_order asc);

create table public.site_settings (
  id boolean primary key default true check (id = true),
  is_open_to_work boolean not null default true,
  availability_en text not null default 'Open to Work',
  availability_id text not null default 'Terbuka untuk Peluang Baru',
  email text not null default 'jackyfarsy@gmail.com',
  linkedin_url text,
  github_url text,
  cv_url_en text,
  cv_storage_path_en text,
  cv_url_id text,
  cv_storage_path_id text,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id) values (true) on conflict (id) do nothing;

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.handle_updated_at();

create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

grant usage on schema public to anon, authenticated;
grant select on public.projects, public.project_images, public.site_settings to anon, authenticated;
grant insert, update, delete on public.projects, public.project_images, public.site_settings to authenticated;

alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.site_settings enable row level security;

create policy "anon_select_published_projects"
  on public.projects for select
  to anon
  using (status = 'published');

create policy "authenticated_select_projects"
  on public.projects for select
  to authenticated
  using (
    status = 'published'
    or (select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com'
  );

create policy "admin_insert_projects"
  on public.projects for insert
  to authenticated
  with check ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com');

create policy "admin_update_projects"
  on public.projects for update
  to authenticated
  using ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com')
  with check ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com');

create policy "admin_delete_projects"
  on public.projects for delete
  to authenticated
  using ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com');

create policy "anon_select_published_project_images"
  on public.project_images for select
  to anon
  using (
    exists (
      select 1 from public.projects p
      where p.id = project_id and p.status = 'published'
    )
  );

create policy "authenticated_select_project_images"
  on public.project_images for select
  to authenticated
  using (
    (select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com'
    or exists (
      select 1 from public.projects p
      where p.id = project_id and p.status = 'published'
    )
  );

create policy "admin_insert_project_images"
  on public.project_images for insert
  to authenticated
  with check ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com');

create policy "admin_update_project_images"
  on public.project_images for update
  to authenticated
  using ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com')
  with check ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com');

create policy "admin_delete_project_images"
  on public.project_images for delete
  to authenticated
  using ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com');

create policy "public_select_site_settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

create policy "admin_insert_site_settings"
  on public.site_settings for insert
  to authenticated
  with check ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com');

create policy "admin_update_site_settings"
  on public.site_settings for update
  to authenticated
  using ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com')
  with check ((select (auth.jwt() ->> 'email')) = 'jackyfarsy@gmail.com');
