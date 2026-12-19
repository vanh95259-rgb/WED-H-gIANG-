begin;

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
  amount numeric(18,2) not null check (amount > 0),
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

alter table public.profiles
  add column if not exists auth_user_id uuid references auth.users(id) on delete cascade;
alter table public.deposits
  add column if not exists auth_user_id uuid references auth.users(id) on delete cascade;
alter table public.product_orders
  add column if not exists auth_user_id uuid references auth.users(id) on delete cascade;

create unique index if not exists profiles_auth_user_id_uidx
  on public.profiles(auth_user_id) where auth_user_id is not null;

alter table public.profiles enable row level security;
alter table public.deposits enable row level security;
alter table public.product_orders enable row level security;

drop policy if exists "demo public profiles" on public.profiles;
drop policy if exists "demo public deposits" on public.deposits;
drop policy if exists "demo public product orders" on public.product_orders;
drop policy if exists "member_or_admin_read_profiles" on public.profiles;
drop policy if exists "member_or_admin_read_deposits" on public.deposits;
drop policy if exists "member_insert_own_deposits" on public.deposits;
drop policy if exists "member_or_admin_read_product_orders" on public.product_orders;
drop policy if exists "member_insert_own_product_orders" on public.product_orders;
drop policy if exists "admin_update_product_orders" on public.product_orders;

create policy "member_or_admin_read_profiles" on public.profiles
  for select to authenticated
  using (auth_user_id = auth.uid() or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "member_or_admin_read_deposits" on public.deposits
  for select to authenticated
  using (auth_user_id = auth.uid() or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "member_insert_own_deposits" on public.deposits
  for insert to authenticated
  with check (
    auth_user_id = auth.uid()
    and lower(email) = lower(auth.jwt() ->> 'email')
    and status = 'Chờ đối chiếu'
    and amount > 0
    and exists (
      select 1 from public.profiles
      where profiles.auth_user_id = auth.uid()
    )
  );

create policy "member_or_admin_read_product_orders" on public.product_orders
  for select to authenticated
  using (auth_user_id = auth.uid() or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "member_insert_own_product_orders" on public.product_orders
  for insert to authenticated
  with check (
    auth_user_id = auth.uid()
    and lower(email) = lower(auth.jwt() ->> 'email')
    and status = 'Đã gửi demo'
    and price >= 0
    and exists (
      select 1 from public.profiles
      where profiles.auth_user_id = auth.uid()
    )
  );

create policy "admin_update_product_orders" on public.product_orders
  for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

revoke all privileges on table public.profiles, public.deposits, public.product_orders
  from public, anon, authenticated;
grant select on table public.profiles to authenticated;
grant select, insert on table public.deposits to authenticated;
grant select, insert on table public.product_orders to authenticated;
grant update (status) on table public.product_orders to authenticated;

create or replace function public.ensure_member_profile()
returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  user_id uuid := auth.uid();
  user_email text := lower(auth.jwt() ->> 'email');
  user_name text := coalesce(nullif(auth.jwt() -> 'user_metadata' ->> 'name', ''), 'Thành viên');
  result public.profiles;
begin
  if user_id is null then
    raise exception 'Authentication required';
  end if;

  if not exists (
    select 1 from auth.users
    where id = user_id and email_confirmed_at is not null
  ) then
    raise exception 'Email confirmation required';
  end if;

  insert into public.profiles (auth_user_id, email, name)
  values (user_id, user_email, user_name)
  on conflict (email) do update
    set auth_user_id = excluded.auth_user_id,
        name = excluded.name
    where public.profiles.auth_user_id is null
       or public.profiles.auth_user_id = excluded.auth_user_id
  returning * into result;

  if result.auth_user_id is null or result.auth_user_id <> user_id then
    raise exception 'This email is already linked to another account';
  end if;

  update public.deposits
  set auth_user_id = user_id
  where auth_user_id is null and lower(email) = user_email;

  update public.product_orders
  set auth_user_id = user_id
  where auth_user_id is null and lower(email) = user_email;

  return result;
end;
$$;

create or replace function public.admin_review_deposit(p_id text, p_status text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  deposit_row public.deposits;
begin
  if (auth.jwt() -> 'app_metadata' ->> 'role') is distinct from 'admin' then
    raise exception 'Admin access required';
  end if;
  if p_status is null or p_status not in ('Đã xác minh', 'Từ chối') then
    raise exception 'Invalid deposit status';
  end if;

  select * into deposit_row
  from public.deposits
  where id = p_id and status = 'Chờ đối chiếu'
  for update;

  if not found then
    raise exception 'Deposit not found or already reviewed';
  end if;

  update public.deposits set status = p_status where id = p_id;
  if p_status = 'Đã xác minh' then
    update public.profiles
    set balance = balance + deposit_row.amount
    where auth_user_id = deposit_row.auth_user_id;

    if not found then
      raise exception 'Member profile not found';
    end if;
  end if;
end;
$$;

revoke all on function public.ensure_member_profile() from public, anon;
revoke all on function public.admin_review_deposit(text, text) from public, anon;
grant execute on function public.ensure_member_profile() to authenticated;
grant execute on function public.admin_review_deposit(text, text) to authenticated;

commit;
