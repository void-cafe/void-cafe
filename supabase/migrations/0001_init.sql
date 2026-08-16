-- ============================================================
-- VOID.CAFE — Database schema + Row Level Security
-- Run this in Supabase SQL Editor (or via `supabase db push`)
-- ============================================================

-- Extensions
create extension if not exists "uuid-ossp";

-- ------------------------------------------------------------
-- TABLES
-- ------------------------------------------------------------

create table if not exists business_settings (
  id int primary key default 1,
  phone text default '0568644083',
  whatsapp text default '966568644083',
  instagram_handle text default '@void.caf3',
  instagram_url text default 'https://www.instagram.com/void.caf3/',
  opening_hours text default 'OPEN 24 HOURS',
  address_label text default 'Jeddah, Saudi Arabia',
  google_maps_url text default '',
  constraint single_row check (id = 1)
);

create table if not exists menu_categories (
  id text primary key,
  key text not null,
  label text not null,
  sort_order int not null default 0
);

create table if not exists menu_items (
  id uuid primary key default uuid_generate_v4(),
  category_id text references menu_categories(id) on delete set null,
  name text not null,
  description text,
  price_label text default 'SAR —',
  image_url text,
  is_available boolean default true,
  is_featured boolean default false,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists offers (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  image_url text,
  start_date date,
  end_date date,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists gallery_images (
  id uuid primary key default uuid_generate_v4(),
  image_url text not null,
  caption text,
  is_featured boolean default false,
  sort_order int default 0
);

create table if not exists website_content (
  key text primary key,
  value text not null default ''
);

create table if not exists reservations (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phone text not null,
  date date not null,
  time time not null,
  guests int not null default 2,
  special_request text,
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled')),
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- ROW LEVEL SECURITY
-- Public visitors: READ ONLY on public content, INSERT ONLY on reservations.
-- Authenticated owner (any row in auth.users, since there is no public
-- sign-up — see README "Create your owner account"): full read/write.
-- ------------------------------------------------------------

alter table business_settings enable row level security;
alter table menu_categories   enable row level security;
alter table menu_items        enable row level security;
alter table offers            enable row level security;
alter table gallery_images    enable row level security;
alter table website_content   enable row level security;
alter table reservations      enable row level security;

-- Public read access to public-facing content
create policy "public read business_settings" on business_settings for select using (true);
create policy "public read menu_categories" on menu_categories for select using (true);
create policy "public read menu_items" on menu_items for select using (true);
create policy "public read offers" on offers for select using (true);
create policy "public read gallery_images" on gallery_images for select using (true);
create policy "public read website_content" on website_content for select using (true);

-- Public visitors may only INSERT a reservation — never read, update, or delete others'
create policy "public insert reservations" on reservations for insert with check (true);

-- Owner (any authenticated user) full access.
-- Because there is no public sign-up flow, the only account that can ever
-- authenticate is the one you create yourself (see README).
create policy "owner full access business_settings" on business_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner full access menu_categories" on menu_categories for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner full access menu_items" on menu_items for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner full access offers" on offers for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner full access gallery_images" on gallery_images for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner full access website_content" on website_content for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner full access reservations" on reservations for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- ------------------------------------------------------------
-- STORAGE (images: menu, offers, gallery, logo)
-- Create the bucket in the Supabase dashboard: Storage → New bucket
-- named "void-media", set to PUBLIC (read). Then run the policies below.
-- ------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('void-media', 'void-media', true)
on conflict (id) do nothing;

create policy "public read void-media" on storage.objects
  for select using (bucket_id = 'void-media');

create policy "owner upload void-media" on storage.objects
  for insert with check (bucket_id = 'void-media' and auth.role() = 'authenticated');

create policy "owner delete void-media" on storage.objects
  for delete using (bucket_id = 'void-media' and auth.role() = 'authenticated');

create policy "owner update void-media" on storage.objects
  for update using (bucket_id = 'void-media' and auth.role() = 'authenticated');
