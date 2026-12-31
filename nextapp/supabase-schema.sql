-- Run this SQL in your Supabase SQL Editor (https://supabase.com/dashboard -> SQL Editor)

-- 1. Wellness Studies Table
create table if not exists public.studies (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  abstract text not null,
  pdf_url text not null,
  published_date text default '',
  created_at timestamptz not null default now()
);

-- 2. Quality Check Test Reports Table
create table if not exists public.quality_reports (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  abstract text not null,
  pdf_url text not null,
  batch_number text default '',
  created_at timestamptz not null default now()
);

-- 3. Contact Settings Table (Single Row: id = 1)
create table if not exists public.contact_settings (
  id integer primary key default 1,
  email text not null default 'care@bluefin.in',
  support_email text not null default 'support@bluefinwellness.com',
  phone text not null default '',
  whatsapp text not null default '',
  address text not null default '',
  instagram_url text not null default '',
  facebook_url text not null default '',
  twitter_url text not null default '',
  linkedin_url text not null default '',
  youtube_url text not null default '',
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);

-- Ensure twitter_url exists on already-created tables
alter table public.contact_settings
  add column if not exists twitter_url text not null default '';

-- 3b. Pharmacies Directory Table (State + District + Stock)
create table if not exists public.pharmacies (
  id uuid primary key default gen_random_uuid(),
  state text not null,
  district text not null,
  name text not null,
  phone text not null default '',
  stock text not null default 'Bluefin Omega 3 (1000 mg & 500 mg)',
  created_at timestamptz not null default now()
);

-- Insert default contact row if not exists
insert into public.contact_settings (id, email, support_email)
values (1, 'care@bluefin.in', 'support@bluefinwellness.com')
on conflict (id) do nothing;

-- 4. Grant table permissions & Enable Row Level Security (RLS)
grant usage on schema public to anon, authenticated;
grant select on public.studies, public.quality_reports, public.contact_settings, public.pharmacies to anon, authenticated;
grant insert, update, delete on public.studies, public.quality_reports, public.contact_settings, public.pharmacies to authenticated;

alter table public.studies enable row level security;
alter table public.quality_reports enable row level security;
alter table public.contact_settings enable row level security;
alter table public.pharmacies enable row level security;

-- Public read access for website visitors
drop policy if exists "Public read studies" on public.studies;
create policy "Public read studies" on public.studies
  for select using (true);

drop policy if exists "Public read quality_reports" on public.quality_reports;
create policy "Public read quality_reports" on public.quality_reports
  for select using (true);

drop policy if exists "Public read contact_settings" on public.contact_settings;
create policy "Public read contact_settings" on public.contact_settings
  for select using (true);

drop policy if exists "Public read pharmacies" on public.pharmacies;
create policy "Public read pharmacies" on public.pharmacies
  for select using (true);

-- Authenticated write access for logged-in CMS admins
drop policy if exists "Admin insert studies" on public.studies;
create policy "Admin insert studies" on public.studies
  for insert to authenticated with check (true);
drop policy if exists "Admin update studies" on public.studies;
create policy "Admin update studies" on public.studies
  for update to authenticated using (true) with check (true);
drop policy if exists "Admin delete studies" on public.studies;
create policy "Admin delete studies" on public.studies
  for delete to authenticated using (true);

drop policy if exists "Admin insert quality_reports" on public.quality_reports;
create policy "Admin insert quality_reports" on public.quality_reports
  for insert to authenticated with check (true);
drop policy if exists "Admin update quality_reports" on public.quality_reports;
create policy "Admin update quality_reports" on public.quality_reports
  for update to authenticated using (true) with check (true);
drop policy if exists "Admin delete quality_reports" on public.quality_reports;
create policy "Admin delete quality_reports" on public.quality_reports
  for delete to authenticated using (true);

drop policy if exists "Admin insert contact_settings" on public.contact_settings;
create policy "Admin insert contact_settings" on public.contact_settings
  for insert to authenticated with check (true);
drop policy if exists "Admin update contact_settings" on public.contact_settings;
create policy "Admin update contact_settings" on public.contact_settings
  for update to authenticated using (true) with check (true);

drop policy if exists "Admin insert pharmacies" on public.pharmacies;
create policy "Admin insert pharmacies" on public.pharmacies
  for insert to authenticated with check (true);
drop policy if exists "Admin update pharmacies" on public.pharmacies;
create policy "Admin update pharmacies" on public.pharmacies
  for update to authenticated using (true) with check (true);
drop policy if exists "Admin delete pharmacies" on public.pharmacies;
create policy "Admin delete pharmacies" on public.pharmacies
  for delete to authenticated using (true);

-- 5. Storage Bucket for PDFs (Studies & Quality Reports)
insert into storage.buckets (id, name, public)
values ('cms-documents', 'cms-documents', true)
on conflict (id) do nothing;

drop policy if exists "Public read cms-documents" on storage.objects;
create policy "Public read cms-documents" on storage.objects
  for select using (bucket_id = 'cms-documents');

drop policy if exists "Authenticated upload cms-documents" on storage.objects;
create policy "Authenticated upload cms-documents" on storage.objects
  for insert to authenticated with check (bucket_id = 'cms-documents');

drop policy if exists "Authenticated update cms-documents" on storage.objects;
create policy "Authenticated update cms-documents" on storage.objects
  for update to authenticated using (bucket_id = 'cms-documents');

drop policy if exists "Authenticated delete cms-documents" on storage.objects;
create policy "Authenticated delete cms-documents" on storage.objects
  for delete to authenticated using (bucket_id = 'cms-documents');
