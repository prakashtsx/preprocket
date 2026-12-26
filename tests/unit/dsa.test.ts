import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { companyLogo, companyNames } from "@/features/dsa/companies";
import raw from "@/content/dsa/questions.json";
import { change, questionBank, snapshot, topicNames } from "@/features/dsa/schema";
import { learningStats, empty, matches, progress, streaks } from "@/features/dsa/model";

const bank = questionBank.parse(raw);
const q = bank[0];
test("import merges stable identities, identifies incompatible variants and rejects unsafe practice destinations",()=>{
  const first=raw[0];
  for(const row of [{...first,gfg:"../redirect"},{...first,leetcode:"https://example.org"},
    {...first,difficulty:"Impossible"},{...first,id:"a/b"}]) expect(questionBank.safeParse([row]).success).toBe(false);
  expect(questionBank.parse([first,first])).toHaveLength(1);
  expect(questionBank.safeParse([first,{...first,id:"another"}]).success).toBe(false);
  expect(questionBank.safeParse([first,{...first,title:"Another variant"}]).success).toBe(false);
});
test("filters leave the denominator intact",()=>{
  const entry = {...empty,id:q.id,completed:true,bookmarked:true};
  expect(matches(q,entry,"  "+q.patterns[0].toUpperCase()+" ",q.difficulty,"Bookmarked")).toBe(true);
  expect(matches(q,entry,"","","Pending")).toBe(false);
  expect(matches(q,entry,"","","To revise")).toBe(false);
  expect(progress(bank,new Map([[q.id,entry]]))).toEqual({done:1,total:bank.length,percent:Math.round(100/bank.length)});
});
test("streaks bridge leap days and year boundaries, expire after a missed day and ignore future dates",()=>{
  const activity = {"2024-02-28":1,"2024-03-01":1,"2024-02-29":2,"2024-12-31":1,"2025-01-01":4,"2026-01-01":2};
  expect(streaks({today:"2025-01-02",activity})).toEqual({current:2,best:3});
  expect(streaks({today:"2025-01-03",activity})).toEqual({current:0,best:3});
  expect(streaks({today:"2024-03-01",activity})).toEqual({current:3,best:3});
  expect(streaks({today:"2024-03-01",activity:{}})).toEqual({current:0,best:0});
});
test("only bounded private changes and valid server dates are accepted",()=>{
  const value = {id:q.id,revision:0,completed:true,bookmarked:false,note:"ok",revisit:false,reviewed:false};
  expect(change.parse(value)).toEqual(value);
  for (const patch of [{owner_id:"b"},{note:"x".repeat(2001)},{revision:-1},{completed:"true"},{reviewed_on:"2025-01-01"}])
    expect(change.safeParse({...value,...patch}).success).toBe(false);
  expect(snapshot.safeParse({questions:[],topics:[],entries:[],zone:"UTC",today:"2025-01-01",activity:{"2025-02-29":1}}).success).toBe(false);
});
test("all personal tables require owner and server authorization with no elevated RPC",()=>{
  const sql=readFileSync("supabase/migrations/20261225000500_dsa_practice.sql","utf8");
  for (const table of ["dsa_progress","dsa_reviews","dsa_activity"]) {
    expect(sql).toContain("alter table private."+table+" force row level security");
  }
  expect(sql.match(/owner_id = \(select auth.jwt\(\)->>'sub'\) and \(select private.profile_allowed\(\)\)/g)).toHaveLength(6);
  expect(sql).toContain("security invoker");
  expect(sql).not.toMatch(/security definer|grant delete|drop table|alter table private.profiles/i);
});

