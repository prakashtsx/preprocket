import { useEffect, useState } from "react";
import { Bookmark, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import styles from "./explorer.module.css";

export function Analytics({active, reduced}: {active:boolean; reduced:boolean}) {
  const [value,setValue] = useState(0);
  const percent = reduced ? 75 : value;
  useEffect(() => {
    if (!active || reduced || value === 75) return;
    const tick = setTimeout(() => setValue(value+5), 50);
    return () => clearTimeout(tick);
  }, [value,active,reduced]);
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4>Weekly activity</h4>
        <p className="text-xs text-muted-foreground">Illustrative sample data</p>
      </div>
      <div className="flex items-center gap-4 rounded-xl border bg-background p-3 sm:gap-8 sm:p-6">
        <div className="relative grid size-20 shrink-0 place-items-center font-mono font-semibold sm:size-28">
          <svg aria-hidden="true" className="absolute size-full -rotate-90" viewBox="0 0 100 100" fill="none" strokeWidth="7">
            <circle cx="50" cy="50" r="45" stroke="var(--muted)"/>
            <circle cx="50" cy="50" r="45" pathLength="100" strokeDasharray="100" strokeDashoffset={100-percent} stroke="currentColor" strokeLinecap="round"/>
          </svg>
          {percent}%
        </div>
        <div className="flex min-w-0 flex-1 justify-between gap-1">
          {[15,30,0,25,45,35,60].map((minutes,i) => (
            <div key={i} aria-label={`${minutes} minutes`} className="flex h-24 flex-1 flex-col justify-end gap-1 text-center font-mono text-[10px]">
              <span className={`mx-auto w-full max-w-5 rounded-t bg-foreground/70 ${styles.grow}`} style={{height:minutes*1.25}}/>
              {"MTWTFSS"[i]}
            </div>
          ))}
        </div>
      </div>
      {["DSA Practice","Core CS"].map((name,i) => (
        <div key={name} className="text-sm">
          <p className="mb-2 flex justify-between">{name}<span>{i ? 70 : 80}%</span></p>
          <div className="h-1.5 rounded-full bg-muted"><div className="h-full rounded-full bg-foreground" style={{width:(i?70:80)+"%"}}/></div>
        </div>
      ))}
      <p className="flex items-center gap-2 text-sm"><Flame size={16}/>4-day study streak</p>
    </div>
  );
}

export function Notes() {
  const [saved, setSaved] = useState(false);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4>Binary Search</h4>
        <Button variant="outline" aria-pressed={saved} onClick={() => setSaved(!saved)}>
          <Bookmark fill={saved ? "currentColor" : "none"}/>Bookmark
        </Button>
      </div>
      <p className={`my-5 border-l-2 border-input pl-4 text-sm leading-6 ${styles.typing}`}>
        Start with a sorted array. Compare the middle value with the target and discard the half that cannot contain it.
      </p>
      <h5 className="text-sm font-semibold">Revision checklist</h5>
      {["Trace the midpoint", "Practice a missing target", "Review O(log n)"].map(task => (
        <label key={task} className="flex cursor-pointer items-center gap-3 text-sm">
          <input type="checkbox" className="peer size-4 accent-foreground"/><span className="peer-checked:line-through">{task}</span>
        </label>
      ))}
      <p role="status" className="mt-3 text-xs text-muted-foreground">{saved ? "Saved in this preview only." : "Temporary preview. Nothing is saved to an account."}</p>
    </>
  );
}
