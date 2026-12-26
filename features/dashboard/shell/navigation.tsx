import { SidebarContent, SidebarFooter } from "@/components/ui/sidebar";
import { Fragment, useState } from "react";
import { Tooltip } from "radix-ui";
import { LayoutDashboard, PanelsTopLeft, LockKeyhole, Braces, Brain, Cpu, Database, ClipboardList,
  Building2, Target, Notebook, Bookmark, ChartNoAxesCombined, CodeXml, Trophy, Contact, Settings, LogOut } from "lucide-react";
import Link from "next/link";

const groups = [
  ["Overview", [["Dashboard",LayoutDashboard],["Portfolio",PanelsTopLeft]]],
  ["Preparation", [["DSA Sheet",Braces],["Aptitude, Reasoning & Verbal",Brain],["Core CS",Cpu],["SQL",Database]]],
  ["Assessments", [["Mock Tests",ClipboardList],["Company Preparation",Building2]]],
  ["Personal Workspace", [["My Goals",Target],["My Notes",Notebook],["Bookmarks",Bookmark],["My Progress",ChartNoAxesCombined]]],
  ["Achievements", [["Coding Profiles",CodeXml],["Rewards",Trophy],["PrepRocket Profile",Contact]]],
  ["Account", [["Settings",Settings],["Sign Out",LogOut]]],
] as const;

type NavigationProps = {
  active: "Dashboard" | "Portfolio" | "DSA Sheet";
  compact?: boolean;
  account: () => void;
  logout: () => void;
  close?: (action: () => void) => void;
};

export function Navigation(props: NavigationProps) {
  return (
    <SidebarContent>
      {/* Reset tooltip timers on mode changes without replacing the scrollport. */}
      <Tooltip.Provider key={props.compact ? "icons" : "labels"} delayDuration={180} disableHoverableContent>
        <NavigationItems {...props} />
      </Tooltip.Provider>
    </SidebarContent>
  );
}

function NavigationItems({active, compact, account, logout, close}: NavigationProps) {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  return (
    <>
      {groups.map(([group, entries]) => {
        const upcoming = group !== "Overview" && group !== "Account" && group !== "Preparation";
        const section = (
          <div role="group" aria-label={group} className="shrink-0 px-2">
            <div className="flex min-h-[clamp(.625rem,2.25cqh,1.5rem)] items-center px-3">
              {compact ? (
                <span aria-hidden className="mx-auto w-4 border-t" />
              ) : (
                <div className="hidden w-full items-center justify-between gap-1 leading-none text-muted-foreground max-lg:flex @3xs/rail:flex">
                  <h2 className="text-[10px] font-medium tracking-[.09em] uppercase">{group}</h2>
                  {upcoming && (
                    <span title="Coming soon" className="flex items-center gap-1 text-[10px]">
                      <LockKeyhole className="size-2.5" aria-hidden />
                      <span className="sr-only">Coming soon</span>
                    </span>
                  )}
                </div>
              )}
            </div>
            {entries.map(([label, Icon]) => {
              const action = label === "Settings" ? account : label === "Sign Out" ? logout : undefined;
              const href = label === "Dashboard" ? "/dashboard" : label === "Portfolio" ? "/dashboard/portfolio" : label === "DSA Sheet" ? "/dashboard/dsa" : undefined;
              const future = !action && !href;
              const title = label + (future ? " · Coming soon" : "");
              const style = "flex min-h-[clamp(1.5rem,4.7cqh,2.75rem)] w-full items-center rounded-lg text-left text-[clamp(.8125rem,1.95cqh,.9375rem)] leading-4 tracking-[-.005em] focus-visible:outline-teal-700 focus-visible:-outline-offset-2 motion-safe:transition-colors dark:focus-visible:outline-teal-300";
              const content = (
                <>
                  <span className="grid w-11 max-w-full shrink-0 place-items-center lg:w-[calc(var(--sidebar-width-icon)-1rem)]">
                    <Icon className="size-[17px] stroke-[1.65]" aria-hidden/>
                  </span>
                  {!compact && (
                    <span className="hidden min-w-0 pr-2 max-lg:block @3xs/rail:block">{label}</span>
                  )}
                </>
              );
              const item = href ? (
                <Link href={href} aria-current={active === label ? "page" : undefined} aria-label={label}
                  className={style + (active === label ? " bg-teal-500/10 font-medium text-teal-800 ring-1 ring-teal-600/15 ring-inset hover:bg-teal-500/15 dark:text-teal-200" : " font-medium hover:bg-muted")}
                  onClick={event => {
                    if (label !== active || location.pathname !== href) return;
                    event.preventDefault();
                    function goToTop() {
                      const main = document.getElementById("workspace");
                      main?.scrollTo(0, 0);
                      main?.focus();
                    }
                    if (close) close(goToTop);
                    else goToTop();
                  }}>
                  {content}
                </Link>
              ) : (
                <button type="button" aria-label={title} aria-disabled={future}
                  className={style + (future ? " cursor-default! text-muted-foreground" : " hover:bg-muted")}
                  onClick={action ? () => close ? close(action) : action : undefined}>
                  {content}
                </button>
              );
              if (!compact) return <Fragment key={label}>{item}</Fragment>;
              return (
                <Tooltip.Root key={label} open={activeTooltip === label}
                  onOpenChange={open => {
                    if (open) setActiveTooltip(label);
                    else setActiveTooltip(current => current === label ? null : current);
                  }}>
                  <Tooltip.Trigger asChild>{item}</Tooltip.Trigger>
                  <Tooltip.Portal>
                    <Tooltip.Content side="right" sideOffset={12}
                      className="z-50 rounded-lg bg-foreground px-3 py-2 text-xs text-background shadow-md">
                      {title}
                    </Tooltip.Content>
                  </Tooltip.Portal>
                </Tooltip.Root>
              );
            })}
          </div>
        );
        return group === "Account"
          ? <SidebarFooter key={group}>{section}</SidebarFooter>
          : <div key={group} className="mb-auto shrink-0">{section}</div>;
      })}
    </>
  );
}
