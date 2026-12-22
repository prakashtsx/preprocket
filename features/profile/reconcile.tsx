"use client";

import {useEffect, useRef, useState} from "react";

export function Reconcile({ensure}:{ensure?:()=>Promise<boolean>}) {
  const started = useRef(false);
  const [failed,setFailed] = useState(false);
  useEffect(()=>{
    if (started.current || !ensure) return;
    started.current = true;
    ensure().then(ok=>setFailed(!ok),()=>setFailed(true));
  },[ensure]);
  if (ensure && !failed) return <p role="status" className="mb-3 text-sm">Updating profile…</p>;
  return <p role="alert" className="mb-3 text-sm">
    Profile unavailable.{" "}
    <button className="underline" onClick={()=>window.location.reload()}>Retry</button>
  </p>;
}
