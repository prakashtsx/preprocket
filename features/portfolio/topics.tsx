import { useState } from "react";
import { Tooltip } from "radix-ui";
import type { Stats } from "./model";

export function Topics({topics}:{topics?:Stats["topics"]}){
  const [all,setAll]=useState(false);
  const sorted=Object.entries(topics??{}).sort((a,b)=>b[1]-a[1]);
  return <section className="self-start rounded-xl border bg-card p-5">
    <h2>DSA Topic Analysis</h2>
    {!sorted.length && <p className="mt-4 text-muted-foreground">Topic breakdown unavailable</p>}
    <Tooltip.Provider delayDuration={100}>
      <ol className="mt-4 space-y-2">
        {sorted.slice(0,all?undefined:6).map(([topic,count])=>{
          const width=count/(sorted[0][1]||1)*100;
          return <li key={topic}>
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <div tabIndex={0} className="grid grid-cols-[38%_1fr] items-center gap-3 rounded text-[13px] leading-4">
                  {topic}
                  <span className="@container flex h-6 items-center rounded bg-muted">
                    <span className="h-full rounded bg-indigo-600 text-right leading-6 font-medium text-white" style={{width:width+"%",flexShrink:0}}>
                      {width>=40 && <span className="hidden pr-2 @min-[140px]:inline">{count}</span>}
                    </span>
                    <span className={`px-1.5 ${width>=40?"@min-[140px]:hidden":""} ${width>65?"-translate-x-full text-white":""}`}>{count}</span>
                  </span>
                </div>
              </Tooltip.Trigger>
              <Tooltip.Portal><Tooltip.Content className="z-50 rounded bg-foreground px-2 py-1 text-xs text-background" sideOffset={4}>{topic} · {count} solved</Tooltip.Content></Tooltip.Portal>
            </Tooltip.Root>
          </li>;
        })}
      </ol>
    </Tooltip.Provider>
    {sorted.length>6 && <button aria-expanded={all} onClick={()=>setAll(!all)} className="mt-3 text-sm font-medium text-indigo-700 hover:underline dark:text-indigo-300">{all?"Show fewer":"All topics"}</button>}
  </section>;
}
