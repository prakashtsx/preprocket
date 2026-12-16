import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { groups, type Feature } from "./catalog";

export function Navigation({selected, select, still}: {
  selected: Feature; select: (item: Feature) => void; still: boolean;
}) {
  return (
    <div role="group" aria-label="Workspace previews"
      className="flex gap-5 overflow-x-auto p-2 [scrollbar-width:thin] md:block md:space-y-5 md:overflow-visible"
      onKeyDown={event => {
        const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
        const i = buttons.indexOf(event.target as HTMLButtonElement);
        const next: Record<string, number> = {
          ArrowLeft: i-1, ArrowUp: i-1, ArrowRight: i+1, ArrowDown: i+1,
          Home: 0, End: buttons.length-1,
        };
        if (!(event.key in next)) return;
        event.preventDefault();
        const target = buttons[(next[event.key]+buttons.length)%buttons.length];
        target.focus({preventScroll:true});
        target.click();
      }}>
      {groups.map(group => (
        <div key={group.label} role="group" aria-label={group.label} className="shrink-0">
          <p className="mb-2 px-3 font-mono text-[0.65rem] font-medium tracking-widest text-muted-foreground uppercase">{group.label}</p>
          <div className="flex gap-1 md:flex-col">
            {group.items.map(item => {
              const active = item === selected;
              return (
                <button key={item.title} type="button" aria-pressed={active} aria-controls="feature-preview"
                  onClick={event => {
                    select(item);
                    event.currentTarget.scrollIntoView({block:"nearest", inline:"nearest"});
                  }}
                  className="relative isolate flex min-h-11 items-center gap-2 rounded-xl px-3 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground aria-pressed:text-foreground lg:gap-3 lg:px-4 lg:text-base">
                  {active && <motion.span layoutId="workspace-selection" aria-hidden="true"
                    transition={still ? {duration:0} : {type:"spring",stiffness:420,damping:36}}
                    className="absolute inset-0 -z-10 rounded-xl border bg-muted shadow-sm" />}
                  <item.icon aria-hidden="true" size={19} className="shrink-0" strokeWidth={1.7}/>
                  {item.title}
                  <ChevronRight size={16} aria-hidden="true" className={active ? "ml-auto shrink-0" : "invisible ml-auto shrink-0"}/>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
