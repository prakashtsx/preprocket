import { z } from "zod";

export const topicNames = [
  "Arrays", "Strings", "Binary Search", "Recursion & Backtracking", "Linked List", "Stacks & Queues",
  "Binary Trees", "Binary Search Trees", "Heaps", "Tries", "Graphs", "Dynamic Programming", "Greedy", "Miscellaneous",
] as const;
const slug = z.string().max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const label = z.string().trim().min(1).max(180).regex(/[\p{L}\p{N}]/u).refine(s=>!s.includes("\0") && s.isWellFormed());
const base = {
  id: slug.max(80), title: label, difficulty: z.enum(["Easy", "Medium", "Hard"]),
  // GFG uses leading and repeated hyphens in some public problem paths.
  leetcode: slug.optional(), gfg: z.string().max(120).regex(/^-?[a-z0-9][a-z0-9-]*$/).optional(),
  variant: z.enum(["bfs","dfs","morris"]).optional(), companies: z.array(label).default([]),
};
const question = z.strictObject({
  ...base, topics:z.array(z.strictObject({name:label,order:z.int().positive()})).min(1),
  patterns:z.array(label),
});
export type Question = z.infer<typeof question>;
const row = z.strictObject({
  ...base, topic:z.enum(topicNames), pattern:label.optional(), order:z.int().positive().optional(),
  day:z.int().positive().optional(), sourceTitle:label.optional(),
});

// A source may list one problem under more than one topic or pattern.
// Conflicting IDs/links require review rather than silently merging variants.
export const questionBank = z.array(row).min(1).max(5000).transform((rows,ctx)=>{
  const byId = new Map<string, Question>();
  const destinations = new Map<string,string>();
  for (const [index,item] of rows.entries()) {
    const {topic,pattern,order,companies,id,title,difficulty,variant} = item;
    const question:Question = byId.get(item.id) ?? {id,title,difficulty,variant,companies:[],topics:[],patterns:[]};
    if (question.title!==item.title || question.difficulty!==item.difficulty || question.variant!==variant)
      ctx.addIssue({code:"custom",path:[index],message:"Conflicting details for "+item.id});
    for (const key of ["leetcode","gfg"] as const) {
      if (!item[key]) continue;
      // The same practice page can support different required algorithms.
      const address = key+"/"+item[key]+"/"+(variant??"");
      const owner = destinations.get(address);
      if ((owner && owner!==item.id) || (question[key] && question[key]!==item[key]))
        ctx.addIssue({code:"custom",path:[index,key],message:"Conflicting practice link for "+item.id+" and "+(owner??item.id)});
      destinations.set(address,item.id);
      question[key] = item[key];
    }
    if (!question.topics.some(t=>t.name===topic)) question.topics.push({name:topic,order:order??index+1});
    if (pattern && !question.patterns.includes(pattern)) question.patterns.push(pattern);
    question.companies = [...new Set([...question.companies,...companies])];
    byId.set(item.id,question);
  }
  return [...byId.values()];
});
const note = z.string().max(2000).refine(s => !s.includes("\0") && s.isWellFormed());
const fields = {
  id: slug.max(80),
  revision: z.int().nonnegative(),
  completed: z.boolean(),
  bookmarked: z.boolean(),
  revisit: z.boolean(),
  note,
};
export const change = z.strictObject({...fields, reviewed: z.boolean()});
export type Change = z.infer<typeof change>;
const entry = z.strictObject({...fields, lastReview: z.iso.date().nullable(), reviews: z.int().nonnegative()});
export const snapshot = z.strictObject({
  topics: z.array(label),
  questions: z.array(question),
  today: z.iso.date(),
  zone: z.string(),
  entries: z.array(entry),
  activity: z.record(z.iso.date(), z.int().positive()),
});
export type Entry = z.infer<typeof entry>;
export type Snapshot = z.infer<typeof snapshot>;
export type Result = {status:"ok"; data:Snapshot} | {status:"denied"|"invalid"|"unavailable"|"stale"};
