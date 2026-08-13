-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  display_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);
create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);
create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- FAVOURITES
create table public.favourites (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  set_slug text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, set_slug)
);

alter table public.favourites enable row level security;

create policy "Users can view own favourites." on favourites
  for select using (auth.uid() = user_id);
create policy "Users can insert own favourites." on favourites
  for insert with check (auth.uid() = user_id);
create policy "Users can delete own favourites." on favourites
  for delete using (auth.uid() = user_id);

-- COLLECTIONS
create table public.collections (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.collections enable row level security;

create policy "Users can view own collections." on collections
  for select using (auth.uid() = user_id);
create policy "Users can insert own collections." on collections
  for insert with check (auth.uid() = user_id);
create policy "Users can delete own collections." on collections
  for delete using (auth.uid() = user_id);

-- COLLECTION_SETS
create table public.collection_sets (
  id uuid default uuid_generate_v4() primary key,
  collection_id uuid references public.collections(id) on delete cascade not null,
  set_slug text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(collection_id, set_slug)
);

alter table public.collection_sets enable row level security;

create policy "Users can view own collection sets." on collection_sets
  for select using (
    exists (
      select 1 from collections c
      where c.id = collection_sets.collection_id
      and c.user_id = auth.uid()
    )
  );
create policy "Users can insert own collection sets." on collection_sets
  for insert with check (
    exists (
      select 1 from collections c
      where c.id = collection_sets.collection_id
      and c.user_id = auth.uid()
    )
  );
create policy "Users can delete own collection sets." on collection_sets
  for delete using (
    exists (
      select 1 from collections c
      where c.id = collection_sets.collection_id
      and c.user_id = auth.uid()
    )
  );

-- REMINDERS
create table public.reminders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  schedule_slug text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, schedule_slug)
);

alter table public.reminders enable row level security;

create policy "Users can view own reminders." on reminders
  for select using (auth.uid() = user_id);
create policy "Users can insert own reminders." on reminders
  for insert with check (auth.uid() = user_id);
create policy "Users can delete own reminders." on reminders
  for delete using (auth.uid() = user_id);

-- MEMBERSHIPS
create table public.memberships (
  user_id uuid references public.profiles(id) on delete cascade not null primary key,
  tier text not null default 'free',
  state text not null default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.memberships enable row level security;

create policy "Users can view own membership." on memberships
  for select using (auth.uid() = user_id);

-- MIX SUBMISSIONS
create table public.mix_submissions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete set null,
  name text not null,
  email text not null,
  dj_name text,
  city text not null,
  mix_url text not null,
  genres text[] not null,
  instagram text,
  soundcloud text,
  intro text not null,
  status text not null default 'submitted',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.mix_submissions enable row level security;

create policy "Users can view own submissions." on mix_submissions
  for select using (auth.uid() = user_id);
create policy "Anyone can insert submissions." on mix_submissions
  for insert with check (true);

-- INDEXES
create index idx_favourites_user_id on public.favourites(user_id);
create index idx_collections_user_id on public.collections(user_id);
create index idx_collection_sets_collection_id on public.collection_sets(collection_id);
create index idx_reminders_user_id on public.reminders(user_id);
create index idx_mix_submissions_status on public.mix_submissions(status);
create index idx_mix_submissions_created_at on public.mix_submissions(created_at);
