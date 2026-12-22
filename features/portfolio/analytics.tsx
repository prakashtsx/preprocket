import { Ring } from "./ring";
import { Topics } from "./topics";
import { Flame } from "lucide-react";
import { Calendar } from "./calendar";
import { PlatformMark } from "../dashboard/platform-mark";
import { connections, type PortfolioData, type Stats } from "./model";

const levels=["Easy","Medium","Hard"] as const;
const colors=["#22c58b","#eda52f","#f56368"];
export function Difficulty({counts}:{counts?:Stats["difficulty"]}){
  const complete=levels.every(l=>counts?.[l]!=null);
  return <section className="@container rounded-xl border bg-card p-5">
    <h2>Difficulty</h2>
    <div className="mt-5 flex flex-wrap items-center justify-evenly gap-5">
      <Ring label={complete?"Questions":counts?"Partial data":"Unavailable"} segments={complete?levels.map((label,i)=>({label,value:counts![label]!,color:colors[i]})):[]}/>
      <dl className="flex grow flex-col gap-3">{levels.map((l,i)=><div className="flex justify-between gap-4" key={l}>
        <dt><i className="mr-2 inline-block size-2 rounded-full" style={{background:colors[i]}}/>{l}</dt><dd>{counts?.[l]??"—"}</dd>
      </div>)}</dl>
    </div>
  </section>;
}
export function Activity({data}:{data:PortfolioData}){
  const s=data.stats;
  return <section className="rounded-xl border bg-card p-5">
    <dl className="grid grid-cols-2 gap-3 border-b pb-4 @min-[640px]/metrics:grid-cols-[1fr_1fr_auto_auto] @min-[640px]/metrics:items-end @min-[640px]/metrics:gap-6">
      {([["Questions Solved",s?.solved],["Active Days",s?.activeDays],["Current streak",s?.current],["Longest streak",s?.longest]] as const).map(([label,n],i)=><div key={label}>
        <dt className="flex items-center gap-1 text-[13px] text-muted-foreground">{i>1 && <Flame className="size-4 shrink-0 text-amber-600 dark:text-amber-400"/>}{label}</dt>
        <dd className={i<2?"mt-1 text-[clamp(2rem,7cqw,3.5rem)] leading-none font-bold tracking-[-.05em]":"mt-1 text-2xl font-semibold tracking-tight"}>{n?.toLocaleString("en")??"—"}{i>1 && n!=null && <span className="text-sm font-normal"> days</span>}</dd>
      </div>)}
    </dl>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-1"><h2>Coding activity</h2><span className="text-xs text-muted-foreground">{s?.submissions!=null && s.submissions+" submissions · "}Year ending {data.through}</span></div>
    <Calendar through={data.through} activity={s?.activity}/>
  </section>;
}
export function Breakdown({data}:{data:PortfolioData}){

  const links=connections(data);
  const connected=links.filter(l=>l.account?.connection==="connected");
  const complete=connected.length>0 && connected.every(l=>l.stats?.solved!=null);
  const palette={LeetCode:"#e9a333",CodeChef:"#bb8660",GeeksforGeeks:"#39b784"};
  return <>
    <Topics topics={data.stats?.topics}/>
    <section className="self-start rounded-xl border bg-card p-5">
      <h2>Solves by platform</h2>
      <div className="mt-3 flex flex-wrap items-center justify-evenly gap-3">
        {complete && <Ring label="Reported" segments={connected.map(l=>({label:l.platform,value:l.stats!.solved!,color:palette[l.platform]}))}/>}
        <div className="grow">
      {links.map(({platform,stats})=><p key={platform} className="mt-3 flex items-center gap-2"><PlatformMark platform={platform}/>{platform}<span className="ml-auto">{stats?.solved??"—"}</span></p>)}
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Reported totals may overlap.</p>
      {links.map(({platform,stats:s})=>s && (s.rating!=null || s.contests!=null || !!s.history?.length) &&
        <div key={platform} className="mt-4 border-t pt-3"><h3>{platform} contests</h3>
          {s.rating!=null && <p>Rating {s.rating}</p>}{s.contests!=null && <p>Participated in {s.contests}</p>}
          {!!s.history?.length && <details><summary>Rating history</summary>{s.history.map(h=><p key={h.date}>{h.date} · {h.rating}</p>)}</details>}
        </div>)}
    </section>
  </>;
}
