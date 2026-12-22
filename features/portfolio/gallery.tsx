import { Dialog } from "radix-ui";
import { useState } from "react";
import { LockKeyhole, X } from "lucide-react";
import { designs, Medal, type BadgeName } from "./badges";
import { sources, verifiedAwards, type PortfolioData } from "./model";
import { SafeLink } from "./profile";

export function collection(data:PortfolioData) {
  const external=verifiedAwards(data.profile.owner,data.external??[]);
  const native=data.milestones?.filter(m=>m.owner===data.profile.owner && m.type==="badge");
  return [
    ...external.map(a=>({...a,earned:true,design:undefined})),
    ...designs.map(name=>{
      const record=native?.find(m=>m.name===name);
      const earned=!!record?.evidence.length && !!record.awardedAt;
      return {id:name,name,platform:"PrepRocket",design:name,earned,
        description:record?.criterion??"Milestone preview. Preparation tracking is unavailable.",
        earnedAt:earned?record.awardedAt:undefined,approvedArtwork:undefined,reference:undefined};
    })
  ].sort((a,b)=>rank(b)-rank(a));
  function rank(a:{id:string;earned:boolean}) {
    return a.earned ? (data.featured?.includes(a.id)?2:1) : 0;
  }
}
type Award=ReturnType<typeof collection>[number];
function Artwork({design,earned,approvedArtwork,name}:Award & {design?:BadgeName}){
  if(design) return <Medal name={design} earned={earned}/>;
  if(approvedArtwork && /^\/badges\/[\w-]+\.(webp|png|svg)$/.test(approvedArtwork))
    return <span className="block size-full bg-contain bg-center bg-no-repeat" style={{backgroundImage:`url(${approvedArtwork})`}}/>;
  return <span className="grid h-full place-items-center text-xs font-medium text-violet-700 dark:text-violet-300">{name}</span>;
}
export function Gallery({data}:{data:PortfolioData}){
  const [filter,setFilter]=useState("All");
  const [expanded,expand]=useState(false);
  const awards=collection(data).filter(a=>filter==="All" || a.platform===filter);
  const count=awards.filter(a=>a.earned).length;
  return <section className="rounded-xl border bg-card p-5">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2>Achievements {count>0 && <span className="ml-1 text-violet-700 dark:text-violet-300">{count}</span>}</h2>
      <select aria-label="Filter achievements" className="rounded-md border bg-background px-2 py-1 text-xs"
        value={filter} onChange={e=>{setFilter(e.target.value);expand(false)}}>
        {["All",...sources,"PrepRocket"].map(s=><option key={s}>{s}</option>)}
      </select>
    </div>
    <p className="mt-2 text-xs text-muted-foreground">{count?"Earned":awards.length?"Locked milestones":"No verified awards from "+filter}</p>
    <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(86px,1fr))] gap-2">
      {awards.slice(0,expanded?undefined:4).map(a=><Dialog.Root key={a.platform+a.id}>
        <Dialog.Trigger className="group flex flex-col items-center gap-1 rounded-lg p-1 text-xs font-medium hover:bg-muted motion-safe:transition-colors">
          <span className="block size-20 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"><Artwork {...a}/></span>
          {a.name}
          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">{!a.earned && <LockKeyhole size={11}/>}{a.earned?a.platform:"Locked"}</span>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60"/>
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-80 max-w-[92vw] -translate-1/2 overflow-auto rounded-xl border bg-card p-6 text-center wrap-anywhere motion-safe:animate-in motion-safe:zoom-in-95">
            <Dialog.Close aria-label="Close achievement" className="absolute top-3 right-3 p-2"><X size={16}/></Dialog.Close>
            <div className="mx-auto size-20"><Artwork {...a}/></div>
            <Dialog.Title className="my-2 font-semibold">{a.name}</Dialog.Title>
            <p className="text-xs">{a.platform} · {a.earned?a.earnedAt??"Earned":"Locked"}</p>
            <Dialog.Description className="mt-3 text-sm text-muted-foreground">{a.description}</Dialog.Description>
            {a.reference && <SafeLink href={a.reference} label="View source"/>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>)}
    </div>
    {awards.length>4 && <button className="mt-3 text-xs font-medium text-violet-700 hover:underline dark:text-violet-300" aria-expanded={expanded} onClick={()=>expand(!expanded)}>{expanded?"Show fewer":"View collection"}</button>}
  </section>;
}
