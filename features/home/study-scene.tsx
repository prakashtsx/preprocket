"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Binary, Brain, Building2, Calculator, ClipboardCheck, Database } from "lucide-react";
import { RocketMark } from "@/components/public/brand";
import styles from "./connections.module.css";

const examples = [
  [Binary, "DSA", "Binary Search completed", "left-[20%] top-0"],
  [Database, "Core CS", "DBMS revision completed", "right-[20%] top-0"],
  [Calculator, "Aptitude", "Daily practice goal achieved", "left-0 top-[22%]"],
  [Brain, "Logical Reasoning", "Practice session completed", "right-0 top-[22%]"],
  [ClipboardCheck, "Mock Tests", "Assessment completed", "left-0 top-[61%]"],
  [Building2, "Company Prep", "Infosys preparation roadmap", "right-0 top-[61%]"],
] as const;

export function StudyScene() {
  const scene = useRef<HTMLDivElement>(null);
  const onScreen = useInView(scene);
  const visible = useInView(scene, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const play = visible && !reduced;
  return (
    <figure className="relative mx-auto mt-8 max-w-6xl lg:mt-12">
      <figcaption className="mb-5 text-xs font-medium text-muted-foreground">
        Illustrative milestones · Planned features
      </figcaption>
      <div className="relative">
        <div ref={scene} className="relative aspect-[2/1] lg:aspect-[2.45/1]">
          <div aria-hidden="true">
            <span className="absolute top-[17%] left-1/2 z-10 grid size-[clamp(2.5rem,7vw,5rem)] -translate-1/2 place-items-center rounded-[30%] bg-foreground text-background shadow-[0_0_54px_var(--input)] ring-4 ring-foreground/10">
              <RocketMark className="size-3/5" />
            </span>
            {/* Match the artwork's horizontal inset. Each curve starts at a student. */}
            <svg viewBox="0 0 1000 500" preserveAspectRatio="none"
              data-connections={onScreen ? "running" : "paused"}
              className={styles.connections}>
              <path d="M196 316 Q290 85 500 85" />
              <path d="M400 362 Q421 110 500 85" />
              <path d="M615 360 Q586 110 500 85" />
              <path d="M813 301 Q701 85 500 85" />
            </svg>
          </div>
          <motion.div initial={false} animate={play ? {opacity:[0.6,1],y:[10,0]} : {opacity:1,y:0}}
            transition={{duration:0.65}} className="absolute inset-x-0 bottom-0 lg:inset-x-[10%]">
            <Image src="/study-group.svg" width={1000} height={310}
              className="w-full" alt="Four students coding, solving a geometry problem, taking notes and reading together."/>
          </motion.div>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-left sm:grid-cols-3 lg:mt-0 lg:block">
          {examples.map(([Icon, topic, result, position], index) => (
            <motion.li key={topic} initial={false}
              animate={play ? {opacity:[0.65,1], y:[8,0]} : {opacity:1,y:0}}
              transition={{delay: 0.12 * index, duration: 0.5}}
              className={`rounded-xl border bg-card/95 p-3 shadow-lg shadow-black/5 sm:flex sm:items-center sm:gap-3 lg:absolute lg:w-[19%] ${position}`}>
              <Icon aria-hidden="true" strokeWidth={1.65} className="mb-2 size-5 shrink-0 sm:mb-0"/>
              <div>
                <p className="text-xs font-semibold">{topic}</p>
                <p className="mt-1 text-xs text-muted-foreground">{result}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
