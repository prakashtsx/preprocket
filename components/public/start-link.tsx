import { ArrowRight } from "lucide-react";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

export function StartLink({ label = "Start preparing" }: { label?: string }) {
  return (
    <ShimmerButton href="/sign-up" background="var(--foreground)" shimmerColor="var(--background)"
      shimmerSize="1.5px" shimmerDuration="2s"
      className="h-12 gap-2 border-0 px-5 text-sm font-medium text-primary-foreground shadow-md">
      {label}
      <span className="border-l border-current/30 pl-2 text-xs">Coming soon</span>
      <ArrowRight aria-hidden="true" size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
    </ShimmerButton>
  );
}
