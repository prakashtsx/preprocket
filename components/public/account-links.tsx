"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

export function AccountLinks({onSelect}: {onSelect?: () => void}) {
  const notice = useId();
  const [dismissed, setDismissed] = useState(false);

  return (
    <div className="group/accounts relative flex flex-wrap items-center justify-center gap-1"
      onFocus={() => setDismissed(false)}
      onPointerEnter={() => setDismissed(false)}
      onKeyDown={event => {
        if (event.key === "Escape") setDismissed(true);
      }}>
      <Button asChild variant="ghost" className="h-11 rounded-full">
        <Link href="/sign-in" prefetch={false} onClick={onSelect} aria-describedby={notice}>
          Sign In
        </Link>
      </Button>
      <ShimmerButton href="/sign-up" onClick={onSelect} aria-describedby={notice}
        background="var(--foreground)" shimmerColor="var(--background)"
        shimmerDuration="2s" shimmerSize="1.5px"
        className="h-11 border-0 px-5 py-0 text-sm font-medium text-primary-foreground">
        Get Started
      </ShimmerButton>
      <span id={notice} role="tooltip" data-dismissed={dismissed}
        className="w-full pt-2 text-center text-xs text-muted-foreground lg:invisible lg:absolute lg:top-full lg:right-0 lg:w-auto lg:pt-4 lg:whitespace-nowrap lg:group-hover/accounts:visible lg:group-focus-within/accounts:visible lg:data-[dismissed=true]:invisible!">
        <span className="block lg:rounded-lg lg:border lg:bg-card lg:px-3 lg:py-2 lg:text-foreground lg:shadow-md">
          Sign in and registration are coming soon.
        </span>
      </span>
    </div>
  );
}
