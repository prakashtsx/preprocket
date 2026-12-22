"use client";

import {useRef, useState} from "react";
import {Button} from "@/components/ui/button";
import type {Fields} from "./validation";
import type {SaveResult} from "./actions";

const labels:Record<keyof Fields,string> = {
  username:"Username", bio:"Biography", location:"Location", institution:"Institution",
  education:"Education", github_url:"GitHub URL", linkedin_url:"LinkedIn URL", website_url:"Website URL",
  skills:"Skills (one per line)", target_companies:"Target companies (one per line)",
  placement_goal:"Placement goal", time_zone:"Time zone",
};
const keys = Object.keys(labels) as (keyof Fields)[];
type Props = {initial:Fields; save:(fields:unknown)=>Promise<SaveResult>};

export function Editor({initial,save}:Props) {
  const [open,setOpen] = useState(false);
  const saveDraft = useRef(save);
  const [busy,setBusy] = useState(false);
  const [result,setResult] = useState<SaveResult>();
  const toggle = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
    requestAnimationFrame(()=>toggle.current?.focus());
  }
  if (!open) return <div>
    <Button ref={toggle} variant="outline" className="w-full"
      onClick={()=>{saveDraft.current=save;setResult(undefined);setOpen(true)}}>Edit profile</Button>
    {result?.status === "saved" && <p role="status">Profile saved.</p>}
  </div>;

  return <form className="grid min-w-0 gap-3" onSubmit={async event=>{
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const fields = Object.fromEntries(keys.map(key=>{
      const value = String(data.get(key) ?? "");
      return [key, Array.isArray(initial[key]) ? (value.trim() ? value.trim().split(/\r?\n/) : []) : value];
    }));
    setBusy(true);
    setResult(undefined);
    try {
      const response = await saveDraft.current(fields);
      if (!form.isConnected) return;
      setResult(response);
      if (response.status === "saved") close();
      if (response.status === "denied") window.location.reload();
      if (response.status === "invalid" && response.field) {
        const control = form.elements.namedItem(response.field);
        if (control instanceof HTMLElement) control.focus();
      }
    } catch {
      setResult({status:"unavailable"});
    } finally {
      setBusy(false);
    }
  }}>
    {keys.map(key=>{
      const value = initial[key];
      const invalid = result?.status === "invalid" && result.field === key;
      const props = {
        name:key, defaultValue:Array.isArray(value) ? value.join("\n") : value ?? "",
        className:"mt-1 w-full min-w-0 rounded-md border bg-background p-2 text-sm focus-visible:outline-2 focus-visible:outline-teal-600",
        "aria-invalid":invalid,"aria-describedby":invalid ? "profile-error" : undefined,
        readOnly:busy,
      };
      return <label key={key} className="min-w-0 text-xs font-medium">
        {labels[key]}
        {Array.isArray(value) || key==="bio" || key==="placement_goal"
          ? <textarea rows={3} {...props}/> : <input {...props} list={key==="time_zone"?"profile-zones":undefined}/>}
      </label>;
    })}
    <datalist id="profile-zones">
      <option value="UTC"/>
      {Intl.supportedValuesOf("timeZone").map(zone=><option key={zone} value={zone}/>)}
    </datalist>
    {result && result.status !== "saved" && <p role="alert" id="profile-error">
      {result.status === "invalid" ? result.message :
        result.status === "stale" ? "This profile changed elsewhere. Copy your draft before reloading." :
        result.status === "denied" ? "Please sign in again." : "Save unconfirmed. Check your connection and try again."}
    </p>}
    {result?.status === "stale" && <Button type="button" variant="outline" onClick={()=>window.location.reload()}>Reload profile</Button>}
    <div className="flex flex-wrap gap-2">
      <Button type="submit" disabled={busy || result?.status==="stale"}>{busy?"Saving…":"Save"}</Button>
      <Button type="button" variant="outline" disabled={busy} onClick={close}>Cancel</Button>
    </div>
  </form>;
}
