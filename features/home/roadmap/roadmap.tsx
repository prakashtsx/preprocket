"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "motion/react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { stages } from "./stages";
import styles from "./roadmap.module.css";

export function Roadmap({headingFont, children}: {headingFont: string; children: ReactNode}) {
  const container = useRef<HTMLDivElement>(null);
  const visible = useInView(container);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const update = () => setHidden(document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return (
    <>
      <div className="relative mx-auto w-fit">
        <p className="font-mono text-[0.7rem] tracking-[.18em] text-muted-foreground">HOW IT WORKS</p>
      </div>
      {children}
      <div ref={container} className={styles.wave} data-running={visible && !hidden}>
        <AnimatedBeam containerRef={container} className={styles.beam}/>
        <ol className="relative grid auto-rows-fr gap-y-7 px-1 md:grid-cols-4 md:px-0">
          {stages.map(({icon:Icon,title,description},i) => (
            <li key={title} className="flex min-w-0 items-center gap-4 text-left md:block md:px-2 lg:px-4 md:text-center md:even:pt-28 lg:even:pt-36">
              <span className={styles.icon} data-stage="" style={{animationDelay:`-${8-i*2.5}s`}}>
                <Icon aria-hidden="true" strokeWidth={1.65} className="relative size-6 lg:size-7"/>
              </span>
              <div className="min-w-0 md:mt-5">
                <span className="font-mono text-xs tracking-widest text-muted-foreground">0{i+1}</span>
                <h3 className={`${headingFont} mt-1.5 text-[clamp(1.625rem,5vw,1.875rem)] leading-[1.1] font-normal text-balance wrap-anywhere md:text-[clamp(1.875rem,2.55vw,2.25rem)]`}>{title}</h3>
                <p className="mt-2.5 max-w-60 text-sm leading-relaxed text-balance text-muted-foreground md:mx-auto lg:text-[0.9375rem]">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
