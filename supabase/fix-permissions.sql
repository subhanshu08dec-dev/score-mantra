-- =====================================================================
-- SCORE MANTRA — permissions fix
-- Newer Supabase projects don't give table access automatically.
-- Run once in Supabase → SQL Editor → New query → paste → Run.
-- =====================================================================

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
