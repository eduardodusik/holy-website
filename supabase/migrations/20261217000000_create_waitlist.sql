create table public.waitlist (
  email text primary key,
  created_at timestamptz not null default now(),
  constraint waitlist_email_check check (
    email = lower(email)
    and octet_length(email) <= 254
    and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
  )
);

alter table public.waitlist enable row level security;

-- Only the server can submit addresses. Even the API's server role needs no read access.
revoke all on table public.waitlist from public, anon, authenticated, service_role;
grant insert (email) on table public.waitlist to service_role;

create function public.join_waitlist(p_email text) returns void
language sql
security invoker
set search_path = ''
as $$
  insert into public.waitlist (email) values (p_email)
  on conflict do nothing;
$$;

revoke execute on function public.join_waitlist(text) from public, anon, authenticated;
grant execute on function public.join_waitlist(text) to service_role;
