import { useState } from "react";
import { Check } from "lucide-react";
import styles from "./explorer.module.css";

const stages = ["Aptitude preparation", "Coding assessment", "Technical interview", "HR interview"];

export function Roadmap() {
  const [done, setDone] = useState(stages.slice(0,2));
  return (
    <>
      <h4>Placement roadmap</h4>
      <p className="mt-2 text-sm text-muted-foreground">Illustrative only. Actual hiring stages vary by employer.</p>
      <progress aria-label="Roadmap progress" className="my-5 block h-2 w-full accent-foreground" value={done.length} max={4}/>
      <ol className="relative before:absolute before:top-6 before:bottom-6 before:left-4 before:border-l">
        {stages.map((stage,i) => (
          <li key={stage} className={styles.enter} style={{animationDelay:i*0.2+"s"}}>
            <button aria-pressed={done.includes(stage)} className="relative flex w-full items-center gap-4 rounded-lg !bg-transparent py-2 text-left !text-foreground"
              onClick={() => setDone(done.includes(stage) ? done.filter(s => s !== stage) : [...done,stage])}>
              <span className={`grid size-8 shrink-0 place-items-center rounded-full border text-xs ${done.includes(stage) ? "bg-foreground text-background" : "bg-card"}`}>
                {done.includes(stage) ? <Check size={16}/> : i+1}
              </span>{stage}
            </button>
          </li>
        ))}
      </ol>
      <p role="status" className="mt-3 text-sm text-muted-foreground">{done.length} of 4 stages reviewed</p>
    </>
  );
}

const scripts = {
  Technical: ["Why does binary search need sorted input?", "Each comparison lets me discard one half because I know how the values are ordered."],
  HR: ["Tell me about a disagreement in your team.", "We disagreed on priorities, so I suggested testing both ideas with users. The feedback helped our team decide."],
};

export function Interview() {
  const [kind, setKind] = useState<keyof typeof scripts>("Technical");
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {(["Technical","HR"] as const).map(k => <button key={k} onClick={() => setKind(k)} aria-pressed={kind===k} className="rounded-lg border px-4 text-sm">{k}</button>)}
        <span className="ml-auto text-xs text-muted-foreground">Scripted example</span>
      </div>
      <div key={kind} className="space-y-5" aria-live="polite">
        {scripts[kind].map((line,i) => (
          <div key={line} className={`max-w-[90%] rounded-2xl p-4 text-sm sm:max-w-[78%] ${styles.enter} ${i ? "ml-auto rounded-br-sm bg-foreground text-background" : "rounded-bl-sm bg-muted"}`}
            style={{animationDelay:i*0.65+"s"}}>
            <p className="mb-1 font-semibold">{i ? "Candidate" : "Interviewer"}</p>{line}
          </div>
        ))}
      </div>
    </>
  );
}
