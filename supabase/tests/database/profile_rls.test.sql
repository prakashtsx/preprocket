-- Approved synthetic data only. Use a single transaction, never persist test settings.
begin;
set local role authenticated;
select set_config('request.jwt.claims','{}',true) is not null;
select set_config('request.headers','{}',true) is not null;
do $test$
begin
  if private.profile_allowed() or exists(select from private.profiles) then
    raise exception 'Unexpected access without credentials';
  end if;
  begin
    perform api.read_my_profile();
    raise exception 'Missing gate was treated as an empty read';
  exception when insufficient_privilege then null;
  end;
end;
$test$;
rollback;
