import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

// Magic UI's CSS fallback keeps the perspective grid static without a WebGL loop.
export function RetroGrid({className, ...props}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("pointer-events-none absolute size-full overflow-hidden [perspective:200px] motion-safe:animate-in motion-safe:fade-in motion-safe:duration-1000", className)} {...props}>
      <div className="absolute inset-0 rotate-x-65">
        <div className="absolute top-0 -left-full h-[300%] w-[300%] opacity-25"
          style={{
            backgroundImage: "linear-gradient(to right,currentColor 1px,transparent 0),linear-gradient(to bottom,currentColor 1px,transparent 0)",
            backgroundSize: "60px 60px",
          }} />
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-background via-background/85 to-transparent"/>
    </div>
  );
}
