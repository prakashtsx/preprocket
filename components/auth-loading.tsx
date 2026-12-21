import { Ripple } from "@/components/magicui/ripple";
import { RocketMark } from "@/components/public/brand";

export function AuthLoading() {
  return (
    <div role="status" data-auth-loading="" className="m-auto flex flex-col items-center text-center text-foreground">
      <div aria-hidden="true" className="relative mb-6 grid size-28 place-items-center">
        <Ripple mainCircleSize={112} mainCircleOpacity={0.16} numCircles={1} />
        <div className="grid size-20 place-items-center rounded-full border bg-card shadow-sm">
          <RocketMark className="size-10" />
        </div>
      </div>
      <p className="text-xl font-semibold tracking-tight sm:text-2xl">Preparing your workspace</p>
      <p className="mt-2 text-sm text-muted-foreground sm:text-base">Your career journey is about to begin.</p>
    </div>
  );
}
