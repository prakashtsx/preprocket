-- Requires an approved isolated rehearsal before real verifier provisioning.
-- Run as an operator with ON_ERROR_STOP. Never replace an existing verifier.
begin;
do $setup$
begin
  if exists (select from private.profile_access) or exists (select from private.profiles) then
    raise exception 'Requires an empty synthetic rehearsal';
  end if;
  insert into private.profile_access (id,environment,issuer,verifier)
    values (1,'development','https://isolated.clerk.accounts.dev',sha256(convert_to(repeat('a',64),'UTF8')));
end;
$setup$;
set local role authenticated;
do $test$
declare
  claims jsonb := '{"role":"authenticated","iss":"https://isolated.clerk.accounts.dev","sid":"synthetic","sub":"A"}';
  headers jsonb := jsonb_build_object('x-preprocket-environment','development','x-preprocket-profile-gate',repeat('a',64));
  first_profile jsonb;
  saved jsonb;
  version_time timestamptz := '2026-01-01 00:00:00+00';
begin
  perform set_config('request.headers',headers::text,true);
  perform set_config('request.jwt.claims',claims::text,true);
  if not private.profile_allowed() or api.read_my_profile() <> '{"missing":true}'::jsonb then
    raise exception 'Missing positive control';
  end if;
  first_profile := api.ensure_my_profile('Synthetic A',null,version_time);
  if first_profile is distinct from api.ensure_my_profile('Synthetic A',null,version_time)
    or first_profile->>'revision' <> '1' then raise exception 'Repeated initialization changed data'; end if;
  saved := api.update_my_profile(1,'sample_a',null,null,null,null,null,null,null,
    array['SQL'],array['Example'],'Practice','UTC');
  if saved->>'revision' <> '2' or saved->>'created_at' <> first_profile->>'created_at'
    or saved is distinct from api.update_my_profile(2,'sample_a',null,null,null,null,null,null,null,
      array['SQL'],array['Example'],'Practice','UTC')
  then raise exception 'Unexpected revision or timestamp'; end if;
  perform api.ensure_my_profile('Synthetic A',null,version_time + interval '2 days');
  perform api.ensure_my_profile('Older',null,version_time + interval '1 day');
  if api.read_my_profile()->>'display_name' <> 'Synthetic A' or api.read_my_profile()->>'revision' <> '2' then
    raise exception 'Older identity replaced newer version';
  end if;
  begin
    perform api.update_my_profile(1,null,null,null,null,null,null,null,null,'{}','{}',null,'UTC');
    raise exception 'Stale revision accepted';
  exception when sqlstate 'PR001' then null; end;
  begin
    perform api.update_my_profile(2,null,null,null,null,null,null,null,null,array['SQL','sql'],'{}',null,'UTC');
    raise exception 'Duplicate skill accepted';
  exception when check_violation then null; end;
  perform set_config('request.jwt.claims',(claims || '{"sub":"B"}')::text,true);
  if exists (select from private.profiles where clerk_user_id='A') then raise exception 'Foreign read'; end if;
  update private.profiles set bio='foreign' where clerk_user_id='A';
  if found then raise exception 'Foreign write'; end if;
  perform api.ensure_my_profile('Synthetic B',null,version_time);
  begin
    update private.profiles set clerk_user_id='C';
    raise exception 'Owner transfer accepted';
  exception when insufficient_privilege then null; end;
  begin
    delete from private.profiles;
    raise exception 'Deletion accepted';
  exception when insufficient_privilege then null; end;
  begin
    perform api.update_my_profile(1,'sample_a','partial',null,null,null,null,null,null,'{}','{}',null,'UTC');
    raise exception 'Duplicate handle accepted';
  exception when sqlstate 'PR002' then null; end;
  if api.read_my_profile()#>>'{fields,bio}' is not null then raise exception 'Partial change'; end if;
  perform set_config('request.headers',(headers || '{"x-preprocket-environment":"other"}')::text,true);
  if private.profile_allowed() or exists(select from private.profiles) then raise exception 'Wrong environment'; end if;
  perform set_config('request.headers',headers::text,true);
  perform set_config('request.jwt.claims',(claims || '{"iss":"wrong"}')::text,true);
  if private.profile_allowed() then raise exception 'Wrong issuer'; end if;
end;
$test$;
rollback;
