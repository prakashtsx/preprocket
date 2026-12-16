import { useId, type SVGProps } from "react";
import { cn } from "@/lib/utils";

// The non-glowing variant tiles one SVG dot without client-side measurements.
export function DotPattern({
  width = 18, height = 18, cr = 1, className, ...props
}: SVGProps<SVGSVGElement> & { cr?: number }) {
  const id = useId();
  return (
    <svg aria-hidden="true" className={cn("pointer-events-none absolute inset-0 size-full fill-current", className)} {...props}>
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse">
          <circle cx={Number(width) / 2} cy={Number(height) / 2} r={cr} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
