-- C4T Hub catalog tables. Run in Supabase SQL Editor once, or via CLI migration.
-- After applying: use Admin "Push seed to Supabase" or seed manually.

create table if not exists public.products (
  id text primary key,
  slug text not null unique,
  course_code text not null default '',
  title text not null default '',
  faculty text not null default 'CB',
  year smallint not null default 1 check (year >= 1 and year <= 4),
  short_desc text not null default '',
  long_desc text not null default '',
  price_single integer not null default 0,
  price_bundle integer not null default 0,
  original_price integer not null default 0,
  lecture_count integer not null default 0,
  exercise_count integer not null default 0,
  notion_master_url text not null default '',
  thumbnail_url text not null default '',
  gallery_urls jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_bestseller boolean not null default false,
  review_count integer not null default 0,
  rating numeric(3, 2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bundles (
  id text primary key,
  slug text not null unique,
  title text not null default '',
  description text not null default '',
  product_slugs jsonb not null default '[]'::jsonb,
  price integer not null default 0,
  original_price integer not null default 0,
  features jsonb not null default '[]'::jsonb,
  is_best_value boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.discounts (
  code text primary key,
  type text not null check (type in ('percent', 'fixed')),
  value integer not null default 0,
  max_uses integer not null default 0,
  used_count integer not null default 0,
  expires_at timestamptz,
  applies_to text not null default 'all'
    check (applies_to in ('all', 'bundles', 'singles')),
  updated_at timestamptz not null default now()
);

create index if not exists products_slug_idx on public.products (slug);
create index if not exists bundles_slug_idx on public.bundles (slug);

alter table public.products enable row level security;
alter table public.bundles enable row level security;
alter table public.discounts enable row level security;

drop policy if exists "Allow public read products" on public.products;
create policy "Allow public read products"
  on public.products for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public read bundles" on public.bundles;
create policy "Allow public read bundles"
  on public.bundles for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public read discounts" on public.discounts;
create policy "Allow public read discounts"
  on public.discounts for select
  to anon, authenticated
  using (true);

-- Writes use SUPABASE_SERVICE_ROLE_KEY (server only); anon has no insert/update/delete.
