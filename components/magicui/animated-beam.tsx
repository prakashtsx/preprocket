"use client";

import { useEffect, useState, type RefObject } from "react";
import { cn } from "@/lib/utils";

interface AnimatedBeamProps {
  containerRef: RefObject<HTMLElement | null>;
  className?: string;
}

// Magic UI Animated Beam adapted to one continuous path through four measured
// stage centers. Coordinates change on layout, never on animation frames.
export function AnimatedBeam({containerRef, className}: AnimatedBeamProps) {
  const [pathD, setPathD] = useState("");
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const icons = Array.from(container.querySelectorAll("[data-stage]"));
    function updatePath() {
      if (!container) return;
      const frame = container.getBoundingClientRect();
      const points = icons.map(icon => {
        const box = icon.getBoundingClientRect();
        return {x:box.left-frame.left+box.width/2, y:box.top-frame.top+box.height/2};
      });
      let path = "";
      points.forEach(({x,y},i) => {
        if (!i) {
          path = `M${x},${y}`;
          return;
        }
        const prev = points[i-1];
        const dx = x-prev.x;
        const dy = y-prev.y;
        if (Math.abs(dx) < 1) {
          const bend = i%2 ? 17 : -17;
          path += ` C${x+bend},${prev.y+dy/3} ${x+bend},${y-dy/3} ${x},${y}`;
        } else {
          path += ` C${prev.x+dx*0.64},${prev.y} ${x-dx*0.64},${y} ${x},${y}`;
        }
      });
      setPathD(path);
    }
    const observer = new ResizeObserver(updatePath);
    observer.observe(container);
    icons.forEach(icon => observer.observe(icon));
    updatePath();
    return () => observer.disconnect();
  }, [containerRef]);

  return (
    <svg aria-hidden="true" className={cn("pointer-events-none absolute inset-0 size-full",className)}
      fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d={pathD} strokeOpacity=".38" strokeDasharray="0.1 8"/>
      <path d={pathD} data-pulse="" pathLength="300" strokeDasharray="20 300"/>
    </svg>
  );
}
