-- The operator imports approved material via the CLI. No application role can
-- write catalogue rows. No student identity is stored in the catalogue.
create table private.dsa_questions (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(id)<=80),
  title text not null check (length(title) between 1 and 180),
  difficulty text not null check (difficulty in ('Easy','Medium','Hard')),
  variant text not null default '' check (variant in ('','bfs','dfs','morris')),
  leetcode text check (leetcode ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  gfg text check (gfg ~ '^-?[a-z0-9][a-z0-9-]*$'),
  unique (leetcode,variant),
  unique (gfg,variant)
);
create table private.dsa_topics (
  name text primary key,
  display_order integer not null unique check (display_order>0)
);
create table private.dsa_patterns (name text primary key);
create table private.companies (name text primary key);
create table private.dsa_question_topics (
  question_id text references private.dsa_questions,
  topic text references private.dsa_topics,
  display_order integer not null check (display_order>0),
  primary key (question_id, topic)
);
create index dsa_topic_order on private.dsa_question_topics(topic,display_order,question_id);
create table private.dsa_question_patterns (
  question_id text references private.dsa_questions,
  pattern text references private.dsa_patterns,
  primary key (question_id, pattern)
);
create index dsa_pattern_lookup on private.dsa_question_patterns(pattern,question_id);
create table private.dsa_question_companies (
  question_id text references private.dsa_questions,
  company text references private.companies,
  primary key (question_id, company)
);
create index dsa_company_lookup on private.dsa_question_companies(company,question_id);

do $policies$
declare
  relation text;
begin
  foreach relation in array array['dsa_questions','dsa_topics','dsa_patterns','companies',
    'dsa_question_topics','dsa_question_patterns','dsa_question_companies'] loop
    execute format('alter table private.%I enable row level security',relation);
    execute format('alter table private.%I force row level security',relation);
    execute format('revoke all on private.%I from public, anon, authenticated, service_role',relation);
    execute format('grant select on private.%I to authenticated',relation);
    execute format('create policy read_catalog on private.%I for select to authenticated using ((select private.profile_allowed()))',relation);
  end loop;
end;
$policies$;
