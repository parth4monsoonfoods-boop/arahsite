create table if not exists public.leads (
  id bigint generated always as identity primary key,
  name text not null,
  company text,
  email text not null,
  revenue text,
  goal text,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;

create policy "Anyone can submit an inquiry"
  on public.leads for insert
  to anon, authenticated
  with check (
    char_length(name) between 2 and 100
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    and char_length(message) between 10 and 2000
  );

create policy "Anyone can read submitted inquiries"
  on public.leads for select
  to anon, authenticated
  using (true);

grant insert on table public.leads to anon, authenticated;
grant select on table public.leads to anon, authenticated;

create index if not exists idx_leads_created_at on public.leads (created_at desc);
