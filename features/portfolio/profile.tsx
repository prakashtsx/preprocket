import Link from "next/link";
import {ArrowUpRight,LockKeyhole,RefreshCw} from "lucide-react";
import { Avatar } from "radix-ui";
import { GraduationCap, MapPin, Target, UserRound } from "lucide-react";

import { connections, type PortfolioData } from "./model";
import { PlatformMark } from "../dashboard/platform-mark";

export function SafeLink({href,label}:{href?:string;label:string}){
  if(!href || !URL.canParse(href) || new URL(href).protocol!=="https:") return null;
  return <a className="underline underline-offset-4 hover:text-teal-600" rel="noreferrer" href={href}>{label}</a>;
}
export function Profile({data,editor}:{data:PortfolioData;editor?:React.ReactNode}){
  const p=data.profile;
  const links=connections(data);
  return <div className="grid min-w-0 content-start gap-4 @min-[570px]/portfolio:@max-[840px]/portfolio:grid-cols-2">
    <section tabIndex={-1} id="profile" className="overflow-hidden rounded-xl border bg-card motion-safe:transition-colors hover:border-teal-600/50">
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><LockKeyhole size={13}/> Private</span>
          <span className="flex items-center gap-1"><RefreshCw size={13}/>{links.some(l=>l.account?.sync==="updating")?"Syncing":links.some(l=>l.account?.sync==="failed")?"Sync failed":links.some(l=>l.account?.sync==="stale")?"Out of date":links.some(l=>l.account?.sync==="current")?"Synced":"Not synced"}</span>
        </div>
        <Avatar.Root className="mx-auto grid size-32 place-items-center overflow-hidden rounded-full border bg-muted ring-4 ring-background">
          {p.avatar && <Avatar.Image alt="" src={p.avatar} className="size-full object-cover"/>}
          <Avatar.Fallback><UserRound className="size-10 text-muted-foreground"/></Avatar.Fallback>
        </Avatar.Root>
        <div className="text-center"><h2 className="text-[clamp(1.5rem,3cqw,1.875rem)]! leading-tight! tracking-tight">{p.name || "Student"}</h2>
          {p.username && <p className="font-mono text-sm text-muted-foreground">@{p.username}</p>}</div>
        <Link href="/dashboard/portfolio/card" className="flex min-h-11 items-center justify-center gap-1 rounded-lg bg-teal-800 px-2 py-2 text-center text-[13px] font-semibold text-white motion-safe:transition-colors hover:bg-teal-900 dark:bg-teal-300 dark:text-teal-950 dark:hover:bg-teal-200">
          Get your PrepRocket Card <ArrowUpRight size={16} aria-hidden/>
        </Link>
        {editor}
        {p.skills && p.skills.length > 0 && <p>{p.skills.join(" · ")}</p>}
        {p.companies && p.companies.length > 0 && <p>Target companies · {p.companies.join(", ")}</p>}
        {p.timeZone && <p>Time zone · {p.timeZone}</p>}
        {p.bio && <p>{p.bio}</p>}
        <div className="space-y-2 empty:hidden text-muted-foreground [&>p]:flex [&>p]:gap-2 [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0">
          {p.location && <p><MapPin/>{p.location}</p>}
          {(p.college||p.education) && <p><GraduationCap/>{[p.college,p.education].filter(Boolean).join(" · ")}</p>}
          {p.goal && p.card?.showGoal!==false && <p><Target/>{p.goal}</p>}
          {p.links && <div className="flex flex-wrap gap-3">{Object.entries(p.links).map(([label,href])=><SafeLink key={label} href={href} label={label}/>)}</div>}
        </div>
      </div>
    </section>
    <section className="rounded-xl border bg-card p-5">
      <h2>Coding profiles</h2>
      {links.map(({platform,account:a})=><div key={platform} className="mt-4 flex items-center gap-3">
        <PlatformMark platform={platform}/>
        <div><p className="font-medium">{platform}</p>
          <div className="text-xs text-muted-foreground">
            {a?.connection==="connected" && a.username && <p className="font-mono">{a.url?<SafeLink href={a.url} label={a.username}/>:a.username}</p>}
            {a?.sync==="updating"?<span role="status" className="block rounded bg-muted motion-safe:animate-pulse">Updating…</span>:
              a?.sync==="failed"?<span className="text-red-600 dark:text-red-400">Sync failed</span>:
              a?.sync==="stale"?"Out of date":a?.partial?"Partial data":a?.connection==="connected"?"Connected":a?.connection==="disconnected"?"Disconnected":"Not available"}
            {a?.lastSuccess && <p>Last sync {a.lastSuccess}</p>}
          </div>
        </div>
      </div>)}
    </section>
  </div>;
}
