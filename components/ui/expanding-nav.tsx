"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";

type Item = { label: string; destination: string; icon: LucideIcon };

export function useCurrentDestination(section: string) {
  const path = usePathname();
  const [inside, setInside] = useState(false);
  const [base, id] = section.split("#");
  useEffect(() => {
    if (path !== base) return;
    const target = document.getElementById(id);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setInside(entry.isIntersecting),
      {rootMargin: "-100px 0px -50% 0px"});
    observer.observe(target);
    return () => observer.disconnect();
  }, [base, path, id]);
  return path === base && inside ? section : path;
}

export function ExpandingNav({ items, section }: {items: Item[]; section: string}) {
  const current = useCurrentDestination(section);
  const reduced = useReducedMotion();
  return (
    <nav aria-label="Main" className="flex items-center gap-1">
      {items.map(({ label, destination, icon: Icon }) => {
        const active = current === destination;
        return (
          <Link key={destination} href={destination} prefetch={false} aria-label={label}
            aria-current={active ? destination.includes("#") ? "location" : "page" : undefined}
            className="group relative flex h-11 items-center rounded-full px-3 text-muted-foreground hover:bg-muted hover:text-foreground [&[aria-current]]:bg-muted [&[aria-current]]:text-foreground">
            <Icon aria-hidden="true" size={19} strokeWidth={1.7}/>
            <motion.span initial={false} aria-hidden="true" className="overflow-hidden text-sm font-medium"
              animate={{width: active ? "auto" : 0, opacity: active ? 1 : 0}}
              transition={reduced ? {duration:0} : {type:"spring", stiffness:390, damping:32}}>
              <span className="block pl-2 pr-1">{label}</span>
            </motion.span>
            {!active && <span role="tooltip" className="pointer-events-none invisible absolute top-full left-1/2 mt-3 -translate-x-1/2 rounded-lg border bg-card px-3 py-1.5 text-xs text-foreground shadow-md group-hover:visible group-focus-visible:visible">{label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
