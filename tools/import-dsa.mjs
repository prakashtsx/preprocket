import { spawnSync } from "node:child_process";
import { readFile, writeFile, mkdtemp } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { questionBank, topicNames } from "../features/dsa/schema.ts";

const options = process.argv.slice(2);
const apply = options.includes("--apply");
const files = options.filter(x=>x!=="--apply");
if (files.length>1 || files[0]?.startsWith("-")) throw new Error("Expected [questions.json] [--apply]");
const raw = JSON.parse(await readFile(files[0] ?? new URL("../content/dsa/questions.json",import.meta.url),"utf8"));
const questions = questionBank.parse(raw);
const unresolved = questions.filter(q=>!q.leetcode && !q.gfg).map(q=>q.id);
const titles = new Map();
for (const q of questions) {
  const key = q.title.toLowerCase().replace(/\s+/g," ");
  titles.set(key,[...(titles.get(key)??[]),q.id]);
}
console.log({rows:raw.length, canonical:questions.length, merged:raw.length-questions.length,
  repeatedIds:[...new Set(raw.map(q=>q.id).filter((id,i,all)=>all.indexOf(id)!==i))],
  companies:new Set(questions.flatMap(q=>q.companies)).size,
  resolved:questions.length-unresolved.length,reviewTitles:[...titles.values()].filter(ids=>ids.length>1), unresolved});

if (apply) {
  // One transactional statement. Encode content as data, never SQL fragments.
  const payload = Buffer.from(JSON.stringify({topics:topicNames,questions})).toString("base64");
  const sql = `do $bank$
  declare
    payload jsonb := convert_from(decode('${payload}','base64'),'UTF8')::jsonb;
    q jsonb;
  begin
    if not exists (select 1 from private.profile_access where id=1 and environment='development') then
      raise exception 'Development verifier required';
    end if;
    insert into private.dsa_topics (name,display_order)
      select value,ordinality from jsonb_array_elements_text(payload->'topics') with ordinality
      on conflict (name) do update set display_order=excluded.display_order;
    for q in select value from jsonb_array_elements(payload->'questions') loop
      insert into private.dsa_questions (id,title,difficulty,variant,leetcode,gfg)
        values(q->>'id',q->>'title',q->>'difficulty',coalesce(q->>'variant',''),q->>'leetcode',q->>'gfg')
        on conflict (id) do update set title=excluded.title,difficulty=excluded.difficulty,variant=excluded.variant,
          leetcode=coalesce(excluded.leetcode,dsa_questions.leetcode),gfg=coalesce(excluded.gfg,dsa_questions.gfg);
      insert into private.dsa_question_topics (question_id,topic,display_order)
        select q->>'id',value->>'name',(value->>'order')::integer from jsonb_array_elements(q->'topics')
        on conflict (question_id,topic) do update set display_order=excluded.display_order;
      insert into private.dsa_patterns select value from jsonb_array_elements_text(q->'patterns') on conflict do nothing;
      insert into private.dsa_question_patterns select q->>'id',value from jsonb_array_elements_text(q->'patterns') on conflict do nothing;
      insert into private.companies select value from jsonb_array_elements_text(q->'companies') on conflict do nothing;
      insert into private.dsa_question_companies select q->>'id',value from jsonb_array_elements_text(q->'companies') on conflict do nothing;
    end loop;
  end;
  $bank$;`;
  const file = join(await mkdtemp(join(tmpdir(),"dsa-import-")),"import.sql");
  await writeFile(file, sql, {mode:0o600});
  const result = spawnSync("pnpm",["exec","supabase","db","query","--remote=cnpohqjrcsawcsgrwskv","--file",file,"--yes"],
    {stdio:"inherit",shell:false});
  if (result.status!==0) throw new Error("Import failed. Check migration history and CLI authentication.");
}
