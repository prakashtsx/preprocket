import { useEffect, useState } from "react";
import { Check, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import styles from "./explorer.module.css";

const samples = [
  {prompt:"What is 25% of 240?", options:["40","50","60","80"], answer:"60",
    hint:"Think of 25% as one quarter.", reason:"25% is one quarter. Divide 240 by 4 to get 60."},
  {prompt:"2, 6, 12, 20, ?", options:["24","30","32"], answer:"30",
    hint:"Compare the gaps between neighboring numbers.", reason:"The gaps grow by two each time. After +4, +6 and +8 comes +10, so 20 + 10 = 30."},
  {prompt:"Choose the correct sentence.", options:["She go to college.","She goes to college."], answer:"She goes to college.",
    hint:"Check subject–verb agreement.", reason:"In the simple present, the third-person singular subject “she” takes “goes”."},
];

function Choices({index, answer, choose}: {index:number; answer?:string; choose:(answer:string)=>void}) {
  const sample = samples[index];
  return (
    <fieldset className="min-w-0">
      <legend className="mb-4 text-lg font-semibold tracking-tight sm:text-xl">
        {index === 1 ? sample.prompt.split(" ").map((n,i) =>
          <span key={n} className={`inline-block pr-2 font-mono ${styles.enter}`} style={{animationDelay:i*0.15+"s"}}>{n}</span>) : sample.prompt}
      </legend>
      <div className={index === 2 ? "grid gap-2" : "grid grid-cols-2 gap-2"}>
        {sample.options.map(option => (
          <button key={option} aria-pressed={answer === option} onClick={() => choose(option)}
            className="rounded-lg border bg-background px-3 py-2 text-sm font-medium transition-colors hover:bg-muted">{option}</button>
        ))}
      </div>
    </fieldset>
  );
}

function Quiz({index}: {index:number}) {
  const [choice, choose] = useState("");
  const sample = samples[index];
  return (
    <div className="mx-auto grid min-h-full max-w-lg content-center gap-6">
      <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
        {["Percentages","Complete the sequence","Sentence correction"][index]}
      </p>
      <Choices index={index} answer={choice} choose={choose}/>
      <p role="status" className="min-h-24 rounded-xl bg-muted/70 p-4 text-sm leading-relaxed">
        {!choice ? "Choose an answer for instant feedback." : choice === sample.answer
          ? "Correct! " + sample.reason : "Try again. " + sample.hint}
      </p>
    </div>
  );
}

export function Aptitude() { return <Quiz index={0}/>; }
export function Reasoning() { return <Quiz index={1}/>; }
export function Verbal() { return <Quiz index={2}/>; }

export function Assessment({active}: {active:boolean}) {
  const [item, setItem] = useState(0);
  const [answers, setAnswers] = useState<Record<number,string>>({});
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);
  const expired = seconds === 0;
  useEffect(() => {
    if (!active || !running || expired) return;
    const clock = setInterval(() => setSeconds(s => Math.max(0,s-1)),1000);
    return () => clearInterval(clock);
  }, [active, running, expired]);
  const complete = Object.keys(answers).length;
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-auto font-mono text-lg" role="timer">{seconds === 60 ? "01:00" : "00:"+String(seconds).padStart(2,"0")}</span>
        <Button size="sm" variant="outline" disabled={expired} onClick={() => setRunning(!running)}>
          {running && !expired ? "Stop timer" : <><Play/>Start timer</>}
        </Button>
        <Button aria-label="Reset timer" size="icon" variant="ghost" onClick={() => {setRunning(false); setSeconds(60);}}><RotateCcw/></Button>
      </div>
      <div>
        <p className="mb-2 text-sm text-muted-foreground">{complete} of 3 answered · {expired ? "Time up" : "Sample assessment"}</p>
        <progress className="block h-2 w-full accent-foreground" aria-label="Questions answered" max={3} value={complete}/>
      </div>
      <div className="flex gap-2">
        {samples.map((q,i) => (
          <button key={q.prompt} aria-label={`Question ${i+1}, ${answers[i] ? "answered" : "pending"}`}
            aria-pressed={i === item} onClick={() => setItem(i)} className="flex w-14 items-center justify-center gap-1 rounded-lg border">
            {i+1}{answers[i] && <Check size={14}/>}
          </button>
        ))}
      </div>
      <Choices index={item} answer={answers[item]} choose={answer => setAnswers({...answers,[item]:answer})}/>
    </div>
  );
}
