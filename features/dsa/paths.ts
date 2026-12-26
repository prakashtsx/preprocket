import type { Question } from "./schema";

export const paths = {
  topic: "Topic-wise DSA",
  pattern: "Pattern-wise DSA",
  company: "Company-wise DSA",
};
export type Path = keyof typeof paths;
export const companies = ["TCS","Infosys","Wipro","Accenture"] as const;

export function collections(bank:Question[], topics:readonly string[]) {
  return topics.map(name=>{
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g,"-");
    const questions = bank.flatMap(q=>{
      const membership = q.topics.find(t=>t.name===name);
      return membership ? [{q,order:membership.order}] : [];
    }).sort((a,b)=>a.order-b.order || a.q.id.localeCompare(b.q.id)).map(row=>row.q);
    return {name,questions,slug,href:"/dashboard/dsa/topic/"+slug};
  });
}
