import Link from "next/link";

import { ArrowLeft, ArrowUpRight, Clock3, Braces, Binary, GitBranch, Network, TextCursorInput, Layers3, ListOrdered, Search, Workflow, Waypoints, Boxes, Route, Puzzle, Split, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BorderBeam } from "@/components/magicui/border-beam";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { CompanyLogos, Tree, WindowPattern } from "./illustrations";
import { collections, paths, type Path } from "./paths";
import type { Question, Snapshot } from "./schema";
import { learningStats } from "./model";
import { Summary } from "./summary";
import styles from "./cards.module.css";

const options = [
  {path:"topic", Illustration:Tree},
  {path:"pattern", Illustration:WindowPattern},
  {path:"company", Illustration:CompanyLogos},
] as const;

export function Entry() {
  return <div className="mx-auto max-w-[940px]">
    <h1 className="mb-6 text-center text-3xl font-bold tracking-tight sm:mb-8 sm:text-4xl">DSA Sheets</h1>
    <nav aria-label="DSA preparation paths" className="grid gap-5 md:grid-cols-4 md:gap-6">
      {options.map(({path,Illustration},index)=>
        <Link key={path} href={"/dashboard/dsa/"+path} data-path={path}
          className={styles.card+" group md:col-span-2 "+(path==="company"?"md:col-start-2":"")}>
          <div className={styles.panel}>
            {path!=="topic" && <span className="absolute top-3 right-4 z-10 rounded-full border bg-card/95 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">Coming soon</span>}
            <div className={styles.art} aria-hidden>
              <DotPattern className="opacity-20 [mask-image:radial-gradient(ellipse,#000_22%,transparent_76%)]" width={16} height={16} cr={.9}/>
              <Illustration/>
            </div>
            <div className="flex items-center justify-between gap-2 px-5 pt-1 pb-5 sm:px-7 sm:pb-6">
              <h2 className="text-xl font-semibold tracking-tight sm:text-[1.4rem]">{paths[path]}</h2>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border bg-muted/40 transition-colors group-hover:border-transparent group-hover:bg-foreground group-hover:text-background">
                <ArrowUpRight aria-hidden className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"/>
              </span>
            </div>
          </div>
          <BorderBeam size={105} duration={11} delay={index*3} colorFrom="transparent" colorTo="var(--tone)"
            className="motion-reduce:hidden" style={{offsetPath:"rect(0 auto auto 0 round 22px)"}}/>
        </Link>
      )}
    </nav>
  </div>;
}

export function Back({path}:{path?:Path}) {
  return <Button asChild size="sm" variant="ghost" className="-ml-3 mb-3 text-muted-foreground">
    <Link href={path?"/dashboard/dsa/"+path:"/dashboard/dsa"}><ArrowLeft aria-hidden/>{path?paths[path]:"DSA Sheets"}</Link>
  </Button>;
}

const topicIcons:Record<string,typeof Braces> = {
  Arrays:Binary, Strings:TextCursorInput, "Binary Search":Search, "Recursion & Backtracking":Split,
  "Linked List":GitBranch, "Stacks & Queues":Layers3, "Binary Trees":Network,
  "Binary Search Trees":Workflow, Heaps:ListOrdered, Tries:Waypoints, Graphs:Route,
  "Dynamic Programming":Boxes, Greedy:Target, Miscellaneous:Puzzle,
};
const colors = [
  "bg-teal-500/10 text-teal-700 dark:text-teal-300",
  "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  "bg-sky-500/10 text-sky-700 dark:text-sky-300",
  "bg-amber-500/10 text-amber-800 dark:text-amber-300",
];

export function Picker({bank,topics,data}:{bank:Question[]; topics:readonly string[]; data:Snapshot|null}) {
  const stats = data && learningStats(data);
  const groups = stats?.topics ?? collections(bank,topics);
  return <div className="mx-auto max-w-6xl">
    <Back/>
    <h1 className="mb-6 text-3xl font-bold tracking-tight">{paths.topic}</h1>
    {data && stats && <Summary overall={stats.overall} difficulty={stats.difficulty} current={stats.current}
      best={stats.best} zone={data.zone} activity={stats.daily} today={data.today}/>}
    <nav className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" aria-label="Select a topic">
      {groups.map(({name,href,questions},i)=>{
        const Icon = topicIcons[name] ?? Braces;
        const part = stats?.topics[i];
        const total = questions.length;
        return <Link key={name} href={href} prefetch={false}
          className="group flex min-w-0 flex-col gap-5 rounded-2xl border bg-card p-5 hover:border-teal-500/50 hover:shadow-md motion-safe:transition motion-safe:hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <span className={"grid size-11 place-items-center rounded-xl "+colors[i%colors.length]}><Icon className="size-5" aria-hidden/></span>
            <ArrowUpRight aria-hidden className="size-5 text-muted-foreground group-hover:text-foreground"/>
          </div>
          <h2 className="flex-1 text-lg font-semibold tracking-tight">{name}</h2>
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{total} {total===1?"question":"questions"}</span>
              <span>{!total?"Coming soon":part?part.done+" completed":"Preview"}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
              {part && <div className="h-full rounded-full bg-teal-600 dark:bg-teal-400" style={{width:part.percent+"%"}}/>}
            </div>
          </div>
        </Link>;
      })}
    </nav>
  </div>;
}

export function ComingSoon({path}:{path:"company"|"pattern"}) {
  const Illustration = path==="company"?CompanyLogos:WindowPattern;
  return <div className="mx-auto max-w-2xl">
    <Back/>
    <section className={styles.card} data-path={path}>
      <div className={styles.panel+" pb-10 text-center"}>
        <div className={styles.art}><Illustration/></div>
        <h1 className="text-2xl font-bold tracking-tight">{paths[path]}</h1>
        <p className="my-4 flex items-center justify-center gap-2 text-sm text-muted-foreground"><Clock3 aria-hidden className="size-4"/>Coming soon</p>
        <Button asChild variant="outline"><Link href="/dashboard/dsa/topic">Browse topics</Link></Button>
      </div>
    </section>
  </div>;
}
