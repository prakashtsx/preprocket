"use client";

// Magic UI Meteors (MIT), adapted for deterministic SSR and footer-local playback.
import { useEffect, useRef } from "react";
import styles from "./meteors.module.css";

// Stagger across the full width, including meteor tails entering from the right.
const trails = Array.from({ length: 24 }, (_, index) => ({
  left: ((index * 53) % 128) + "%",
  animationDelay: -((index * 1.37) % 5) + "s",
  animationDuration: 3.6 + ((index * 7) % 16) / 5 + "s",
}));

export function Meteors() {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = field.current;
    if (!el) return;
    let visible = false;
    const sync = () => el.toggleAttribute("data-running", visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={field} aria-hidden="true" data-meteors=""
        className={`${styles.field} pointer-events-none absolute inset-0 -z-10 overflow-hidden text-zinc-500 dark:text-zinc-300 motion-reduce:hidden`}>
      {trails.map(style => <span key={style.left} style={style} />)}
    </div>
  );
}
