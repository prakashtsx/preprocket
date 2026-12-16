"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

// Keep server content visible before hydration. Enhance only the first entrance.
export function BlurFade({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  return (
    <motion.div ref={ref} initial={false}
      animate={visible && !reduced
        ? { opacity: [0.8, 1], y: [6, 0], filter: ["blur(2px)", "blur(0px)"] }
        : { opacity: 1, y: 0, filter: "none" }}
      transition={{delay: reduced ? 0 : delay, duration: 0.4, ease: "easeOut"}}>
      {children}
    </motion.div>
  );
}
