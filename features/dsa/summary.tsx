"use client";

import { useState } from "react";
import { Flame, CalendarDays } from "lucide-react";
import type { Snapshot } from "./schema";
import { offsetDay, type learningStats } from "./model";

export const difficultyColor = {
  Easy:"text-green-800 dark:text-green-400",
  Medium:"text-amber-800 dark:text-amber-300",
  Hard:"text-red-700 dark:text-red-400",
};
const bars = { Easy:"bg-teal-500", Medium:"bg-amber-500", Hard:"bg-rose-500" };
const shades = ["bg-muted", "bg-teal-200 dark:bg-teal-900", "bg-teal-400 dark:bg-teal-700", "bg-teal-600 dark:bg-teal-500", "bg-teal-800 dark:bg-teal-300"];

type CalendarData = Pick<Snapshot,"today"|"activity"|"zone">;

function Heatmap({today, activity, zone}: CalendarData) {
  const [selected, select] = useState(today);
  const [hover, setHover] = useState<string>();
  const date = hover ?? selected;
  const count = activity[date] ?? 0;
  const weeks = 18;
  const length = (weeks - 1) * 7 + new Date(today).getUTCDay() + 1;
  const days = Array.from({length}, (_,i) => offsetDay(today, i + 1 - length));
  const columns = {gridTemplateColumns:"repeat(" + weeks + ", minmax(0, 1fr))"};
  return <div className="min-w-0 flex-1">
    <div className="mb-1 grid text-[10px] text-muted-foreground" style={columns}>
      {days.map((day,i) => i % 7 === 0 && i < length-14 && (i === 0 || day.slice(8) <= "07") &&
        (i === 0 || day.slice(5,7) !== days[0].slice(5,7)) &&
        <span key={day} style={{gridColumn: i/7+1}}>{new Date(day).toLocaleString("en",{month:"short",timeZone:"UTC"})}</span>)}
    </div>
    <div role="group" aria-label="First completions by day. Use the arrow keys to explore."
      className="grid grid-flow-col grid-rows-7 gap-[3px]" style={columns} onPointerLeave={()=>setHover(undefined)}>
      {days.map((day,i)=>{
        const n = activity[day] ?? 0;
        return <button key={day} type="button" tabIndex={day === selected ? 0 : -1}
          className={"h-2.5 rounded-[2px] hover:ring-1 focus-visible:ring-2 " + shades[Math.min(n,4)]}
          aria-label={day + ": " + n + " completed"} onPointerEnter={()=>setHover(day)}
          onClick={()=>select(day)} onFocus={()=>select(day)}
          onKeyDown={event=>{
            const moves:Record<string,number> = {ArrowLeft:-7,ArrowRight:7,ArrowDown:1,ArrowUp:-1};
            if (!moves[event.key]) return;
            event.preventDefault();
            setHover(undefined);
            const target = event.currentTarget.parentElement?.children[i + moves[event.key]];
            if (target instanceof HTMLElement) target.focus();
          }}/>;
      })}
    </div>
    <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[11px] text-muted-foreground">
      <span>{date === today ? "Today" : date} · {count} completed</span>
      <span className="flex items-center gap-1" title={zone}>Less {shades.map(color=><i key={color} className={"size-2 rounded-xs " + color}/>)} More</span>
    </div>
  </div>;
}

export function Summary({overall, difficulty, current, best, ...data}: CalendarData &
  Pick<ReturnType<typeof learningStats>,"overall"|"difficulty"|"current"|"best">) {
  const {done,total,percent} = overall;
  return <div className="grid gap-4 xl:grid-cols-[.95fr_1.2fr]">
    <section className="flex flex-col justify-center rounded-2xl border bg-card p-5">
      <h2 className="mb-4 text-sm font-semibold">Overall progress</h2>
      <div className="flex flex-wrap items-center gap-5 sm:gap-8">
        <div className="relative grid size-28 place-items-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle cx="50" cy="50" r="45" fill="none" strokeWidth="7" className="stroke-muted"/>
            {done > 0 && <circle cx="50" cy="50" r="45" pathLength="100" fill="none" strokeWidth="7"
              strokeLinecap="round" strokeDasharray={100*done/total+" 100"} className="stroke-teal-600 dark:stroke-teal-400"/>}
          </svg>
          <div className="text-center"><strong className="text-2xl tracking-tight">{percent}%</strong>
            <p className="text-xs text-muted-foreground">{done} / {total} done</p></div>
        </div>
        <div className="min-w-28 flex-1 space-y-3">
          {difficulty.map(part=>{
            const {level} = part;
            return <div key={level}>
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span className={difficultyColor[level]}>{level}</span><span>{part.done} / {part.total}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div style={{width:part.percent+"%"}} className={"h-full rounded-full "+bars[level]}/>
              </div>
            </div>;
          })}
        </div>
      </div>
    </section>
    <section className="flex flex-wrap items-center gap-5 rounded-2xl border bg-card p-5">
      <div className="flex w-full flex-wrap justify-between gap-2 sm:w-auto sm:flex-col sm:gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold"><Flame aria-hidden className="size-4 text-orange-500"/>DSA streak</h2>
        <p><strong className="text-2xl tracking-tight">{current}</strong> {current===1?"day":"days"}</p>
        <p className="text-xs text-muted-foreground">Best · {best} {best===1?"day":"days"}</p>
        <p className="text-xs text-muted-foreground">{Object.keys(data.activity).length} active days</p>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><CalendarDays aria-hidden className="size-3.5"/>{data.zone}</p>
      </div>
      <Heatmap key={data.today} {...data}/>
    </section>
  </div>;
}
