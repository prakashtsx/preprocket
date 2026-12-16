import { useEffect, useState } from "react";
import { RotateCcw, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const values = [2, 4, 8, 12, 16];
const steps = [
  {low:0, mid:2, message:"8 < 12  →  Search the right half"},
  {low:3, mid:3, message:"12 = 12  →  Match"},
  {low:3, mid:3, message:"Found at index 3"},
];

export function BinarySearch({active, reduced}: {active:boolean; reduced:boolean}) {
  const [index, setIndex] = useState(0);
  const step = reduced ? 2 : index;
  const {low, mid, message} = steps[step];
  useEffect(() => {
    if (!active || step === 2) return;
    const timer = setTimeout(() => setIndex(step + 1), 1450);
    return () => clearTimeout(timer);
  }, [active, step]);
  return (
    <div className="flex min-h-full flex-col justify-between gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div><h4>Binary Search</h4><p className="mt-1 text-sm text-muted-foreground">Find 12 in a sorted array.</p></div>
        <Button variant="outline" size="sm" onClick={() => setIndex(0)}><RotateCcw/>Replay</Button>
      </div>
      <div className="mx-auto grid w-full max-w-lg grid-cols-5 gap-1 text-center font-mono sm:gap-3">
        {values.map((value,i) => (
          <div key={value}>
            <span className="text-xs text-muted-foreground">{i}</span>
            <div className={`my-2 grid h-12 place-items-center rounded-lg border text-lg font-medium transition-colors duration-500 lg:h-16 lg:text-2xl ${
              i === mid ? "border-foreground bg-foreground text-background" : i < low ? "text-muted-foreground" : "bg-muted"
            }`}>{value}</div>
            <div className="min-h-8 text-xs text-muted-foreground">
              {i === low && "low "}{i === mid && (step === 2 ? "hit" : "mid")}{i === 4 && "high"}
            </div>
          </div>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border bg-background font-mono text-xs sm:text-sm">
        <div className="flex items-center gap-2 border-b bg-muted/40 px-4 py-2 text-muted-foreground">
          <Terminal size={15} aria-hidden="true"/> Trace <span className="ml-auto">O(log n)</span>
        </div>
        <div className="space-y-2 p-4">
          <p className="text-muted-foreground">mid = floor(({low} + 4) / 2) = {mid}</p>
          <p role="status">{message}</p>
        </div>
      </div>
    </div>
  );
}
