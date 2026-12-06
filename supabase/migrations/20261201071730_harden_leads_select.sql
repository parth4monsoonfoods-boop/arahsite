drop policy if exists "Anyone can read submitted inquiries" on public.leads;

grant select on table public.leads to service_role;
revoke select on table public.leads from anon, authenticated;
