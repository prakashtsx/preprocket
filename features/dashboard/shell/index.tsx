"use client";

import { useClerk, useUser } from "@clerk/nextjs";
import { Avatar, DropdownMenu as Menu } from "radix-ui";
import { ChevronDown, UserRound, Settings, LogOut, Contact } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { RocketMark } from "@/components/public/brand";
import { ThemeToggle } from "@/components/theme/toggle";
import { Sidebar, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Navigation } from "./navigation";

// Keep the public site’s tokens untouched. Radix menus render outside the shell.
export const palette = [
  "[--background:#fafafa] [--card:#ffffff] [--elevated:#ffffff] [--muted:#f4f4f5]",
  "[--foreground:#191b20] [--muted-foreground:#565d69] [--border:#e4e4e7]",
  "dark:[--background:#09090b] dark:[--card:#111113] dark:[--elevated:#18181b] dark:[--muted:#212329]",
  "dark:[--foreground:#f2f3f5] dark:[--muted-foreground:#a6abb5] dark:[--border:#27272a]",
  "font-sans text-foreground tabular-nums",
].join(" ");

export function Identity({owner}:{owner:string}) {
  const {user} = useUser();
  const current = user?.id===owner ? user : undefined;
  return <>
    <Avatar.Root className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border bg-muted text-muted-foreground">
      {current?.hasImage && <Avatar.Image className="size-full object-cover" src={current.imageUrl} alt=""/>}
      <Avatar.Fallback><UserRound className="size-4" aria-hidden/></Avatar.Fallback>
    </Avatar.Root>
    <span className="truncate">{current?.fullName?.trim() || "Student"}</span>
  </>;
}

export function Shell({owner, compact:initial, children, active="Dashboard", headingFont=""}:{
  owner:string; compact:boolean; children:ReactNode; active?:"Dashboard" | "Portfolio" | "DSA Sheet"; headingFont?:string;
}) {
  const [compact,setCompact]=useState(initial);
  const [failure,setFailure]=useState(false);
  const [signingOut,setSigningOut]=useState(false);
  const [pending,setPending]=useState<()=>void>();
  const clerk=useClerk();
  function toggle(){
    setCompact(!compact);
    try {
      document.cookie=`prep-sidebar=${compact?"expanded":"compact"}; Path=/dashboard; Max-Age=31536000; SameSite=Lax${location.protocol==="https:"?"; Secure":""}`;
    } catch { /* Keep the current view usable when cookies are blocked. */ }
  }
  function account(){clerk.openUserProfile();}
  async function logout(){
    if(signingOut) return;
    setSigningOut(true);
    setFailure(false);
    try { await clerk.signOut({redirectUrl:"/"}); }
    catch { setFailure(true); }
    finally { setSigningOut(false); }
  }
  const actions = [
    ["My Profile",Contact,()=>document.getElementById("profile")?.focus()],
    ["Settings",Settings,account],["Manage Account",UserRound,account],["Sign Out",LogOut,logout],
  ] as const;

  return <div className={`${palette} ${headingFont} [&_h1]:font-[family-name:var(--workspace-heading)] [&_h2]:font-[family-name:var(--workspace-heading)] relative flex h-dvh min-h-0 min-w-0 flex-none flex-col bg-background [--sidebar-width:18rem] [--sidebar-width-icon:4.5rem]`}>
    <a className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-4" href="#workspace">Skip to content</a>
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b bg-card px-4 py-3 lg:px-5">
      <div className="flex items-center gap-3 max-sm:w-full max-sm:justify-between">
        <Link href="/dashboard" aria-label="PrepRocket dashboard"
          onClick={() => document.getElementById("workspace")?.scrollTo(0, 0)}
          className="flex items-center rounded-md text-[19px] font-semibold tracking-[-.045em]">
          <RocketMark className="size-8 shrink-0 text-teal-700 dark:text-teal-300"/>
          <span className={`grid whitespace-nowrap motion-safe:transition-[grid-template-columns] motion-safe:duration-150 ${
            compact ? "lg:grid-cols-[0fr] lg:motion-safe:delay-50" : "lg:grid-cols-[1fr]"
          }`}>
            <span className={`overflow-hidden motion-safe:transition-[opacity,visibility] motion-safe:duration-50 ${
              compact ? "lg:invisible lg:opacity-0" : "lg:motion-safe:delay-150"
            }`}>
              <span className="pl-2">PrepRocket</span>
            </span>
          </span>
        </Link>
        <SidebarTrigger compact={compact} toggle={toggle}>
          {close=><Navigation active={active} account={account} logout={logout} close={close}/>}
        </SidebarTrigger>
      </div>
      <div className="ml-auto flex min-w-0 items-center gap-3 [&>button:first-child]:rounded-lg [&>button:first-child]:border-transparent [&>button:first-child]:shadow-none">
        <ThemeToggle/>
        <Menu.Root>
          <Menu.Trigger className="group flex min-w-0 items-center gap-2.5 rounded-lg pr-2 text-[13px] font-medium hover:bg-muted data-[state=open]:bg-muted motion-safe:transition-colors sm:max-w-64" aria-label="Profile menu">
            <Identity owner={owner}/><ChevronDown className="size-3.5 shrink-0 text-muted-foreground group-data-[state=open]:rotate-180 motion-safe:transition-transform"/>
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Content align="end" sideOffset={10} collisionPadding={12}
              className={`${palette} z-50 max-h-(--radix-dropdown-menu-content-available-height) w-60 origin-top-right overflow-y-auto rounded-xl border bg-(--elevated) p-1.5 shadow-lg shadow-black/10 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-150`}
              onCloseAutoFocus={e=>{
                if(pending){
                  e.preventDefault();
                  pending();
                  setPending(undefined);
                }
              }}>
              <Menu.Label className="mb-1 flex items-center gap-2 border-b p-3 text-sm font-medium [&>span:last-child]:whitespace-normal [&>span:last-child]:wrap-anywhere">
                <Identity owner={owner}/>
              </Menu.Label>
              {actions.map(([label,Icon,action])=><Menu.Item key={label} onSelect={()=>{setPending(()=>action);}}
                className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-[13px] outline-none data-highlighted:bg-muted data-highlighted:ring-1 data-highlighted:ring-inset data-highlighted:ring-border">
                <Icon className="size-4"/>{label}
              </Menu.Item>)}
            </Menu.Content>
          </Menu.Portal>
        </Menu.Root>
      </div>
    </header>
    {failure && <p role="alert" className="p-2 text-center">Sign-out failed. Your session may still be active. <button className="underline" onClick={logout}>Try again</button></p>}
    <div className="flex min-h-0 min-w-0 flex-1">
      <Sidebar compact={compact}><Navigation active={active} compact={compact} account={account} logout={logout}/></Sidebar>
      <SidebarInset>
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-7 sm:py-8 xl:px-9">{children}</div>
      </SidebarInset>
    </div>
  </div>;
}
