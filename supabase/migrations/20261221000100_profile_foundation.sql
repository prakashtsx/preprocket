-- Fail on conflicting schemas. Inventory and review any existing objects first.
create schema private;
create schema api;
revoke all on schema private, api from public, anon, authenticated, service_role;
alter default privileges in schema private, api revoke all on tables from anon, authenticated, service_role;
alter default privileges in schema private, api revoke execute on functions from anon, authenticated, service_role;

create table private.profile_access (
  id smallint primary key check (id = 1),
  environment text not null check (environment = 'development'),
  issuer text not null check (issuer ~ '^https://[a-z0-9-]+[.]clerk[.]accounts[.]dev$'),
  verifier bytea not null check (octet_length(verifier) = 32)
);
alter table private.profile_access enable row level security;
alter table private.profile_access force row level security;

create table private.profiles (
  clerk_user_id text collate "C" primary key default (auth.jwt()->>'sub')
    check (length(btrim(clerk_user_id)) > 0),
  display_name text,
  avatar_url text check (avatar_url ~ '^https://[^/?#@[:space:]]+(/[^?#[:space:]]*)?$'),
  identity_updated_at timestamptz,
  username text collate "C" constraint profiles_username_unique unique
    check (username ~ '^[a-z][a-z0-9_]{2,29}$' and left(username,5) <> 'user_'),
  bio text check (length(bio) between 1 and 500),
  location text check (length(location) between 1 and 100),
  institution text check (length(institution) between 1 and 150),
  education text check (length(education) between 1 and 150),
  github_url text check (length(github_url) <= 2048 and github_url ~ '^https://([a-z0-9-]+[.])*github[.]com(:[0-9]+)?/[^[:space:]]*$'),
  linkedin_url text check (length(linkedin_url) <= 2048 and linkedin_url ~ '^https://([a-z0-9-]+[.])*linkedin[.]com(:[0-9]+)?/[^[:space:]]*$'),
  website_url text check (length(website_url) <= 2048 and website_url ~ '^https://[^/@[:space:]]+/[^[:space:]]*$'),
  skills text[] not null default '{}' check (cardinality(skills) <= 20),
  target_companies text[] not null default '{}' check (cardinality(target_companies) <= 10),
  placement_goal text check (length(placement_goal) between 1 and 200),
  time_zone text not null default 'UTC',
  visibility text not null default 'private' check (visibility = 'private'),
  revision integer not null default 1 check (revision > 0),
  created_at timestamptz not null default statement_timestamp(),
  updated_at timestamptz not null default statement_timestamp()
);
alter table private.profiles enable row level security;
alter table private.profiles force row level security;
revoke all on private.profiles, private.profile_access from public, anon, authenticated, service_role;

create function private.check_profile() returns trigger
language plpgsql security invoker set search_path = '' as $fn$
begin
  if new.time_zone <> 'UTC' and (position('/' in new.time_zone) = 0 or
      not exists (select from pg_catalog.pg_timezone_names where name = new.time_zone)) then
    raise check_violation using message = 'Invalid time zone';
  end if;
  if array_ndims(new.skills) > 1 or array_ndims(new.target_companies) > 1 or
    exists (select from unnest(new.skills) v where v is null or length(v) not between 1 and 50 or btrim(v) <> v) or
    exists (select from unnest(new.target_companies) v where v is null or length(v) not between 1 and 100 or btrim(v) <> v) or
    exists (select from unnest(new.skills) v group by lower(v) having count(*) > 1) or
    exists (select from unnest(new.target_companies) v group by lower(v) having count(*) > 1)
  then raise check_violation using message = 'Invalid profile list'; end if;
  if tg_op = 'UPDATE' then
    if new.clerk_user_id is distinct from old.clerk_user_id or new.created_at is distinct from old.created_at then
      raise insufficient_privilege;
    end if;
    new.revision := old.revision;
    new.updated_at := old.updated_at;
    if (to_jsonb(new) - 'identity_updated_at') is distinct from (to_jsonb(old) - 'identity_updated_at') then
      new.revision := old.revision + 1;
      new.updated_at := greatest(clock_timestamp(),old.updated_at + interval '1 microsecond');
    end if;
  end if;
  return new;
end;
$fn$;
revoke all on function private.check_profile() from public, anon, authenticated, service_role;
create trigger check_profile before insert or update on private.profiles
for each row execute function private.check_profile();
