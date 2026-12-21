import { useState } from "react";
import type { Stats } from "./model";
const shades=["bg-muted","bg-green-200 dark:bg-green-950","bg-green-400 dark:bg-green-800","bg-green-600 dark:bg-green-600","bg-green-800 dark:bg-green-400"];
const day=86400000;

export function Calendar({activity,through,from}:{activity:Stats["activity"]; through:string; from?:string}) {
  const end=Date.parse(through);
  const first=Math.max(from ? Date.parse(from) : -Infinity,end-364*day);
  const start=first-new Date(first).getUTCDay()*day;
  const weeks=Math.ceil(((end-start)/day+1)/7);
  const [focus,setFocus]=useState(through);
  const [hover,setHover]=useState<string>();
  const [inside,setInside]=useState(false);
  const selected=hover || (inside ? focus : undefined);
  const days=Array.from({length:(end-start)/day+1},(_,i)=>new Date(start+i*day).toISOString().slice(0,10));
  const label=(date:string)=>date+" · "+(activity?.[date]==null?"No report":activity[date]+" submissions");
  const columns={gridTemplateColumns:`repeat(${weeks}, minmax(0,1fr))`};
  return <div className="mt-4">
    <div className="overflow-x-auto pb-1">
      <div style={{minWidth:weeks*9}}>
        <div className="mb-1 grid whitespace-nowrap text-[11px] text-muted-foreground" style={columns}>
          {days.map((d,i)=>i%7===0 && i<days.length-21 && Number(d.slice(-2))<=7 &&
            <span key={d} style={{gridColumn:i/7+1}}>{new Date(d).toLocaleString("en",{month:"short",timeZone:"UTC"})}</span>)}
        </div>
        <div role="group" aria-label="Coding submissions by date. Navigate with arrow keys." className="grid grid-flow-col grid-rows-7 gap-[3px]" style={columns}
          onPointerLeave={()=>setHover(undefined)} onBlur={()=>setInside(false)}>
          {days.map((date,i)=>{
            if(Date.parse(date)<first) return <span key={date}/>;
            const n=activity?.[date];
            return <span key={date} role="img" aria-label={label(date)} tabIndex={focus===date?0:-1}
              className={`aspect-square max-h-4 rounded-[2px] hover:ring-1 focus-visible:ring-2 ${n==null?"border bg-background":shades[n===0?0:n<3?1:n<6?2:n<10?3:4]}`}
              onPointerEnter={()=>setHover(date)} onFocus={()=>{setFocus(date);setInside(true)}}
              onKeyDown={event=>{
                const delta:Record<string,number>={ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1};
                if(!delta[event.key]) return;
                event.preventDefault();
                setHover(undefined);
                const target=event.currentTarget.parentElement?.children[i+delta[event.key]];
                if(target instanceof HTMLElement) target.focus();
              }}/>;
          })}
        </div>
      </div>
    </div>
    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
      <span>{selected?<span role="tooltip">{label(selected)}</span>:activity?"Outlined days have no report":"No coding history synced"}</span>
      <span className="flex items-center gap-1">Less {shades.map(s=><i key={s} className={"size-2.5 rounded-xs "+s}/>)} More</span>
    </div>
  </div>;
}
