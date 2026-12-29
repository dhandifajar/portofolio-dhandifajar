create type public.contact_message_status as enum ('unread', 'read', 'replied', 'archived');

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  receipt_code text not null check (char_length(receipt_code) between 4 and 32),
  sender_name text not null check (char_length(trim(sender_name)) between 2 and 120),
  sender_email text not null check (char_length(trim(sender_email)) between 5 and 200),
  company text check (company is null or char_length(company) <= 120),
  topic text not null default 'fulltime' check (topic in ('fulltime', 'project', 'consulting', 'general')),
  message text not null check (char_length(trim(message)) between 10 and 2000),
  locale text not null default 'en' check (locale in ('en', 'id')),
  status public.contact_message_status not null default 'unread',
  email_delivered boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_contact_messages_inbox
  on public.contact_messages (status, created_at desc);

create trigger trg_contact_messages_updated_at
  before update on public.contact_messages
  for each row execute function public.handle_updated_at();

grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

alter table public.contact_messages enable row level security;

create policy "public_insert_contact_messages"
  on public.contact_messages for insert
  to anon, authenticated
  with check (
    status = 'unread'
    and email_delivered = false
    and char_length(trim(sender_name)) >= 2
    and char_length(trim(sender_email)) >= 5
    and char_length(trim(message)) >= 10
  );

create policy "admin_select_contact_messages"
  on public.contact_messages for select
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');

create policy "admin_update_contact_messages"
  on public.contact_messages for update
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');

create policy "admin_delete_contact_messages"
  on public.contact_messages for delete
  to authenticated
  using (((select auth.jwt()) ->> 'email') = 'jackyfarsy@gmail.com');
