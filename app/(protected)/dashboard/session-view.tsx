"use client";

import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import type { ReactNode } from "react";

// Hide the previous server response immediately on sign-out or account switch.
export function SessionView({ owner, children }: { owner: string; children: ReactNode }) {
  const { isLoaded, userId } = useAuth();
  if (!isLoaded) return <p role="status">Checking your session…</p>;
  if (userId !== owner) return <Link href="/sign-in">Sign in again</Link>;
  return children;
}
