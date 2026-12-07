-- ELENIYAN GADGETS STORE
-- Main database schema

create extension if not exists pgcrypto;

-- =========================================
-- ADMIN PROFILES
-- =========================================

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'customer'
    check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- =========================================
-- PRODUCTS
-- =========================================

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),

  name text not null,
  slug text not null unique,
  brand text not null,
  model text not null,

  category text not null check (
    category in (
      'iPhones',
      'Android Phones',
      'MacBooks',
      'iPads',
      'Phone Accessories',
      'Other Gadgets'
    )
  ),

  description text not null default '',

  condition text not null check (
    condition in (
      'Brand New',
      'UK Used',
      'USA Used',
      'Refurbished'
    )
  ),

  price numeric(14,2) not null check (price >= 0),
  previous_price numeric(14,2)
    check (previous_price is null or previous_price >= 0),

  stock_quantity integer not null default 0
    check (stock_quantity >= 0),

  status text not null default 'Coming Soon' check (
    status in (
      'Available',
      'Out of Stock',
      'Coming Soon'
    )
  ),

  images jsonb not null default '[]'::jsonb,
  specifications jsonb not null default '[]'::jsonb,

  video_url text,

  featured boolean not null default false,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx
on public.products(category);

create index if not exists products_status_idx
on public.products(status);

create index if not exists products_featured_idx
on public.products(featured);

create index if not exists products_created_at_idx
on public.products(created_at desc);

alter table public.products enable row level security;

-- =========================================
-- ADMIN SECURITY FUNCTION
-- =========================================

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- =========================================
-- PROFILE POLICIES
-- =========================================

drop policy if exists "Users can view own profile"
on public.profiles;

create policy "Users can view own profile"
on public.profiles
for select
to authenticated
using (
  id = (select auth.uid())
  or (select public.is_admin())
);

drop policy if exists "Admins can update profiles"
on public.profiles;

create policy "Admins can update profiles"
on public.profiles
for update
to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

-- =========================================
-- PRODUCT POLICIES
-- =========================================

drop policy if exists "Public can view available products"
on public.products;

create policy "Public can view available products"
on public.products
for select
to anon, authenticated
using (
  status = 'Available'
  or (select public.is_admin())
);

drop policy if exists "Admins can insert products"
on public.products;

create policy "Admins can insert products"
on public.products
for insert
to authenticated
with check ((select public.is_admin()));

drop policy if exists "Admins can update products"
on public.products;

create policy "Admins can update products"
on public.products
for update
to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists "Admins can delete products"
on public.products;

create policy "Admins can delete products"
on public.products
for delete
to authenticated
using ((select public.is_admin()));

-- =========================================
-- BUY, SELL AND SWAP ENQUIRIES
-- =========================================

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),

  customer_name text not null,
  phone_number text not null,

  product_id uuid references public.products(id)
    on delete set null,

  product_name text not null,

  enquiry_type text not null check (
    enquiry_type in ('BUY', 'SELL', 'SWAP')
  ),

  message text not null default '',

  status text not null default 'Pending' check (
    status in (
      'Pending',
      'Contacted',
      'Completed',
      'Cancelled'
    )
  ),

  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx
on public.enquiries(created_at desc);

create index if not exists enquiries_status_idx
on public.enquiries(status);

alter table public.enquiries enable row level security;

drop policy if exists "Customers can submit enquiries"
on public.enquiries;

create policy "Customers can submit enquiries"
on public.enquiries
for insert
to anon, authenticated
with check (
  char_length(trim(customer_name)) between 2 and 100
  and char_length(trim(phone_number)) between 7 and 20
  and char_length(trim(product_name)) between 2 and 150
  and char_length(message) <= 3000
);

drop policy if exists "Admins can view enquiries"
on public.enquiries;

create policy "Admins can view enquiries"
on public.enquiries
for select
to authenticated
using ((select public.is_admin()));

drop policy if exists "Admins can update enquiries"
on public.enquiries;

create policy "Admins can update enquiries"
on public.enquiries
for update
to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

-- =========================================
-- PRODUCT IMAGE STORAGE
-- =========================================

insert into storage.buckets (
  id,
  name,
  public
)
values (
  'product-images',
  'product-images',
  true
)
on conflict (id) do nothing;

drop policy if exists "Public can view product images"
on storage.objects;

create policy "Public can view product images"
on storage.objects
for select
to anon, authenticated
using (
  bucket_id = 'product-images'
);

drop policy if exists "Admins can upload product images"
on storage.objects;

create policy "Admins can upload product images"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'product-images'
  and (select public.is_admin())
);

drop policy if exists "Admins can update product images"
on storage.objects;

create policy "Admins can update product images"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'product-images'
  and (select public.is_admin())
)
with check (
  bucket_id = 'product-images'
  and (select public.is_admin())
);

drop policy if exists "Admins can delete product images"
on storage.objects;

create policy "Admins can delete product images"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'product-images'
  and (select public.is_admin())
);
