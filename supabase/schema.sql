-- ZION Modern Interiors: run this entire script in Supabase SQL Editor.
-- The Express server uses SUPABASE_SECRET_KEY and performs all database operations.
-- RLS is enabled so browser clients cannot read/write these tables directly.

create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null,
  description text not null,
  image text not null default '',
  gallery text[] not null default '{}',
  features text[] not null default '{}',
  specifications jsonb not null default '{}'::jsonb,
  source_url text not null default 'https://www.aiswindows.com/solutions',
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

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

create index if not exists enquiries_created_at_idx on public.enquiries(created_at desc);

alter table public.products enable row level security;
alter table public.enquiries enable row level security;

-- No anon/authenticated policies are intentionally created.
-- Public website access goes through the Express API; admin writes require ADMIN_API_KEY.
