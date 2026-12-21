import { History, BookOpen, Braces, Brain, Calculator, ClipboardList, Cpu, Database, Flame } from "lucide-react";
import { subjects, type MockAttempt, type StudyEvent, type Subject } from "./model";

export function ratio(part:number,total:number) {
  return total > 0 ? `${Math.round(100*part/total)}%` : undefined;
}
export function improvement(attempts:readonly MockAttempt[]) {
  const [latest,...past]=[...attempts].sort((a,b)=>Date.parse(b.completedAt)-Date.parse(a.completedAt));
  if (!latest) return;
  const previous=past.find(a=>a.id!==latest.id && a.owner===latest.owner && a.group===latest.group &&
    a.scale===latest.scale && a.unit===latest.unit);
  if(previous) return latest.score-previous.score;
}

// Inputs are student-local calendar dates. UTC arithmetic avoids DST offsets.
function day(date:string,offset:number){
  const value=new Date(date);
  value.setUTCDate(value.getUTCDate()+offset);
  return value.toISOString().slice(0,10);
}
export function activity(events:readonly StudyEvent[],today:string,complete=true){
  const counts=new Map<string,number>();
  const recent=[...new Map(events.map(e=>[e.id,e])).values()]
    .sort((a,b)=>Date.parse(b.instant)-Date.parse(a.instant));
  for(const event of recent) counts.set(event.date,(counts.get(event.date)??0)+1);
  let cursor=counts.has(today)?today:day(today,-1);
  let streak=0;
  while(counts.has(cursor)){
    streak++;
    cursor=day(cursor,-1);
  }
  return {counts,recent,streak:complete ? streak : undefined};
}

export function Activity({history}: {history?: {events: readonly StudyEvent[]; today: string; complete: boolean}}) {
  const summary = history && activity(history.events, history.today, history.complete);
  const dates = history ? Array.from({length: 119}, (_,i) => day(history.today,i-118)) : [];
  return (
    <section className="min-w-0 rounded-xl border bg-card p-5 md:max-xl:grid md:max-xl:grid-cols-2 md:max-xl:items-center md:max-xl:gap-x-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold tracking-[-.035em]">Study activity</h2>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Flame aria-hidden className="size-4 text-amber-700 dark:text-amber-400" />
            {summary?.streak === undefined
              ? <>Streak <span aria-hidden>—</span><span className="sr-only">unavailable</span></>
              : `${summary.streak} ${summary.streak === 1 ? "day" : "days"} in a row`}
          </span>
        </div>
        <div aria-hidden className="my-4 grid grid-flow-col grid-cols-[repeat(17,minmax(0,1fr))] grid-rows-7 gap-1 md:max-xl:mb-0">
          {Array.from({length:119}, (_,i) => {
            const count = summary?.counts.get(dates[i]);
            const color = count ? count > 2 ? "bg-teal-700 dark:bg-teal-300" : "bg-teal-600/60"
              : history?.complete ? "bg-muted" : history ? "border border-dashed bg-background" : "bg-muted";
            return <span key={i} className={`aspect-square max-h-3.5 rounded-[3px] ${color}`} />;
          })}
        </div>
      </div>
      <div>
        {history && summary ? (
          <>
            <p className="text-xs leading-5 text-muted-foreground">{dates[0]} – {history.today} · Dashed unknown, pale none, medium 1–2, solid 3+</p>
            <details className="mt-3 text-[13px]">
              <summary className="cursor-pointer">Daily totals</summary>
              {dates.map(date => <p key={date}>{date} · {summary.counts.get(date) ?? (history.complete ? 0 : "Unknown")}</p>)}
            </details>
          </>
        ) : (
          <p className="text-[13px] leading-5 text-muted-foreground">
            Practice in any subject will count toward one daily streak.
          </p>
        )}
        <div className="mt-4 border-t pt-4 text-[13px] leading-5">
          <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold"><History className="size-4 text-muted-foreground" aria-hidden/> Recent activity</h3>
          {summary?.recent.length
            ? summary.recent.slice(0,3).map(e => <p key={e.id}>{e.label} · {e.date}</p>)
            : <p className="text-muted-foreground">No recorded sessions yet.</p>}
        </div>
      </div>
    </section>
  );
}

const guides = {
  DSA:[Braces,"Find a pair with a target sum using a hash map."],
  Aptitude:[Calculator,"Apply 20% off ₹800, then another 10%."],
  Reasoning:[Brain,"Arrange five people using seating clues."],
  Verbal:[BookOpen,"Summarise a passage in one sentence."],
  "Core CS":[Cpu,"Compare a process with a thread."],
  SQL:[Database,<>Find duplicate emails using <code className="font-mono text-xs">GROUP BY</code> and <code className="font-mono text-xs">HAVING</code>.</>],
  "Mock Tests":[ClipboardList,"Time a mixed set and review your mistakes."],
} as const;
const subjectColors = {
  DSA: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
  Aptitude: "bg-teal-500/10 text-teal-700 dark:text-teal-300",
  Reasoning: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  Verbal: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
  "Core CS": "bg-amber-500/10 text-amber-800 dark:text-amber-300",
  SQL: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
  "Mock Tests": "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
} satisfies Record<Subject, string>;

type Measures = {
  DSA:{solved?:number;difficulty?:string;topics?:string};
  Aptitude:{attempted?:number;accuracy?:string;speed?:string};
  Reasoning:{completion?:string;accuracy?:string};
  Verbal:{topics?:string;accuracy?:string};
  "Core CS":{topics?:string;revision?:string};
  SQL:{solved?:number;topics?:string};
  "Mock Tests":{score?:string;change?:string};
};
export function Subjects({stats}: {stats?: Partial<Measures>}) {
  return (
    <section className="mt-6 rounded-xl border bg-card px-5 pt-5 pb-1 sm:px-6">
      <h2 id="subjects" tabIndex={-1} className="scroll-mt-6 rounded-sm text-xl font-bold tracking-[-.035em]">
        Subject progress
      </h2>
      <p className="mt-1 text-[13px] leading-5 text-muted-foreground">
        {stats ? "Preparation statistics · All time" : "Practice prompts · Progress isn’t saved yet"}
      </p>
      <ul className="mt-4 divide-y border-t">
        {subjects.map((subject: Subject) => {
          const [Icon,hint] = guides[subject];
          const values = Object.entries(stats?.[subject] ?? {}).filter(([,value]) => value !== undefined);
          return (
            <li key={subject} className="grid grid-cols-[auto_1fr] items-start gap-x-3 gap-y-1 py-3.5 sm:grid-cols-[auto_6.25rem_1fr] sm:items-center">
              <span className={`row-span-2 grid size-9 place-items-center rounded-lg sm:row-span-1 ${subjectColors[subject]}`}>
                <Icon className="size-[18px]" aria-hidden />
              </span>
              <h3 className="text-sm font-semibold tracking-[-.015em]">{subject}</h3>
              <p className="col-start-2 text-sm leading-5 text-muted-foreground sm:col-start-3">
                {values.length ? values.map(([key,value]) => `${key} · ${value}`).join(" / ") : hint}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
