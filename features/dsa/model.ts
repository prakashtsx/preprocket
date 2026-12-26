import { companyNames } from "./companies";
import { collections } from "./paths";
import type { Entry, Question, Snapshot } from "./schema";

export const levels = ["Easy", "Medium", "Hard"] as const;
export const empty = {
  completed:false, bookmarked:false, revisit:false, note:"", reviews:0, lastReview:null, revision:0,
};

export function progress(questions: Question[], entries: Map<string, Entry>) {
  const done = questions.filter(q => entries.get(q.id)?.completed).length;
  return {done, total:questions.length, percent:questions.length ? Math.round(100 * done / questions.length) : 0};
}

export function matches(q: Question, entry: Entry | undefined, query: string, difficulty: string, status: string, company = "") {
  if (difficulty && q.difficulty !== difficulty) return false;
  if (company && !companyNames(q.companies).includes(company)) return false;
  if (![q.title, ...q.topics.map(t=>t.name), ...q.patterns].some(value => value.toLowerCase().includes(query.trim().toLowerCase()))) return false;
  switch (status) {
    case "Completed": return !!entry?.completed;
    case "Pending": return !entry?.completed;
    case "Bookmarked": return !!entry?.bookmarked;
    case "To revise": return !!entry?.revisit;
    case "With notes": return !!entry?.note;
    default: return true;
  }
}

// Arithmetic on calendar dates, independent of browser time zone and DST.
export function offsetDay(date: string, offset: number) {
  return new Date(Date.parse(date) + offset * 86400000).toISOString().slice(0,10);
}

export function streaks({today, activity}: Pick<Snapshot,"today"|"activity">) {
  let last = "";
  let run = 0;
  let best = 0;
  for (const day of Object.keys(activity).sort()) {
    if (day > today || !activity[day]) continue;
    run = last === offsetDay(day,-1) ? run + 1 : 1;
    best = Math.max(best, run);
    last = day;
  }
  return {current:last >= offsetDay(today,-1) ? run : 0, best};
}

// The database returns one record per question and an immutable daily series.
// Use canonical IDs for totals even if several collections include the same question.
export function learningStats(data: Snapshot) {
  const entries = new Map(data.entries.map(e=>[e.id,e]));
  return {
    overall:progress(data.questions,entries),
    difficulty:levels.map(level=>({level,...progress(data.questions.filter(q=>q.difficulty===level),entries)})),
    topics:collections(data.questions,data.topics).map(group=>({...group,...progress(group.questions,entries)})),
    daily:data.activity, activeDays:Object.keys(data.activity).length, ...streaks(data),
  };
}
