-- ============================================================================
-- Phiếu Học Tập Toán 2 – KNTT (100% Miễn phí)
-- Supabase PostgreSQL Migration + Row Level Security (RLS)
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. PROFILES: Hồ sơ giáo viên
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text default '',
  school_name text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. WORKSHEETS: Thư viện phiếu Toán 2 – KNTT trên Đám mây (không giới hạn)
create table if not exists public.worksheets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null default 'Phiếu Học Tập Toán 2 – KNTT',
  lesson_code text not null default 'bai-7',
  folder_name text not null default 'Tuần 1',
  pages_json jsonb not null default '[]'::jsonb,
  meta_json jsonb not null default '{}'::jsonb,
  thumbnail_url text,
  is_public_template boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_worksheets_user_updated on public.worksheets(user_id, updated_at desc);
create index if not exists idx_worksheets_folder on public.worksheets(user_id, folder_name);
create index if not exists idx_worksheets_public on public.worksheets(is_public_template) where is_public_template = true;

-- 3. AI_USAGE_LOGS: Nhật ký sử dụng Trợ lý AI (phục vụ theo dõi kỹ thuật)
create table if not exists public.ai_usage_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  action_type text not null,
  model_used text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_ai_logs_user_created on public.ai_usage_logs(user_id, created_at desc);

-- ============================================================================
-- TRIGGERS
-- ============================================================================
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated on public.profiles;
create trigger trg_profiles_updated before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists trg_worksheets_updated on public.worksheets;
create trigger trg_worksheets_updated before update on public.worksheets
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.worksheets enable row level security;
alter table public.ai_usage_logs enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "worksheets_select_own_or_public" on public.worksheets
  for select using (auth.uid() = user_id or is_public_template = true);

create policy "worksheets_insert_own" on public.worksheets
  for insert with check (auth.uid() = user_id);

create policy "worksheets_update_own" on public.worksheets
  for update using (auth.uid() = user_id);

create policy "worksheets_delete_own" on public.worksheets
  for delete using (auth.uid() = user_id);

create policy "ai_logs_select_own" on public.ai_usage_logs
  for select using (auth.uid() = user_id);
