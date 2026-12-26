-- Question IDs are shared by every preparation path. A Clerk owner may
-- practice before creating a profile. No profile or identity fields are written.
create table private.dsa_progress (
  owner_id text collate "C" not null default (auth.jwt()->>'sub'),
  question_id text references private.dsa_questions,
  completed_at timestamptz,
  bookmarked boolean not null default false,
  revisit boolean not null default false,
  note text not null default '' check (char_length(note) <= 2000),
  revision integer not null default 0 check (revision >= 0),
  primary key (owner_id, question_id)
);
create table private.dsa_reviews (
  owner_id text collate "C" not null default (auth.jwt()->>'sub'),
  question_id text,
  reviewed_on date,
  primary key (owner_id, question_id, reviewed_on),
  foreign key (owner_id, question_id) references private.dsa_progress
);

-- One immutable first completion per owner and question, even after an undo.
create table private.dsa_activity (
  owner_id text collate "C" not null default (auth.jwt()->>'sub'),
  question_id text,
  occurred_at timestamptz not null default statement_timestamp(),
  primary key (owner_id, question_id),
  foreign key (owner_id, question_id) references private.dsa_progress
);
alter table private.dsa_activity enable row level security;
alter table private.dsa_activity force row level security;
revoke all on private.dsa_activity from public, anon, authenticated, service_role;
create policy activity_owner on private.dsa_activity for all to authenticated
  using (owner_id = (select auth.jwt()->>'sub') and (select private.profile_allowed()))
  with check (owner_id = (select auth.jwt()->>'sub') and (select private.profile_allowed()));
grant select, insert (question_id) on private.dsa_activity to authenticated;

alter table private.dsa_progress enable row level security;
alter table private.dsa_progress force row level security;
alter table private.dsa_reviews enable row level security;
alter table private.dsa_reviews force row level security;
revoke all on private.dsa_progress, private.dsa_reviews from public, anon, authenticated, service_role;
create policy progress_owner on private.dsa_progress for all to authenticated
  using (owner_id = (select auth.jwt()->>'sub') and (select private.profile_allowed()))
  with check (owner_id = (select auth.jwt()->>'sub') and (select private.profile_allowed()));
create policy review_owner on private.dsa_reviews for all to authenticated
  using (owner_id = (select auth.jwt()->>'sub') and (select private.profile_allowed()))
  with check (owner_id = (select auth.jwt()->>'sub') and (select private.profile_allowed()));
grant select, insert (question_id), update (completed_at, bookmarked, revisit, note, revision)
  on private.dsa_progress to authenticated;
grant select, insert (question_id, reviewed_on) on private.dsa_reviews to authenticated;

-- The verified server passes a validated change or {} for a read. Calendar
-- days are computed in the owner’s configured zone from immutable timestamps.
create function api.my_dsa(p_change jsonb) returns jsonb
language plpgsql volatile security invoker set search_path = '' set timezone = 'UTC' as $fn$
declare
  subject text := auth.jwt()->>'sub';
  qid text := p_change->>'id';
  zone_name text;
  today date;
begin
  if not private.profile_allowed() then raise insufficient_privilege; end if;
  select p.time_zone into zone_name from private.profiles p where p.clerk_user_id = subject;
  zone_name := coalesce(zone_name, 'UTC');
  today := (statement_timestamp() at time zone zone_name)::date;

  if p_change is distinct from '{}'::jsonb then
    if p_change is null or jsonb_typeof(p_change) <> 'object'
       or not (p_change ?& array['id','revision','completed','bookmarked','note','revisit','reviewed'])
       or p_change - array['id','revision','completed','bookmarked','note','revisit','reviewed'] <> '{}'::jsonb
       or jsonb_typeof(p_change->'note') <> 'string'
       or jsonb_typeof(p_change->'reviewed') <> 'boolean'
       or jsonb_typeof(p_change->'completed') <> 'boolean'
       or jsonb_typeof(p_change->'bookmarked') <> 'boolean'
       or jsonb_typeof(p_change->'revisit') <> 'boolean'
    then raise check_violation; end if;

    insert into private.dsa_progress (question_id) values (qid) on conflict do nothing;
    update private.dsa_progress set
      completed_at = case when (p_change->>'completed')::boolean then coalesce(completed_at,statement_timestamp()) end,
      bookmarked = (p_change->>'bookmarked')::boolean,
      revisit = (p_change->>'revisit')::boolean and not (p_change->>'reviewed')::boolean,
      note = p_change->>'note', revision = revision + 1
    where owner_id = subject and question_id = qid and revision = (p_change->>'revision')::integer;
    if not found then raise exception using errcode='PR001', message='Reload practice progress'; end if;
    if (p_change->>'completed')::boolean then
      insert into private.dsa_activity (question_id) values (qid) on conflict do nothing;
    end if;
    if (p_change->>'reviewed')::boolean then
      insert into private.dsa_reviews (question_id, reviewed_on) values (qid,today) on conflict do nothing;
    end if;
  end if;

  return (
    with progress as (select * from private.dsa_progress where owner_id = subject),
    reviews as (select * from private.dsa_reviews where owner_id = subject),
    days as (
      select (occurred_at at time zone zone_name)::date as day
      from private.dsa_activity where owner_id = subject
    )
    select jsonb_build_object('today',today, 'zone',zone_name,
      'topics',coalesce((select jsonb_agg(name order by display_order) from private.dsa_topics),'[]'::jsonb),
      'questions',coalesce((select jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
        'id',q.id, 'title',q.title, 'variant',nullif(q.variant,''), 'difficulty',q.difficulty, 'leetcode',q.leetcode, 'gfg',q.gfg,
        'topics',(select jsonb_agg(jsonb_build_object('name',m.topic,'order',m.display_order) order by m.topic)
          from private.dsa_question_topics m where m.question_id=q.id),
        'patterns',array(select pattern from private.dsa_question_patterns where question_id=q.id order by pattern),
        'companies',array(select company from private.dsa_question_companies where question_id=q.id order by company)
      )) order by q.id) from private.dsa_questions q),'[]'::jsonb),
      'entries',coalesce((select jsonb_agg(jsonb_build_object(
        'id',p.question_id, 'completed',p.completed_at is not null, 'bookmarked',p.bookmarked,
        'revisit',p.revisit, 'note',p.note, 'revision',p.revision,
        'lastReview',r.last_review, 'reviews',coalesce(r.total,0)))
        from progress p left join (
          select question_id, max(reviewed_on) as last_review, count(*) as total
          from reviews group by question_id
        ) r using (question_id)), '[]'::jsonb),
      'activity',coalesce((select jsonb_object_agg(day,n)
        from (select day,count(*) as n from days group by day) counts), '{}'::jsonb))
  );
end;
$fn$;
revoke all on function api.my_dsa(jsonb) from public, anon, authenticated, service_role;
grant execute on function api.my_dsa(jsonb) to authenticated;
