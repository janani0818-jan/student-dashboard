-- supabase/migrations/001_create_courses.sql
-- Run this in your Supabase SQL editor or as a migration

create extension if not exists "pgcrypto";

create table if not exists public.courses (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  progress    integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name   text not null default 'BookOpen',
  created_at  timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.courses enable row level security;

-- Allow public read access
create policy "Courses are publicly readable"
  on public.courses
  for select
  using (true);

-- Seed data
insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns',  78, 'Rocket'),
  ('Motion Design Systems',    45, 'Sparkles'),
  ('Fullstack TypeScript',     62, 'Code2'),
  ('Next.js Performance',      30, 'Zap');
