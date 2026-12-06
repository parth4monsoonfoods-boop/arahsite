alter table public.leads
  add constraint leads_company_len check (company is null or char_length(company) <= 150),
  add constraint leads_service_len check (service is null or char_length(service) <= 100),
  add constraint leads_budget_len check (budget is null or char_length(budget) <= 50),
  add constraint leads_email_len check (char_length(email) <= 254);

alter table public.subscribers
  add constraint subscribers_email_len check (char_length(email) <= 254);
