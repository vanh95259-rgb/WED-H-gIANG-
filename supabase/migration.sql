create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text not null,
  vip integer not null default 2,
  balance numeric(18,2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.deposits (
  id text primary key,
  email text not null,
  amount numeric(18,2) not null,
  status text not null default 'Chờ đối chiếu',
  time text,
  created_at timestamptz not null default now()
);

create table if not exists public.product_orders (
  id text primary key,
  email text not null,
  product_id text,
  product_name text not null,
  price numeric(18,2) not null default 0,
  status text not null default 'Đã gửi demo',
  submitted_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.deposits enable row level security;
alter table public.product_orders enable row level security;

drop policy if exists "demo public profiles" on public.profiles;
create policy "demo public profiles" on public.profiles
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "demo public deposits" on public.deposits;
create policy "demo public deposits" on public.deposits
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "demo public product orders" on public.product_orders;
create policy "demo public product orders" on public.product_orders
  for all to anon, authenticated using (true) with check (true);
