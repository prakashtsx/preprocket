"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PanelLeft, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./sheet";
import { Button } from "./button";

// Shell owns the preference. The sidebar and inset share the row beneath the header.
export function Sidebar({compact, children}: {compact: boolean; children: ReactNode}) {
  return (
    <aside
      id="sidebar"
      data-state={compact ? "collapsed" : "expanded"}
      className={`relative hidden min-h-0 shrink-0 border-r bg-card motion-safe:transition-[width] motion-safe:duration-200 lg:flex ${
        compact ? "w-(--sidebar-width-icon)" : "w-(--sidebar-width)"
      }`}
    >
      {children}
    </aside>
  );
}

export function SidebarContent({children}: {children: ReactNode}) {
  // Size rows against the space left by the header. Overflow remains a
  // keyboard-safe fallback when zoom leaves less than a minimum target per row.
  return (
    <nav aria-label="Workspace"
      className="[container-name:rail] [container-type:size] relative flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overscroll-contain">
      {children}
    </nav>
  );
}

export function SidebarFooter({children}: {children: ReactNode}) {
  return <div className="mt-auto shrink-0 border-t">{children}</div>;
}

export function SidebarInset({children}: {children: ReactNode}) {
  return (
    <main id="workspace" tabIndex={-1}
      className="relative min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain focus-visible:-outline-offset-2">
      {children}
    </main>
  );
}

export function SidebarTrigger({compact, toggle, children}: {
  compact:boolean; toggle:()=>void; children:(close:(action:()=>void)=>void)=>ReactNode;
}) {
  const [open,setOpen] = useState(false);
  const desktop = useRef<HTMLButtonElement>(null);
  const [afterClose,setAfterClose] = useState<()=>void>();
  useEffect(()=>{
    if (!open) return;
    const media = window.matchMedia("(min-width: 64rem)");
    function resize() {
      if (media.matches) {
        setAfterClose(() => () => desktop.current?.focus());
        setOpen(false);
      }
    }
    media.addEventListener("change",resize);
    return ()=>media.removeEventListener("change",resize);
  },[open]);
  return <>
    <Button ref={desktop} size="icon" variant="ghost" className="hidden text-muted-foreground hover:text-foreground lg:flex" onClick={toggle}
      aria-label={compact ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!compact} aria-controls="sidebar">
      <PanelLeft className="size-5"/>
    </Button>
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button size="icon" variant="ghost" className="lg:hidden" aria-label="Open navigation"><Menu className="size-5"/></Button>
      </SheetTrigger>
      <SheetContent side="left" aria-describedby={undefined} className="w-[min(20rem,95vw)] gap-0"
        onCloseAutoFocus={event=>{
          if (afterClose) {
            event.preventDefault();
            afterClose();
            setAfterClose(undefined);
          }
        }}>
        <SheetTitle className="shrink-0 border-b p-5">Navigation</SheetTitle>
        {children(action => { setAfterClose(() => action); setOpen(false); })}
      </SheetContent>
    </Sheet>
  </>;
}
