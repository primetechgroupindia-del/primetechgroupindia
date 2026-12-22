-- Run once in Supabase: SQL Editor > New query > Run
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('library', 'library', false, 52428800, array[
  'application/pdf', 'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg', 'image/png'])
on conflict (id) do nothing;

create table if not exists public.library_files (
  id bigint generated always as identity primary key,
  path text not null unique,
  category text not null,
  title text not null,
  file_name text not null,
  size_bytes bigint not null default 0,
  created_at timestamptz not null default now()
);
-- RLS on with no policies: only your server (service role key) can access.
alter table public.library_files enable row level security;
grant select, insert, delete on public.library_files to service_role;

-- Publication details and website visibility (safe to run again)
alter table public.library_files add column if not exists details jsonb not null default '{}'::jsonb;
alter table public.library_files add column if not exists published boolean not null default false;
grant update on public.library_files to service_role;
