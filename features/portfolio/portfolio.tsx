
import { Profile } from "./profile";
import { Activity, Breakdown, Difficulty } from "./analytics";
import { Gallery } from "./gallery";
import type { PortfolioData } from "./model";

export function Portfolio({data,editor}:{data:PortfolioData;editor?:React.ReactNode}){
  return <div className="@container/portfolio text-sm leading-5 wrap-anywhere tabular-nums [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight">
    <h1 className="sr-only">Coding portfolio</h1>
    <div className="grid gap-4 @min-[840px]/portfolio:grid-cols-[25%_minmax(0,1fr)]">
      <Profile data={data} editor={editor}/>
      <div className="@container/metrics min-w-0 space-y-4">
        <Activity data={data}/>
        <div className="grid gap-4 @min-[670px]/metrics:grid-cols-[1.25fr_1fr]">
          <Gallery data={data}/>
          <Difficulty counts={data.stats?.difficulty}/>
          <Breakdown data={data}/>
        </div>
      </div>
    </div>
  </div>;
}
