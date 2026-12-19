-- ZION Modern Interiors — Supabase setup
-- Run in Supabase SQL Editor. Re-running is safe for the objects below.
create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null,
  description text not null,
  image text not null default '',
  video_url text not null default '',
  before_image text not null default '',
  after_image text not null default '',
  gallery text[] not null default '{}',
  features text[] not null default '{}',
  specifications jsonb not null default '{}'::jsonb,
  source_url text not null default '',
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.products add column if not exists video_url text not null default '';
alter table public.products add column if not exists before_image text not null default '';
alter table public.products add column if not exists after_image text not null default '';
alter table public.products enable row level security;
create index if not exists products_category_idx on public.products(category);
create index if not exists products_featured_created_idx on public.products(featured desc, created_at desc);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  city text,
  interest text not null,
  message text,
  tracking jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.enquiries enable row level security;
create index if not exists enquiries_created_at_idx on public.enquiries(created_at desc);

-- Allowlist: insert the UUID of each approved admin from Authentication > Users.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
drop policy if exists "Admins can read their own allowlist row" on public.admin_users;
create policy "Admins can read their own allowlist row"
on public.admin_users for select to authenticated
using ((select auth.uid()) = user_id);

-- Public media bucket. Only allowlisted admins may upload, replace or delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('zion-media','zion-media',true,52428800,array['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set public=true, file_size_limit=52428800,
allowed_mime_types=excluded.allowed_mime_types;

drop policy if exists "Public can view ZION media" on storage.objects;
create policy "Public can view ZION media" on storage.objects for select to public
using (bucket_id = 'zion-media');

drop policy if exists "ZION admins upload media" on storage.objects;
create policy "ZION admins upload media" on storage.objects for insert to authenticated
with check (bucket_id = 'zion-media' and exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

drop policy if exists "ZION admins update media" on storage.objects;
create policy "ZION admins update media" on storage.objects for update to authenticated
using (bucket_id = 'zion-media' and exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
with check (bucket_id = 'zion-media' and exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

drop policy if exists "ZION admins delete media" on storage.objects;
create policy "ZION admins delete media" on storage.objects for delete to authenticated
using (bucket_id = 'zion-media' and exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

-- No public policies are created for products or enquiries. The server API uses
-- SUPABASE_SECRET_KEY; admin mutations additionally verify the user's Auth JWT
-- and membership in public.admin_users. Never expose the secret key in VITE_ vars.
