-- Run this whole file once in Supabase: Dashboard -> SQL Editor -> New query -> Run

create extension if not exists pgcrypto;

-- ============ REVIEWS ============
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  reviewer_email text not null,
  server_name text not null,
  rating smallint not null check (rating between 1 and 5),
  review_text text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  approved_at timestamptz
);

alter table public.reviews enable row level security;

-- ============ ADMINS ============
-- Maps an auth.users id to admin privileges.
-- Add rows here manually after creating an admin user (see README).
create table if not exists public.admins (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null
);

alter table public.admins enable row level security;

-- Helper: is the currently logged-in user an admin?
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where id = auth.uid()
  );
$$;

-- ============ POLICIES: reviews ============

drop policy if exists "Public can read approved reviews" on public.reviews;
create policy "Public can read approved reviews"
  on public.reviews for select
  using (status = 'approved');

drop policy if exists "Admins can read all reviews" on public.reviews;
create policy "Admins can read all reviews"
  on public.reviews for select
  using (public.is_admin());

drop policy if exists "Signed-in users can submit their own review" on public.reviews;
create policy "Signed-in users can submit their own review"
  on public.reviews for insert
  with check (auth.email() = reviewer_email);

drop policy if exists "Admins can update reviews" on public.reviews;
create policy "Admins can update reviews"
  on public.reviews for update
  using (public.is_admin());

drop policy if exists "Admins can delete reviews" on public.reviews;
create policy "Admins can delete reviews"
  on public.reviews for delete
  using (public.is_admin());

-- ============ POLICIES: admins ============

drop policy if exists "Admins can read their own row" on public.admins;
create policy "Admins can read their own row"
  on public.admins for select
  using (auth.uid() = id);
