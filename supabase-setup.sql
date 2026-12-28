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

-- Website forms: inquiries, appointments, manuscripts, book proposals, newsletter (safe to run again)
create table if not exists public.submissions (
  id bigint generated always as identity primary key,
  ticket_id text not null unique,
  type text not null,
  name text not null,
  email text not null,
  phone text not null default '',
  service text not null default '',
  message text not null default '',
  appointment_date text,
  appointment_time text,
  details jsonb not null default '{}'::jsonb,
  file_path text,
  file_name text,
  status text not null default 'New',
  created_at timestamptz not null default now()
);
create index if not exists submissions_created_at_idx on public.submissions (created_at desc);
alter table public.submissions enable row level security;
revoke all on public.submissions from anon, authenticated;
grant select, insert, update, delete on public.submissions to service_role;

-- Super Admin edits and backups
create table if not exists public.cms_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.cms_content enable row level security;
revoke all on public.cms_content from anon, authenticated;
grant select, insert, update, delete on public.cms_content to service_role;

-- Private bucket for manuscripts sent by authors (25 MB, PDF / Word only)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('manuscripts', 'manuscripts', false, 26214400, array[
  'application/pdf', 'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do nothing;

-- Editorial board: editors and reviewers of the books and the journal (safe to run again)
create table if not exists public.board_members (
  id bigint generated always as identity primary key,
  name text not null,
  role text not null,
  area text not null default 'journal' check (area in ('journal', 'books', 'both')),
  designation text not null default '',
  institution text not null default '',
  country text not null default '',
  expertise text not null default '',
  bio text not null default '',
  orcid text not null default '',
  profile_url text not null default '',
  email text not null default '',
  photo_path text,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.board_members enable row level security;
revoke all on public.board_members from anon, authenticated;
grant select, insert, update, delete on public.board_members to service_role;

-- Public bucket: profile photos are shown on the website
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('profiles', 'profiles', true, 2097152, array['image/jpeg', 'image/webp', 'image/png'])
on conflict (id) do nothing;
