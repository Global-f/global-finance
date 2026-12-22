-- ============================================================
-- GLOBAL FINANCE - Base de données Supabase
-- À exécuter dans : Supabase Dashboard -> SQL Editor -> New query
-- ============================================================

create extension if not exists "pgcrypto";

create table if not exists public.demandes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nom text not null,
  email text not null,
  whatsapp text not null,
  pays text not null,
  ville text not null,
  categorie text not null check (categorie in ('information', 'accompagnement', 'partenariat', 'autre')),
  montant text,
  description text not null,
  statut text not null default 'nouveau' check (statut in ('nouveau', 'en_cours', 'traite', 'archive'))
);

create index if not exists idx_demandes_created_at on public.demandes (created_at desc);
create index if not exists idx_demandes_statut on public.demandes (statut);
create index if not exists idx_demandes_categorie on public.demandes (categorie);
create index if not exists idx_demandes_pays on public.demandes (pays);

alter table public.demandes enable row level security;

drop policy if exists "insert_public" on public.demandes;
create policy "insert_public"
  on public.demandes
  for insert
  to anon
  with check (true);

drop policy if exists "admin_read" on public.demandes;
create policy "admin_read"
  on public.demandes
  for select
  to authenticated
  using (true);

drop policy if exists "admin_update" on public.demandes;
create policy "admin_update"
  on public.demandes
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "admin_delete" on public.demandes;
create policy "admin_delete"
  on public.demandes
  for delete
  to authenticated
  using (true);
