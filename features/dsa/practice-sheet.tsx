"use client";

import { useState, useTransition } from "react";
import { Bookmark, CheckCheck, NotebookPen, RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CompanyPopover } from "./company-tags";
import { companyNames } from "./companies";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PlatformMark } from "@/features/dashboard/platform-mark";
import { palette } from "@/features/dashboard/shell";

import { empty, levels, matches, progress } from "./model";
import type { Change, Entry, Question, Result, Snapshot } from "./schema";
import { difficultyColor } from "./summary";

type Save = (input:Change) => Promise<Result>;
const messages = {
  denied:"Your session has changed. Sign in again.",
  stale:"This question changed in another tab. Copy any draft and reload before editing.",
  unavailable:"Couldn’t confirm the save. Keep a copy of your draft and reload to check progress.",
  invalid:"Check the question and note, then try again.",
};
const field = "h-10 min-w-0 rounded-lg border bg-card px-3 text-sm focus-visible:outline-teal-600";
const active = "aria-pressed:bg-teal-500/10 aria-pressed:text-teal-800 dark:aria-pressed:text-teal-200";

function PracticeLinks({question:q}: {question:Question}) {
  if (!q.leetcode && !q.gfg) return <span className="text-xs text-muted-foreground" title="The practice destination needs manual review">Link pending</span>;
  return <div className="flex items-center gap-1">
    {(["LeetCode","GeeksforGeeks"] as const).map(platform=>{
      const slug = platform === "LeetCode" ? q.leetcode : q.gfg;
      if (!slug) return null;
      const href = platform === "LeetCode" ? "https://leetcode.com/problems/"+slug+"/" :
        "https://www.geeksforgeeks.org/problems/"+slug+"/1";
      return <a key={platform} href={href} target="_blank" rel="noopener noreferrer"
        aria-label={"Practice "+q.title+" on "+platform+" (new tab)"} title={"Practice on "+platform}
        className="grid size-9 place-items-center rounded-lg border hover:bg-muted">
        <PlatformMark platform={platform}/>
      </a>;
    })}
  </div>;
}

function QuestionRow({question:q, entry, disabled, submit, error}: {
  question:Question; entry:Entry; disabled:boolean;
  submit:(input:Change, onSuccess?:()=>void)=>void; error?:string;
}) {
  const [open,setOpen] = useState(false);
  const [draft,setDraft] = useState(entry.note);
  const {revision, completed, bookmarked, note, revisit, reviews, lastReview} = entry;
  const current = {id:q.id, revision, completed, bookmarked, note, revisit, reviewed:false};
  return <tr className="grid grid-cols-[2rem_minmax(0,1fr)_2.5rem_2.5rem_2.5rem] items-center gap-y-3 px-3 py-4 hover:bg-muted/30 xl:table-row xl:[&>td]:px-2 xl:[&>td]:py-3">
    <td className="text-center">
      <input className="size-4 cursor-pointer accent-teal-600 disabled:cursor-default" type="checkbox"
        aria-label={"Complete "+q.title} checked={completed} disabled={disabled}
        onChange={event=>submit({...current,completed:event.target.checked})}/>
    </td>
    <td className="col-span-4 min-w-0 font-medium wrap-anywhere">
      {q.title}
      {reviews>0 && <span className="mt-1 block text-xs font-normal text-muted-foreground">Reviewed {reviews}× · {lastReview}</span>}
      {error && !open && <p role="alert" className="mt-1 text-xs">{error}</p>}
    </td>
    <td className={"col-span-2 text-xs font-medium "+difficultyColor[q.difficulty]}>{q.difficulty}</td>
    <td className="col-span-3"><CompanyPopover names={q.companies} title={q.title}/></td>
    <td className="col-span-2"><PracticeLinks question={q}/></td>
    <td>
        <Button variant="ghost" size="icon" className={active} disabled={disabled}
          title={bookmarked?"Remove bookmark":"Bookmark"} aria-label={"Bookmark "+q.title}
          aria-pressed={bookmarked} onClick={()=>submit({...current,bookmarked:!bookmarked})}>
          <Bookmark className={bookmarked?"fill-current":""}/>
        </Button>
    </td>
    <td>
        <Sheet open={open} onOpenChange={value=>{if(value) setDraft(note); setOpen(value)}}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className={note?"bg-teal-500/10 text-teal-800 dark:text-teal-200":""}
              title={note?"Edit note":"Add note"} aria-label={"Notes for "+q.title} disabled={disabled}>
              <NotebookPen/>
            </Button>
          </SheetTrigger>
          <SheetContent className={palette+" w-full overflow-auto p-6 motion-reduce:animate-none"}>
            <SheetTitle className="pr-8 wrap-anywhere">{q.title}</SheetTitle>
            <SheetDescription>Only you can see this note.</SheetDescription>
            <label className="text-sm font-medium">Personal notes
              <textarea rows={10} maxLength={2000} value={draft} disabled={disabled}
                onChange={event=>setDraft(event.target.value)}
                placeholder="Approach, edge cases, complexity…"
                className="mt-2 w-full rounded-lg border bg-card p-3 font-normal"/>
            </label>
            <span className="text-right text-xs text-muted-foreground">{draft.length} / 2000</span>
            {error && <p role="alert" className="text-sm">{error}</p>}
            <Button disabled={disabled || draft===note} onClick={()=>submit({...current,note:draft},()=>setOpen(false))}>
              Save note
            </Button>
          </SheetContent>
        </Sheet>
    </td>
    <td className={revisit?"col-span-full":""}>
      <div className="flex flex-wrap items-center gap-1">
        <Button variant="ghost" size="icon" className={active} disabled={disabled}
          title={revisit?"Remove from revision":"Add to revision"} aria-label={"Revise "+q.title}
          aria-pressed={revisit} onClick={()=>submit({...current,revisit:!revisit})}>
          <RotateCcw/>
        </Button>
        {revisit && <Button size="sm" variant="outline" disabled={disabled} onClick={()=>submit({...current,reviewed:true})}>
          <CheckCheck/>Mark reviewed
        </Button>}
      </div>
    </td>
  </tr>;
}

