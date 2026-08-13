-- 1. Profiles Table
CREATE TABLE public.profiles (
  id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  avatar_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT profiles_pkey PRIMARY KEY (id)
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone."
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own profile."
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile."
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);


-- 2. Favourites Table
CREATE TABLE public.favourites (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  set_slug text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT favourites_pkey PRIMARY KEY (id),
  CONSTRAINT favourites_user_set_unique UNIQUE (user_id, set_slug)
);

ALTER TABLE public.favourites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own favourites."
  ON public.favourites FOR ALL
  USING (auth.uid() = user_id);


-- 3. Collections Table
CREATE TABLE public.collections (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT collections_pkey PRIMARY KEY (id)
);

ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own collections."
  ON public.collections FOR ALL
  USING (auth.uid() = user_id);


-- 4. Collection Sets Table (Many-to-Many)
CREATE TABLE public.collection_sets (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  collection_id uuid NOT NULL REFERENCES public.collections(id) ON DELETE CASCADE,
  set_slug text NOT NULL,
  "order" integer DEFAULT 0 NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT collection_sets_pkey PRIMARY KEY (id),
  CONSTRAINT collection_sets_unique UNIQUE (collection_id, set_slug)
);

ALTER TABLE public.collection_sets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage sets in their own collections."
  ON public.collection_sets FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.collections
      WHERE collections.id = collection_sets.collection_id
      AND collections.user_id = auth.uid()
    )
  );


-- 5. Reminders Table
CREATE TABLE public.reminders (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  schedule_id text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT reminders_pkey PRIMARY KEY (id),
  CONSTRAINT reminders_user_schedule_unique UNIQUE (user_id, schedule_id)
);

ALTER TABLE public.reminders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own reminders."
  ON public.reminders FOR ALL
  USING (auth.uid() = user_id);


-- 6. Memberships Table
CREATE TABLE public.memberships (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tier text DEFAULT 'FREE'::text NOT NULL,
  status text DEFAULT 'active'::text NOT NULL,
  provider text,
  provider_customer_id text,
  provider_subscription_id text,
  current_period_end timestamp with time zone,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT memberships_pkey PRIMARY KEY (id),
  CONSTRAINT memberships_user_unique UNIQUE (user_id)
);

ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own membership."
  ON public.memberships FOR SELECT
  USING (auth.uid() = user_id);
-- Insert/Update should ideally be managed by service_role (webhooks)


-- 7. Mix Submissions Table
CREATE TABLE public.mix_submissions (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL, -- optional
  name text NOT NULL,
  email text NOT NULL,
  dj_name text NOT NULL,
  city text NOT NULL,
  mix_url text NOT NULL,
  genres text[] NOT NULL,
  socials jsonb,
  intro text,
  status text DEFAULT 'submitted'::text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT mix_submissions_pkey PRIMARY KEY (id)
);

-- For submissions, public cannot view, authenticated users can view their own,
-- and admins (using service_role key server-side) can view all.
ALTER TABLE public.mix_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own submissions."
  ON public.mix_submissions FOR SELECT
  USING (auth.uid() = user_id);
