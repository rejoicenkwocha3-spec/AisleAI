-- AisleAI schema. Run once in Supabase Dashboard > SQL Editor.
-- All objects are prefixed "aisle_" so they never collide with other apps sharing this project.
create table if not exists public.aisle_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  credits integer not null default 10,
  created_at timestamptz not null default now()
);
create table if not exists public.aisle_products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  title text not null, description text default '', category text default '', price numeric,
  attributes jsonb not null default '{}'::jsonb, created_at timestamptz not null default now()
);
create table if not exists public.aisle_audits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  kind text not null default 'search', queries jsonb not null, result jsonb not null, summary text,
  created_at timestamptz not null default now()
);
create table if not exists public.aisle_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('starter','growth','scale')),
  status text not null default 'active' check (status in ('pending','active','cancelled')),
  payment_ref text, activated_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.aisle_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  action text not null, credits integer not null, created_at timestamptz not null default now()
);
alter table public.aisle_profiles enable row level security;
alter table public.aisle_products enable row level security;
alter table public.aisle_audits enable row level security;
alter table public.aisle_subscriptions enable row level security;
alter table public.aisle_usage_events enable row level security;
drop policy if exists "aisle own profile read" on public.aisle_profiles;
create policy "aisle own profile read" on public.aisle_profiles for select using (auth.uid() = id);
-- Profile edits (name/company) go through this function so plan/credits can never be self-edited
create or replace function public.aisle_update_profile(p_name text, p_company text) returns void language sql security definer set search_path = public as $$
  update public.aisle_profiles set full_name = p_name, company = p_company where id = auth.uid();
$$;
grant execute on function public.aisle_update_profile(text, text) to authenticated;
drop policy if exists "aisle own products" on public.aisle_products;
create policy "aisle own products" on public.aisle_products for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "aisle own audits" on public.aisle_audits;
create policy "aisle own audits" on public.aisle_audits for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "aisle own subs read" on public.aisle_subscriptions;
create policy "aisle own subs read" on public.aisle_subscriptions for select using (auth.uid() = user_id);
drop policy if exists "aisle own usage read" on public.aisle_usage_events;
create policy "aisle own usage read" on public.aisle_usage_events for select using (auth.uid() = user_id);

-- New user -> AisleAI profile with 10 free credits. Never blocks signup if it fails.
create or replace function public.aisle_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  begin
    insert into public.aisle_profiles (id, email, full_name) values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name','')) on conflict do nothing;
  exception when others then null;
  end;
  return new;
end $$;
drop trigger if exists aisle_on_auth_user_created on auth.users;
create trigger aisle_on_auth_user_created after insert on auth.users for each row execute function public.aisle_handle_new_user();
-- Backfill profiles for users that signed up before this migration
insert into public.aisle_profiles (id, email, full_name)
select id, email, coalesce(raw_user_meta_data->>'full_name','') from auth.users on conflict do nothing;

-- Ensure a profile exists for the caller (covers users created before the trigger)
create or replace function public.aisle_ensure_profile() returns void language sql security definer set search_path = public as $$
  insert into public.aisle_profiles (id, email) select id, email from auth.users where id = auth.uid() on conflict do nothing;
$$;
grant execute on function public.aisle_ensure_profile() to authenticated;

-- Atomic credit spend against the caller's own balance
create or replace function public.aisle_consume_credits(n integer, action text) returns integer language plpgsql security definer set search_path = public as $$
declare left_ integer;
begin
  update public.aisle_profiles set credits = credits - n where id = auth.uid() and credits >= n returning credits into left_;
  if left_ is null then raise exception 'insufficient_credits'; end if;
  insert into public.aisle_usage_events (user_id, action, credits) values (auth.uid(), action, n);
  return left_;
end $$;
grant execute on function public.aisle_consume_credits(integer, text) to authenticated;

-- Plan activation: server-only (service role) after verified payment. Not callable by clients.
create or replace function public.aisle_activate_plan(p_email text, p_plan text, p_ref text) returns void language plpgsql security definer set search_path = public as $$
declare uid uuid; cr integer;
begin
  select id into uid from public.aisle_profiles where lower(email) = lower(p_email);
  if uid is null then raise exception 'no_such_user'; end if;
  cr := case p_plan when 'starter' then 50 when 'growth' then 150 when 'scale' then 500 end;
  update public.aisle_profiles set plan = p_plan, credits = credits + cr where id = uid;
  insert into public.aisle_subscriptions (user_id, plan, status, payment_ref, activated_at) values (uid, p_plan, 'active', p_ref, now());
end $$;
revoke execute on function public.aisle_activate_plan(text, text, text) from public, anon, authenticated;
