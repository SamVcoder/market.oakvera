-- Demo requests from the marketing site (market.oakvera), stored in the OakVera
-- Workspace project (oakvera-admin). NOT applied yet: run in the SQL Editor when approved.
--
-- The site uses the publishable key. The anon role can only call submit_demo_request
-- (insert one row); it cannot read, change or delete anything. Workspace owners read the
-- table through the dashboard / service role.

create table if not exists public.demo_requests (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  product     text not null default 'oakvera',
  name        text not null check (char_length(name) between 1 and 120),
  business    text not null check (char_length(business) between 1 and 160),
  email       text not null check (char_length(email) between 3 and 200),
  phone       text check (char_length(phone) <= 40),
  locations   text check (char_length(locations) <= 10),
  message     text check (char_length(message) <= 2000),
  status      text not null default 'new' check (status in ('new', 'contacted', 'won', 'lost'))
);

alter table public.demo_requests enable row level security;
-- No policies: anon/authenticated can't touch the table directly.

create or replace function public.submit_demo_request(
  p_name text, p_business text, p_email text,
  p_phone text default null, p_locations text default null,
  p_message text default null, p_product text default 'oakvera'
) returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Light abuse guard: at most 5 requests per email per day.
  if (select count(*) from public.demo_requests
      where email = lower(p_email) and created_at > now() - interval '1 day') >= 5 then
    return;
  end if;
  insert into public.demo_requests (product, name, business, email, phone, locations, message)
  values (coalesce(nullif(p_product, ''), 'oakvera'), p_name, p_business, lower(p_email),
          nullif(p_phone, ''), nullif(p_locations, ''), nullif(p_message, ''));
end;
$$;

revoke all on function public.submit_demo_request(text, text, text, text, text, text, text) from public;
grant execute on function public.submit_demo_request(text, text, text, text, text, text, text) to anon, authenticated;
