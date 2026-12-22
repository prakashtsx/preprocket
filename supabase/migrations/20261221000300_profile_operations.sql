create function private.project_profile(p private.profiles) returns jsonb
language sql stable strict security invoker set search_path = '' as $fn$
  select jsonb_build_object(
    'fields', jsonb_build_object(
      'username',p.username, 'bio',p.bio, 'location',p.location,
      'institution',p.institution, 'education',p.education,
      'github_url',p.github_url, 'linkedin_url',p.linkedin_url, 'website_url',p.website_url,
      'skills',p.skills, 'target_companies',p.target_companies,
      'placement_goal',p.placement_goal, 'time_zone',p.time_zone),
    'display_name',p.display_name, 'avatar_url',p.avatar_url,
    'identity_updated_at',p.identity_updated_at, 'revision',p.revision,
    'created_at',p.created_at, 'updated_at',p.updated_at);
$fn$;

create function api.read_my_profile() returns jsonb
language plpgsql stable security invoker set search_path = '' set timezone = 'UTC' as $fn$
begin
  if not private.profile_allowed() then raise insufficient_privilege; end if;
  return coalesce((select private.project_profile(p) from private.profiles p
          where p.clerk_user_id = auth.jwt()->>'sub'),jsonb_build_object('missing',true));
end;
$fn$;

create function api.ensure_my_profile(
  p_display_name text, p_avatar_url text, p_identity_updated_at timestamptz
) returns jsonb
language plpgsql volatile security invoker set search_path = '' set timezone = 'UTC' as $fn$
declare
  current_profile private.profiles%rowtype;
begin
  if not private.profile_allowed() then raise insufficient_privilege; end if;
  if p_identity_updated_at is null then raise check_violation; end if;
  insert into private.profiles (display_name,avatar_url,identity_updated_at)
    values (p_display_name,p_avatar_url,p_identity_updated_at)
    on conflict (clerk_user_id) do nothing;
  -- Use a new statement snapshot after a concurrent insert commits.
  select * into strict current_profile from private.profiles
    where clerk_user_id = auth.jwt()->>'sub' for update;
  if current_profile.identity_updated_at is null or current_profile.identity_updated_at < p_identity_updated_at then
    update private.profiles set display_name = p_display_name, avatar_url = p_avatar_url,
      identity_updated_at = p_identity_updated_at
      where clerk_user_id = auth.jwt()->>'sub' returning * into strict current_profile;
  elsif current_profile.identity_updated_at = p_identity_updated_at and
    (current_profile.display_name is distinct from p_display_name or current_profile.avatar_url is distinct from p_avatar_url) then
    raise exception using errcode='PR003',message='Identity refresh required';
  end if;
  return private.project_profile(current_profile);
end;
$fn$;

create function api.update_my_profile(
  p_revision integer, p_username text, p_bio text, p_location text,
  p_institution text, p_education text, p_github_url text, p_linkedin_url text,
  p_website_url text, p_skills text[], p_target_companies text[], p_placement_goal text, p_time_zone text
) returns jsonb
language plpgsql volatile security invoker set search_path = '' set timezone = 'UTC' as $fn$
declare
  current_profile private.profiles%rowtype;
  violation text;
begin
  if not private.profile_allowed() then raise insufficient_privilege; end if;
  select * into current_profile from private.profiles where clerk_user_id = auth.jwt()->>'sub' for update;
  if not found or current_profile.revision is distinct from p_revision then
    raise exception using errcode='PR001',message='Reload profile';
  end if;
  if row(current_profile.username,current_profile.bio,current_profile.location,current_profile.institution,
         current_profile.education,current_profile.github_url,current_profile.linkedin_url,current_profile.website_url,
         current_profile.skills,current_profile.target_companies,current_profile.placement_goal,current_profile.time_zone)
     is distinct from row(p_username,p_bio,p_location,p_institution,p_education,p_github_url,p_linkedin_url,
         p_website_url,p_skills,p_target_companies,p_placement_goal,p_time_zone) then
    update private.profiles set username=p_username,bio=p_bio,location=p_location,
      institution=p_institution,education=p_education,github_url=p_github_url,linkedin_url=p_linkedin_url,
      website_url=p_website_url,skills=p_skills,target_companies=p_target_companies,
      placement_goal=p_placement_goal,time_zone=p_time_zone
      where clerk_user_id = auth.jwt()->>'sub' and revision = p_revision
      returning * into strict current_profile;
  end if;
  return private.project_profile(current_profile);
exception when unique_violation then
  get stacked diagnostics violation = constraint_name;
  if violation = 'profiles_username_unique' then
    raise exception using errcode='PR002',message='Username unavailable';
  end if;
  raise;
end;
$fn$;

revoke all on function private.project_profile(private.profiles) from public, anon, authenticated, service_role;
grant execute on function private.project_profile(private.profiles) to authenticated;
revoke all on all functions in schema api from public, anon, authenticated, service_role;
grant usage on schema api to authenticated;
grant execute on function api.read_my_profile(),
  api.ensure_my_profile(text,text,timestamptz),
  api.update_my_profile(integer,text,text,text,text,text,text,text,text,text[],text[],text,text)
  to authenticated;
