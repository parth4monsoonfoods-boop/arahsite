alter table public.leads add column if not exists service text;
alter table public.leads add column if not exists budget text;

create table if not exists public.subscribers (
  id bigint generated always as identity primary key,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.subscribers enable row level security;

create policy "Anyone can subscribe with a valid email"
  on public.subscribers for insert
  to anon, authenticated
  with check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');

grant insert on table public.subscribers to anon, authenticated;
