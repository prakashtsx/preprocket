import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {ArrowLeft, Copy, Download, ExternalLink, LockKeyhole, Share2} from "lucide-react";
import {RocketMark} from "@/components/public/brand";
import type {PortfolioData} from "./model";
import {cardContent,drawCard,type Content} from "./draw-card";

export function CardStudio({data}:{data:PortfolioData}){
  const [placement,setPlacement]=useState(false);
  const content=cardContent(data,placement);
  const toggles=<div role="group" aria-label="Card type" className="mb-4 grid grid-cols-2 gap-1 rounded-xl border bg-muted p-1 text-[13px] font-medium">
          {["Problem Solving","Placement Preparation"].map((label,i)=>
            <button key={label} aria-pressed={placement===!!i} onClick={()=>setPlacement(!!i)}
              className="rounded-lg px-2 py-2 text-muted-foreground motion-safe:transition-colors hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm">{label}</button>)}
        </div>;
  return <Preview key={JSON.stringify(content)} content={content} toggles={toggles}/>;
}

function Preview({content,toggles}:{content:Content;toggles:ReactNode}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const logo=useRef<HTMLDivElement>(null);
  const [status,setStatus]=useState<"drawing"|"ready"|"avatar"|"failed"|"saving"|"download-error">("drawing");
  useEffect(()=>{
    const current=canvas.current!;
    let alive=true;
    drawCard(current,logo.current!.querySelector("svg")!,content).then(ok=>{
      if(alive)setStatus(ok?"ready":"avatar");
    }).catch(()=>{if(alive)setStatus("failed")});
    return ()=>{alive=false};
  },[content]);

  function download(){
    const current=canvas.current;
    if(!current) return;
    setStatus("saving");
    try{
      current.toBlob(blob=>{
        if(!current.isConnected)return;
        if(!blob){setStatus("download-error");return}
        const href=URL.createObjectURL(blob);
        const anchor=document.createElement("a");
        anchor.href=href;
        anchor.download="PrepRocket-"+content.title.replace(" ","-")+".png";
        anchor.click();
        setTimeout(()=>URL.revokeObjectURL(href),30000);
        setStatus("ready");
      },"image/png");
    }catch{setStatus("download-error")}
  }
  const description=[content.name,content.username,content.title,...content.metrics.map(m=>m.label+" "+m.value),
    ...content.platforms,content.details,...content.skills].filter(Boolean).join(", ");
  return <div className="@container/studio">
    <Link href="/dashboard/portfolio" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={16}/> Portfolio</Link>
    <div className="mx-auto mt-5 grid max-w-[1050px] items-center gap-8 @min-[640px]/studio:grid-cols-[1.2fr_1fr]">
      <div id="profile" tabIndex={-1} className="mx-auto w-full max-w-[420px]">
        {toggles}
        <canvas ref={canvas} role="img" aria-label={description} width={1260} height={1800}
          className="aspect-[7/10] w-full rounded-xl bg-muted shadow-xl shadow-black/10"/>
      </div>
      <section className="mx-auto w-full max-w-96">
        <div ref={logo}><RocketMark className="mb-6 size-14 text-teal-700 dark:text-teal-300"/></div>
        <h1 className="text-xl font-semibold">Share your
          <span className="mt-1 block wrap-anywhere text-[clamp(1.55rem,5cqw,2.65rem)] leading-tight font-bold tracking-[-.05em]">#PrepRocketCard</span>
        </h1>
        <p className="mt-2 text-muted-foreground">With friends and recruiters.</p>
        <button disabled={status!=="ready" && status!=="download-error"} onClick={download}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-teal-800 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-900 disabled:opacity-60 dark:bg-teal-300 dark:text-teal-950 dark:hover:bg-teal-200">
          <Download size={16}/> Download PNG
        </button>
        {(status==="drawing" || status==="saving") && <p role="status">Preparing {status==="saving"?"PNG":"card"}…</p>}
        {status==="avatar" && <p role="alert">Your avatar could not be exported. Download unavailable.</p>}
        {status==="failed" && <p role="alert">Card assets unavailable. Reload to retry.</p>}
        {status==="download-error" && <p role="alert">PNG creation failed. Please try again.</p>}
        <p className="mt-6 flex items-center gap-2 border-t pt-5 text-sm text-muted-foreground"><LockKeyhole size={15}/> Private · Public sharing unavailable</p>
        <div className="mt-3 grid gap-2">
          {([["Copy link",Copy],["Open public card",ExternalLink],["Share on LinkedIn",Share2]] as const).map(([label,Icon])=>
            <button disabled className="flex items-center gap-3 rounded-lg border bg-card px-4 py-3 text-sm text-muted-foreground disabled:cursor-not-allowed" key={label}><Icon size={16}/>{label}</button>)}
        </div>
      </section>
    </div>
  </div>;
}
