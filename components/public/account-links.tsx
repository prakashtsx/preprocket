"use client";

import Link from "next/link";
import { useAuth, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

export function AccountLinks({onSelect}: {onSelect?: () => void}) {
  const { isSignedIn } = useAuth();
  if (isSignedIn) {
    return (
      <div className="flex h-11 items-center justify-center gap-3">
        <Button asChild variant="ghost" className="rounded-full">
          <Link href="/dashboard" prefetch={false} onClick={onSelect}>Dashboard</Link>
        </Button>
        <UserButton />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-1">
      <Button asChild variant="ghost" className="h-11 rounded-full">
        <Link href="/sign-in" prefetch={false} onClick={onSelect}>
          Sign In
        </Link>
      </Button>
      <ShimmerButton href="/sign-up" onClick={onSelect}
        background="var(--foreground)" shimmerColor="var(--background)"
        shimmerDuration="2s" shimmerSize="1.5px"
        className="h-11 border-0 px-5 py-0 text-sm font-medium text-primary-foreground">
        Get Started
      </ShimmerButton>
    </div>
  );
}
