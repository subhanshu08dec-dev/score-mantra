-- =====================================================================
-- SCORE MANTRA — table permissions (least privilege)
-- Writes happen ONLY on the server (service_role). Browsers can only read
-- what the website needs, and row-level security still applies.
-- =====================================================================

-- 1) Server (secret key): the tables it reads/writes
grant select, insert, update on table public.settings to service_role;
grant select, insert, update, delete on table public.books, public.bundles to service_role;
grant select, insert, update on table public.orders, public.purchases to service_role;

-- 2) Public website (read only): book list without the private PDF path, and combos
grant select (id, slug, title, subject, klass, streams, kind, price, mrp, description, chapters,
              cover_path, preview_path, tone, published, sort, created_at, updated_at)
  on public.books to anon, authenticated;
grant select on table public.bundles to anon, authenticated;

-- 3) Logged-in students (read only, RLS = own rows only): My Purchases + reader check
grant select on table public.purchases to authenticated;
grant select on table public.orders to authenticated;

-- (No grants on public.settings for anon/authenticated — server only.)
