"use client";

import { AuthLoading } from "@/components/auth-loading";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import type { ReactNode } from "react";

// Hide the previous server response immediately on sign-out or account switch.
export function SessionView({ owner, children }: { owner: string; children: ReactNode }) {
  const { isLoaded, userId } = useAuth();
  if (!isLoaded) return <AuthLoading />;
  if (userId !== owner) return <Link href="/sign-in">Sign in again</Link>;
  return children;
}
