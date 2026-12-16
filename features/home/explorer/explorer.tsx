"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { motion, useInView } from "motion/react";
import { RocketMark } from "@/components/public/brand";
import { Ripple } from "@/components/magicui/ripple";
import { groups, type Feature } from "./catalog";
import { Navigation } from "./navigation";
import styles from "./explorer.module.css";

const preference = "(prefers-reduced-motion: reduce)";
function subscribe(update: () => void) {
  const media = matchMedia(preference);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function Explorer() {
  const container = useRef<HTMLDivElement>(null);
  const visible = useInView(container);
  const reduced = useSyncExternalStore(subscribe, () => matchMedia(preference).matches, () => false);
  const [selected, select] = useState<Feature>(groups[0].items[0]);
  const {title, icon: Icon, demo: Demo} = selected;
  return (
    <div ref={container} className="mt-8 grid items-center gap-6 md:mt-14 md:grid-cols-[minmax(13.25rem,28%)_minmax(0,1fr)] lg:gap-14">
      <Navigation selected={selected} select={select} still={!!reduced}/>
      <div className="relative min-w-0">
        <Ripple aria-hidden="true" data-ripple="" mainCircleSize={320} mainCircleOpacity={0.21}
          numCircles={14} className={styles.rings}
          style={{animationPlayState:visible && !reduced ? "running" : "paused"}}/>
        <div id="feature-preview" role="region" aria-label="Illustrative product preview"
          className="overflow-hidden rounded-2xl border border-foreground/15 bg-card shadow-xl shadow-black/10 dark:shadow-black/40">
          <div className="relative flex h-11 items-center justify-center border-b bg-muted/65">
            <span aria-hidden="true" className="absolute left-4 flex gap-1.5">
              {[1,2,3].map(i => <span key={i} className="size-2 rounded-full bg-muted-foreground/45"/>)}
            </span>
            <span className="flex items-center gap-1.5 text-sm font-semibold tracking-tight"><RocketMark className="size-4"/>PrepRocket</span>
          </div>
          <div className="flex min-h-16 flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-6">
            <h3 aria-live="polite" className="flex items-center gap-2 text-base font-semibold tracking-tight">
              <Icon aria-hidden="true" size={18}/>{title}
            </h3>
            <span className="rounded-full border px-2 py-1 font-mono text-[0.65rem] text-muted-foreground">Preview</span>
          </div>
          <motion.div key={title} initial={reduced ? false : {opacity:0.85,x:6}}
            animate={{opacity:1,x:0}} transition={{duration:reduced ? 0 : 0.24}}
            className={styles.demo} data-active={visible}>
            <Demo active={visible} reduced={!!reduced}/>
          </motion.div>
        </div>
        <div className="mt-3 flex min-h-10 items-center justify-center gap-2 text-center text-xs text-balance text-muted-foreground">
          <p>Illustrative product previews · Includes planned capabilities.</p>
        </div>
      </div>
    </div>
  );
}