test("one canonical completion applies across topics without double-counting activity",()=>{
  const questions=questionBank.parse([raw[0],{...raw[0],topic:"Miscellaneous",pattern:"Another pattern",companies:["Test Co"]}]);
  const stats=learningStats({questions,topics:[...topicNames],zone:"UTC",today:"2026-12-25",
    entries:[{id:q.id,...empty,completed:true}],activity:{"2026-12-24":1}});
  expect(stats.overall).toEqual({done:1,total:1,percent:100});
  expect(stats.topics.filter(t=>t.done)).toHaveLength(2);
  expect(stats.difficulty[0].done).toBe(1);
  expect(stats.activeDays).toBe(1);
  expect(stats.current).toBe(1);
  expect(questions[0].patterns).toHaveLength(2);
  expect(matches(questions[0],undefined,"","","","Test Co")).toBe(true);
  expect(matches(questions[0],undefined,"","","","Different")).toBe(false);
});
test("bank is read-only for students, and history survives repeated completions",()=>{
  const bankSql=readFileSync("supabase/migrations/20261225000400_dsa_bank.sql","utf8");
  expect(bankSql).toContain("force row level security");
  expect(bankSql).not.toMatch(/grant (insert|update|delete|all)/i);
  const sql=readFileSync("supabase/migrations/20261225000500_dsa_practice.sql","utf8");
  expect(sql).toContain("insert into private.dsa_activity (question_id) values (qid) on conflict do nothing");
  expect(sql).toContain("occurred_at at time zone zone_name");
});

test("all 34 days retain source order and levels across the 14 topics",()=>{
  expect(raw.map(q=>q.order)).toEqual(Array.from({length:190},(_,i)=>i+1));
  expect(Array.from({length:34},(_,i)=>raw.filter(q=>q.day===i+1).length))
    .toEqual([5,6,5,5,4,6,6,7,5,5,6,6,6,5,5,6,6,6,6,5,5,5,6,5,6,6,7,7,5,6,5,5,6,5]);
  expect(["Easy","Medium","Hard"].map(level=>raw.filter(q=>q.difficulty===level).length)).toEqual([40,115,35]);
  expect([...new Set(raw.map(q=>q.topic))]).toEqual(topicNames);
  expect(bank).toHaveLength(184);
  expect(bank.filter(q=>!q.leetcode&&!q.gfg).map(q=>q.id)).toEqual(["count-inversions-2"]);
  expect(bank.filter(q=>q.gfg==="detect-cycle-in-an-undirected-graph").map(q=>q.variant)).toEqual(["bfs","dfs"]);
  expect(bank.filter(q=>q.leetcode==="binary-tree-inorder-traversal")).toHaveLength(2);
  expect(new Set(bank.flatMap(q=>q.companies)).size).toBe(67);
  expect(bank.flatMap(q=>q.companies).some(name=>name.startsWith("+"))).toBe(false);
});
test("the supplied stock problem shares completion across Arrays and DP and unions only visible tags",()=>{
  const stock=bank.find(q=>q.id==="best-time-to-buy-and-sell-stock")!;
  expect(stock.companies).toEqual(["Salesforce","Media.Net","Walmart","MakeMyTrip","Goldman Sachs","Intuit"]);
  const stats=learningStats({questions:bank,topics:[...topicNames],zone:"UTC",today:"2026-12-25",
    entries:[{...empty,id:stock.id,completed:true}],activity:{"2026-12-25":1}});
  expect(stats.overall.done).toBe(1);
  expect(stats.topics.filter(group=>group.done).map(group=>group.name)).toEqual(["Arrays","Dynamic Programming"]);
  expect(stats.topics.map(group=>group.total)).toEqual([25,11,7,10,12,16,23,15,6,5,26,21,6,5]);
});

test("the DSA bank uses local marks or explicit fallback names", () => {
  const names = companyNames(bank.flatMap(question => question.companies));
  expect(names.filter(name => !companyLogo(name)).sort()).toEqual(["Accolite", "Directi", "Media.Net"]);
  for (const name of names) {
    const path = companyLogo(name);
    if (path) expect(readFileSync("public" + path).length).toBeGreaterThan(0);
  }
  expect(matches({...q, companies:["Facebook"]}, undefined, "", "", "", "Meta")).toBe(true);
});