export function PracticeSheet({questions,initial,save,title}: {
  questions:Question[]; initial:Snapshot|null; save:Save; title:string;
}) {
  const [data,setData] = useState(initial);
  const [query,setQuery] = useState("");
  const [difficulty,setDifficulty] = useState("");
  const [company,setCompany] = useState("");
  const companies = companyNames(questions.flatMap(q=>q.companies)).sort();
  const [status,setStatus] = useState("");
  const [failure,setFailure] = useState<{id:string; message:string}>();
  const [pending,start] = useTransition();
  const entries = new Map(data?.entries.map(entry=>[entry.id,entry]));
  const visible = questions.filter(q=>matches(q,entries.get(q.id),query,difficulty,status,company));
  const count = visible.length;
  const p = progress(questions,entries);
  const overall = data && progress(data.questions,entries);

  function submit(input:Change, onSuccess?:()=>void) {
    if (pending || !data) return;
    setFailure(undefined);
    start(async()=>{
      let response:Result;
      try { response = await save(input); }
      catch { response = {status:"unavailable"}; }
      if (response.status === "ok") {
        setData(response.data);
        onSuccess?.();
      } else {
        if (response.status==="denied") setData(null);
        setFailure({id:input.id, message:messages[response.status]});
      }
    });
  }

  return <div className="mx-auto max-w-6xl space-y-6">
    <div>
      <h1 className="text-3xl font-bold tracking-tight wrap-anywhere">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">Completion is self-reported. Only the first completion of each question counts toward your streak.</p>
    </div>
    {data && overall ? <section aria-label="Topic progress" className="space-y-2">
      <div className="flex flex-wrap justify-between gap-2 text-sm">
        <strong>{p.done} / {p.total} done · {p.percent}%</strong>
        <span className="text-muted-foreground">Overall DSA · {overall.done} / {overall.total}</span>
      </div>
      <div role="progressbar" aria-label={title} aria-valuenow={p.percent} className="h-2 overflow-hidden rounded-full bg-muted">
        <div style={{width:p.percent+"%"}} className="h-full rounded-full bg-teal-600 motion-safe:transition-all dark:bg-teal-400"/>
      </div>
    </section> : <div role="alert" className="rounded-xl border bg-card p-4 text-sm">
      {failure?.message ?? "Question bank preview · Progress is unavailable and saving is disabled."}
      <button className="ml-2 underline" onClick={()=>location.reload()}>Reload</button>
    </div>}
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-lg font-semibold">Questions</h2>
      <span role="status" className="text-xs text-muted-foreground">
        {pending ? "Saving…" : count+" of "+questions.length+" questions"}
      </span>
    </div>
    <div className="-mt-2 flex flex-wrap gap-2">
      <label className="relative min-w-0 flex-[2_1_16rem]">
        <Search aria-hidden className="absolute top-3 left-3 size-4 text-muted-foreground"/>
        <input type="search" aria-label="Search questions" placeholder="Search questions, topics or patterns"
          value={query} onChange={event=>setQuery(event.target.value)} className={field+" w-full pl-9"}/>
      </label>
      <select aria-label="Difficulty" className={field+" grow"} value={difficulty} onChange={e=>setDifficulty(e.target.value)}>
        <option value="">All difficulties</option>
        {levels.map(level=><option key={level}>{level}</option>)}
      </select>
      <select aria-label="Company" className={field+" max-w-full grow"} value={company} onChange={e=>setCompany(e.target.value)}>
        <option value="">All companies</option>
        {companies.map(name=><option key={name}>{name}</option>)}
      </select>
      <select aria-label="Progress filter" className={field+" grow"} disabled={!data} value={status} onChange={e=>setStatus(e.target.value)}>
        <option value="">All questions</option>
        {["Pending","Completed","Bookmarked","To revise","With notes"].map(name=><option key={name}>{name}</option>)}
      </select>
    </div>
    {failure && data && <p className="text-sm">{failure.message} <button className="underline" onClick={()=>location.reload()}>Reload</button></p>}
    {count ? <div className="rounded-xl border bg-card">
      <table className="block w-full text-left text-sm xl:table">
        <caption className="sr-only">{title} practice questions</caption>
        <thead className="max-xl:sr-only">
          <tr className="border-b text-xs text-muted-foreground">
            {["Done","Problem","Difficulty","Companies","Practice","Save","Notes","Revise"].map(label=>
              <th key={label} scope="col" className={"px-2 py-3 font-medium "+(label==="Problem"?"w-full":"")}>{label}</th>)}
          </tr>
        </thead>
        <tbody className="block divide-y xl:table-row-group">
          {visible.map(q=><QuestionRow key={q.id} question={q} entry={entries.get(q.id) ?? {...empty,id:q.id}}
            disabled={pending || !data} submit={submit} error={failure?.id===q.id ? failure.message : undefined}/>)}
        </tbody>
      </table>
    </div> : <div className="rounded-xl border border-dashed p-8 text-center text-sm">
      {questions.length ? <>No questions match these filters.
        <Button variant="link" onClick={()=>{setQuery("");setDifficulty("");setCompany("");setStatus("")}}>Clear filters</Button>
      </> : "Questions for this topic are coming soon."}
    </div>}
  </div>;
}
