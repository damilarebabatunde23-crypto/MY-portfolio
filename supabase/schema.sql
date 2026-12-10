-- =============================================================================
-- PORTFOLIO SUPABASE BACKEND SCHEMA
-- Run this entire script in your Supabase Dashboard -> SQL Editor -> New Query
-- =============================================================================

-- Enable UUID generation (usually enabled by default in Supabase)
create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. PROFILE (Single-row owner profile)
-- -----------------------------------------------------------------------------
create table if not exists public.profile (
  id integer primary key default 1 check (id = 1),
  name text not null default 'Bamigbola Abdulmalik Opeyemi',
  title text default 'Full Stack & Mobile Developer',
  description text,
  location text default 'Lagos, Nigeria',
  email text,
  whatsapp text,
  github text,
  linkedin text,
  twitter text,
  dribbble text,
  instagram text,
  profile_picture text,
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 2. PROJECTS
-- -----------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Web App',
  filter_tag text not null default 'web' check (filter_tag in ('web', 'mobile', 'backend', 'design')),
  icon text not null default '💻',
  color text not null default '#7c3aed',
  description text not null,
  full_description text,
  image_url text,
  tech text[] not null default '{}',
  github_url text,
  demo_url text,
  store_url text,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 3. MOBILE APPS
-- -----------------------------------------------------------------------------
create table if not exists public.mobile_apps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tag text not null default 'Mobile App',
  emoji text not null default '📱',
  color text not null default 'linear-gradient(135deg, #4f46e5, #06b6d4)',
  description text not null,
  features text[] not null default '{}',
  app_store_url text,
  play_store_url text,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 4. SKILLS & SKILL BARS
-- -----------------------------------------------------------------------------
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  icon text not null default '⚡',
  color text not null default '#7c3aed',
  category text default 'general',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.skill_bars (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  pct integer not null check (pct >= 0 and pct <= 100),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 5. SERVICES
-- -----------------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  icon text not null default '💻',
  title text not null,
  description text not null,
  features text[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 6. EXPERIENCES (Timeline: Work, Education, Certifications)
-- -----------------------------------------------------------------------------
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  period text not null,
  role text not null,
  organization text not null,
  type text not null default 'work' check (type in ('work', 'education', 'cert')),
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 7. TESTIMONIALS
-- -----------------------------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  emoji text not null default '👤',
  avatar_url text,
  text text not null,
  stars integer not null default 5 check (stars >= 1 and stars <= 5),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 8. RESUME & CREDENTIAL DOCUMENTS
-- -----------------------------------------------------------------------------
create table if not exists public.resume_docs (
  id uuid primary key default gen_random_uuid(),
  icon text not null default '📄',
  title text not null,
  subtitle text,
  file_url text,
  preview boolean not null default true,
  download boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 9. CONTACT MESSAGES (Submitted by portfolio visitors)
-- -----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) > 0),
  email text not null check (char_length(trim(email)) > 0),
  subject text,
  message text not null check (char_length(trim(message)) > 0),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 10. NEWSLETTER SUBSCRIBERS
-- -----------------------------------------------------------------------------
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(trim(email)) > 0),
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- UPDATED_AT TRIGGER
-- -----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profile_updated_at on public.profile;
create trigger set_profile_updated_at
  before update on public.profile
  for each row execute function public.handle_updated_at();

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
  before update on public.projects
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS)
-- IMPORTANT: In Supabase Dashboard -> Authentication -> Providers -> Email,
-- disable "Allow new users to sign up" after creating your own admin user so
-- only you can sign in as an authenticated admin.
-- -----------------------------------------------------------------------------
alter table public.profile enable row level security;
alter table public.projects enable row level security;
alter table public.mobile_apps enable row level security;
alter table public.skills enable row level security;
alter table public.skill_bars enable row level security;
alter table public.services enable row level security;
alter table public.experiences enable row level security;
alter table public.testimonials enable row level security;
alter table public.resume_docs enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public read access for portfolio content
drop policy if exists "Public can read profile" on public.profile;
create policy "Public can read profile"
  on public.profile for select
  using (true);

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select
  using (published = true or auth.role() = 'authenticated');

