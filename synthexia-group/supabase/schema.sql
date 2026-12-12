-- Synthexia Group starter schema for Supabase PostgreSQL.
-- Apply in Supabase SQL Editor only after creating a project and reviewing this file.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  company text,
  role text not null default 'client' check (role in ('client','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.divisions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  summary text not null default '',
  content jsonb not null default '{}'::jsonb,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  summary text not null default '',
  body text not null default '',
  cover_path text,
  division_slug text references public.divisions(slug) on update cascade on delete set null,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text not null default '',
  body text not null default '',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  division text,
  message text not null,
  status text not null default 'new' check (status in ('new','in_progress','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.job_openings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  division_slug text references public.divisions(slug) on update cascade on delete set null,
  location text,
  employment_type text,
  description text not null default '',
  status text not null default 'draft' check (status in ('draft','published','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.job_openings(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  resume_path text,
  cover_letter text,
  status text not null default 'received' check (status in ('received','reviewing','shortlisted','rejected','hired')),
  created_at timestamptz not null default now()
);

create table if not exists public.client_documents (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references auth.users(id) on delete cascade,
  file_path text not null,
  file_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.site_content (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity text not null,
  entity_id text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'); $$;

-- Automatically create a client profile when an auth user signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), 'client')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.divisions enable row level security;
alter table public.projects enable row level security;
alter table public.news enable row level security;
alter table public.inquiries enable row level security;
alter table public.job_openings enable row level security;
alter table public.applications enable row level security;
alter table public.client_documents enable row level security;
alter table public.site_content enable row level security;
alter table public.audit_logs enable row level security;

create policy "Profiles read own or admin" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "Admins manage profiles" on public.profiles for all using (public.is_admin()) with check (public.is_admin());
create policy "Public read published divisions" on public.divisions for select using (published or public.is_admin());
create policy "Admins manage divisions" on public.divisions for all using (public.is_admin()) with check (public.is_admin());
create policy "Public read published projects" on public.projects for select using (status = 'published' or public.is_admin());
create policy "Admins manage projects" on public.projects for all using (public.is_admin()) with check (public.is_admin());
create policy "Public read published news" on public.news for select using (status = 'published' or public.is_admin());
create policy "Admins manage news" on public.news for all using (public.is_admin()) with check (public.is_admin());
create policy "Public read published jobs" on public.job_openings for select using (status = 'published' or public.is_admin());
create policy "Admins manage jobs" on public.job_openings for all using (public.is_admin()) with check (public.is_admin());
create policy "Public submit inquiries" on public.inquiries for insert with check (true);
create policy "Admins manage inquiries" on public.inquiries for all using (public.is_admin()) with check (public.is_admin());
create policy "Public submit applications" on public.applications for insert with check (true);
create policy "Admins manage applications" on public.applications for all using (public.is_admin()) with check (public.is_admin());
create policy "Clients read own documents" on public.client_documents for select using (auth.uid() = client_id or public.is_admin());
create policy "Admins manage documents" on public.client_documents for all using (public.is_admin()) with check (public.is_admin());
create policy "Public read site content" on public.site_content for select using (true);
create policy "Admins manage site content" on public.site_content for all using (public.is_admin()) with check (public.is_admin());
create policy "Admins read audit logs" on public.audit_logs for select using (public.is_admin());
create policy "Admins write audit logs" on public.audit_logs for insert with check (public.is_admin());

-- IMPORTANT: After creating your Supabase account, promote the founder's verified user
-- to admin using the SQL Editor and the exact auth.users UUID. Never expose service-role keys.
-- update public.profiles set role = 'admin' where id = '<FOUNDER_AUTH_USER_UUID>';

insert into public.divisions (slug,name,summary,sort_order) values
('technology-it-solutions','Technology & IT Solutions','Technology foundations that help ambitious organisations operate, adapt and scale.',1),
('software-web-development','Software & Web Development','Thoughtful digital products, platforms and web experiences built around real business needs.',2),
('ai-automation','Artificial Intelligence & Automation','Practical intelligence and automation designed to make work more connected and effective.',3),
('digital-marketing-branding','Digital Marketing & Branding','Clear brand strategy and digital communication for meaningful market presence.',4),
('cybersecurity','Cybersecurity','Security-minded thinking to help protect digital operations, systems and information.',5),
('cloud-computing','Cloud Computing','Flexible cloud foundations for modern, resilient and connected businesses.',6),
('business-consulting','Business Consulting','Structured thinking that connects business priorities with practical action.',7),
('research-innovation','Research & Innovation','Exploring emerging ideas and turning promising concepts into useful possibilities.',8),
('ecommerce-digital-platforms','E-commerce & Digital Platforms','Digital commerce experiences that connect products, people and opportunities.',9)
on conflict (slug) do nothing;
