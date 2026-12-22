-- Operator review on the approved development database only. Does not read student rows.
begin;
do $test$
begin
  if (select count(*) from pg_class where oid in ('private.profiles'::regclass,
      'private.profile_access'::regclass) and relrowsecurity and relforcerowsecurity) <> 2
    or has_schema_privilege('anon','api','usage')
    or has_schema_privilege('authenticated','private','create')
    or has_table_privilege('authenticated','private.profiles','delete,truncate')
    or has_column_privilege('authenticated','private.profiles','clerk_user_id','update')
    or has_column_privilege('authenticated','private.profiles','visibility','update')
    or has_table_privilege('authenticated','private.profile_access','insert,update,delete')
    or exists (select from pg_roles where rolname in ('anon','authenticated') and (rolsuper or rolbypassrls))
    or exists (select from pg_publication_tables where schemaname in ('api','private'))
    or (select count(*) from pg_proc where pronamespace='api'::regnamespace) <> 3
    or exists (select from pg_proc where pronamespace='api'::regnamespace and
        (prosecdef or has_function_privilege('anon',oid,'execute')
         or not has_function_privilege('authenticated',oid,'execute')))
  then raise exception 'Unexpected profile access'; end if;
end;
$test$;
rollback;