drop policy if exists "Public can read published mobile_apps" on public.mobile_apps;
create policy "Public can read published mobile_apps"
  on public.mobile_apps for select
  using (published = true or auth.role() = 'authenticated');

drop policy if exists "Public can read skills" on public.skills;
create policy "Public can read skills"
  on public.skills for select
  using (true);

drop policy if exists "Public can read skill_bars" on public.skill_bars;
create policy "Public can read skill_bars"
  on public.skill_bars for select
  using (true);

drop policy if exists "Public can read services" on public.services;
create policy "Public can read services"
  on public.services for select
  using (true);

drop policy if exists "Public can read experiences" on public.experiences;
create policy "Public can read experiences"
  on public.experiences for select
  using (true);

drop policy if exists "Public can read testimonials" on public.testimonials;
create policy "Public can read testimonials"
  on public.testimonials for select
  using (true);

drop policy if exists "Public can read resume_docs" on public.resume_docs;
create policy "Public can read resume_docs"
  on public.resume_docs for select
  using (true);

-- Authenticated admin full write access for portfolio content
drop policy if exists "Admin can manage profile" on public.profile;
create policy "Admin can manage profile"
  on public.profile for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin can manage projects" on public.projects;
create policy "Admin can manage projects"
  on public.projects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin can manage mobile_apps" on public.mobile_apps;
create policy "Admin can manage mobile_apps"
  on public.mobile_apps for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin can manage skills" on public.skills;
create policy "Admin can manage skills"
  on public.skills for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin can manage skill_bars" on public.skill_bars;
create policy "Admin can manage skill_bars"
  on public.skill_bars for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin can manage services" on public.services;
create policy "Admin can manage services"
  on public.services for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin can manage experiences" on public.experiences;
create policy "Admin can manage experiences"
  on public.experiences for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin can manage testimonials" on public.testimonials;
create policy "Admin can manage testimonials"
  on public.testimonials for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin can manage resume_docs" on public.resume_docs;
create policy "Admin can manage resume_docs"
  on public.resume_docs for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Contact messages: anyone can submit, only admin can read/update/delete
drop policy if exists "Anyone can submit contact messages" on public.contact_messages;
create policy "Anyone can submit contact messages"
  on public.contact_messages for insert
  with check (true);

drop policy if exists "Admin can view and manage contact messages" on public.contact_messages;
create policy "Admin can view and manage contact messages"
  on public.contact_messages for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Newsletter: anyone can subscribe, only admin can view/delete
drop policy if exists "Anyone can subscribe to newsletter" on public.newsletter_subscribers;
create policy "Anyone can subscribe to newsletter"
  on public.newsletter_subscribers for insert
  with check (true);

drop policy if exists "Admin can view and manage subscribers" on public.newsletter_subscribers;
create policy "Admin can view and manage subscribers"
  on public.newsletter_subscribers for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- -----------------------------------------------------------------------------
-- STORAGE BUCKET FOR PORTFOLIO ASSETS (Images, Avatars, Resume PDFs)
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public can view portfolio assets" on storage.objects;
create policy "Public can view portfolio assets"
  on storage.objects for select
  using (bucket_id = 'portfolio-assets');

drop policy if exists "Admin can upload portfolio assets" on storage.objects;
create policy "Admin can upload portfolio assets"
  on storage.objects for insert
  with check (bucket_id = 'portfolio-assets' and auth.role() = 'authenticated');

drop policy if exists "Admin can update portfolio assets" on storage.objects;
create policy "Admin can update portfolio assets"
  on storage.objects for update
  using (bucket_id = 'portfolio-assets' and auth.role() = 'authenticated');

drop policy if exists "Admin can delete portfolio assets" on storage.objects;
create policy "Admin can delete portfolio assets"
  on storage.objects for delete
  using (bucket_id = 'portfolio-assets' and auth.role() = 'authenticated');
