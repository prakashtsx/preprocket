grant usage on schema private to authenticated;
grant select on private.profile_access to authenticated;
create policy read_verifier on private.profile_access for select to authenticated using (id = 1);

create function private.profile_allowed() returns boolean
language sql stable security invoker set search_path = '' as $fn$
  with request as (
    select auth.jwt() as claims,
      nullif(current_setting('request.headers', true),'')::json as headers
  )
  select exists (
    select from private.profile_access a cross join request r
    where a.id = 1 and a.environment = 'development'
      and r.claims->>'role' = 'authenticated'
      and r.claims->>'iss' = a.issuer
      and jsonb_typeof(r.claims->'sub') = 'string' and btrim(r.claims->>'sub') <> ''
      and jsonb_typeof(r.claims->'sid') = 'string' and btrim(r.claims->>'sid') <> ''
      and (select count(*) from json_object_keys(r.headers) k where lower(k) = 'x-preprocket-environment') = 1
      and (select count(*) from json_object_keys(r.headers) k where lower(k) = 'x-preprocket-profile-gate') = 1
      and r.headers->>'x-preprocket-environment' = a.environment
      and r.headers->>'x-preprocket-profile-gate' ~ '^[a-f0-9]{64}$'
      and sha256(convert_to(r.headers->>'x-preprocket-profile-gate','UTF8')) = a.verifier
  );
$fn$;
revoke all on function private.profile_allowed() from public, anon, authenticated, service_role;
grant execute on function private.profile_allowed() to authenticated;
create policy server_required on private.profiles as restrictive for all to authenticated
  using (private.profile_allowed()) with check (private.profile_allowed());
create policy owner_read on private.profiles for select to authenticated
  using (clerk_user_id = (select auth.jwt()->>'sub'));
create policy owner_insert on private.profiles for insert to authenticated
  with check (clerk_user_id = (select auth.jwt()->>'sub') and visibility = 'private');
create policy owner_update on private.profiles for update to authenticated
  using (clerk_user_id = (select auth.jwt()->>'sub'))
  with check (clerk_user_id = (select auth.jwt()->>'sub') and visibility = 'private');

grant select, insert (display_name, avatar_url, identity_updated_at),
  update (display_name, avatar_url, identity_updated_at, username, bio, location, institution,
    education, github_url, linkedin_url, website_url, skills, target_companies, placement_goal, time_zone)
  on private.profiles to authenticated;
