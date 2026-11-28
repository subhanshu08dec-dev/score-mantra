-- =====================================================================
-- SCORE MANTRA — database setup
-- Run this ONCE in Supabase → SQL Editor → New query → paste → Run.
-- Safe to run again (it skips things that already exist).
-- =====================================================================

-- ---------- Admins ----------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- ---------- Books (notes + sample papers) ----------
create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subject text not null,
  klass text not null check (klass in ('class-10', 'class-12')),
  streams text[] not null default '{}',          -- class 12: {'pcb','pcm'}
  kind text not null default 'notes' check (kind in ('notes', 'sample-paper')),
  price integer not null check (price >= 0),     -- in rupees
  mrp integer not null default 0,
  description text not null default '',
  chapters text[] not null default '{}',
  cover_path text,                               -- storage: covers bucket (public)
  preview_path text,                             -- storage: previews bucket (public)
  pdf_path text,                                 -- storage: books bucket (PRIVATE)
  tone text not null default 'blue',
  published boolean not null default false,
  sort integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.books enable row level security;

drop policy if exists "books public read" on public.books;
create policy "books public read" on public.books
  for select using (published or public.is_admin());
drop policy if exists "books admin write" on public.books;
create policy "books admin write" on public.books
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Never expose the private PDF path to browsers (only the server reads it)
revoke select on public.books from anon, authenticated;
grant select (id, slug, title, subject, klass, streams, kind, price, mrp, description, chapters,
              cover_path, preview_path, tone, published, sort, created_at, updated_at)
  on public.books to anon, authenticated;

-- ---------- Combos / bundles ----------
create table if not exists public.bundles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  klass text not null,
  book_slugs text[] not null,
  price integer not null check (price >= 0),
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.bundles enable row level security;
drop policy if exists "bundles public read" on public.bundles;
create policy "bundles public read" on public.bundles
  for select using (published or public.is_admin());
drop policy if exists "bundles admin write" on public.bundles;
create policy "bundles admin write" on public.bundles
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- Orders (written only by the server) ----------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  email text,
  name text,
  items text[] not null,                 -- book / combo slugs in the cart
  book_slugs text[] not null,            -- books unlocked by this order
  amount integer not null,               -- rupees, priced on the server
  status text not null default 'created' check (status in ('created', 'paid', 'failed')),
  razorpay_order_id text unique,
  razorpay_payment_id text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
alter table public.orders enable row level security;
drop policy if exists "orders own read" on public.orders;
create policy "orders own read" on public.orders
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

-- ---------- Purchases (what each student can read) ----------
create table if not exists public.purchases (
  user_id uuid not null references auth.users (id) on delete cascade,
  book_slug text not null,
  order_id uuid references public.orders (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (user_id, book_slug)
);
alter table public.purchases enable row level security;
drop policy if exists "purchases own read" on public.purchases;
create policy "purchases own read" on public.purchases
  for select to authenticated using (user_id = auth.uid() or public.is_admin());

-- ---------- Private settings (Razorpay keys) — server only, no policies ----------
create table if not exists public.settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);
alter table public.settings enable row level security;
-- (no policies on purpose: only the server's secret key can read/write)

-- ---------- Storage buckets ----------
insert into storage.buckets (id, name, public)
values ('covers', 'covers', true), ('previews', 'previews', true), ('books', 'books', false)
on conflict (id) do update set public = excluded.public;

drop policy if exists "admin upload covers previews books" on storage.objects;
create policy "admin upload covers previews books" on storage.objects
  for insert to authenticated
  with check (bucket_id in ('covers', 'previews', 'books') and public.is_admin());

drop policy if exists "admin update covers previews books" on storage.objects;
create policy "admin update covers previews books" on storage.objects
  for update to authenticated
  using (bucket_id in ('covers', 'previews', 'books') and public.is_admin());

drop policy if exists "admin delete covers previews books" on storage.objects;
create policy "admin delete covers previews books" on storage.objects
  for delete to authenticated
  using (bucket_id in ('covers', 'previews', 'books') and public.is_admin());

drop policy if exists "admin list books bucket" on storage.objects;
create policy "admin list books bucket" on storage.objects
  for select to authenticated
  using (bucket_id in ('covers', 'previews', 'books') and public.is_admin());

-- ---------- Table permissions (needed on newer Supabase projects) ----------
grant usage on schema public to anon, authenticated, service_role;

-- Server (secret key) can do everything
grant all on all tables in schema public to service_role;
grant all on all routines in schema public to service_role;

-- Public website: read books (except the private PDF path) and combos
revoke select on public.books from anon, authenticated;
grant select (id, slug, title, subject, klass, streams, kind, price, mrp, description, chapters,
              cover_path, preview_path, tone, published, sort, created_at, updated_at)
  on public.books to anon, authenticated;
grant select on public.bundles to anon, authenticated;

-- Logged-in users: row-level security still limits what each person sees
grant insert, update, delete on public.books, public.bundles to authenticated;
grant select on public.orders, public.purchases, public.admins to authenticated;

grant execute on function public.is_admin() to anon, authenticated, service_role;

-- Private settings: server only (no access for anon / authenticated)
revoke all on public.settings from anon, authenticated;

-- ---------- Starter data: Class 10 books + ₹199 combo (edit later in Admin) ----------
insert into public.books (slug, title, subject, klass, kind, price, mrp, description, cover_path, tone, published, sort)
values
  ('class-10-mathematics', 'Score Mantra Mathematics', 'Mathematics', 'class-10', 'notes', 99, 99,
   'Concepts + exam-oriented notes, 100% NCERT based, revision format in Hinglish, with chapter-wise cheat sheets.',
   null, 'blue', true, 1),
  ('class-10-science', 'Score Mantra Science', 'Science', 'class-10', 'notes', 99, 99,
   'Concepts + exam-oriented notes, 100% NCERT based, revision format in Hinglish, with chapter-wise cheat sheets.',
   null, 'blue', true, 2),
  ('class-10-social-science', 'Score Mantra Social Science', 'Social Science', 'class-10', 'notes', 99, 99,
   'Concepts + exam-oriented notes, 100% NCERT based, revision format in Hinglish, with chapter-wise cheat sheets.',
   null, 'orange', true, 3)
on conflict (slug) do nothing;

insert into public.bundles (slug, title, klass, book_slugs, price)
values ('class-10-combo', 'Class 10 Combo: Maths + Science + Social Science', 'class-10',
        array['class-10-mathematics', 'class-10-science', 'class-10-social-science'], 199)
on conflict (slug) do nothing;

-- ---------- Make YOURSELF admin ----------
-- Replace the email below with the Gmail you log in with, then run.
insert into public.admins (user_id)
select id from auth.users where email = 'subhanshu08dec@gmail.com'
on conflict do nothing;
