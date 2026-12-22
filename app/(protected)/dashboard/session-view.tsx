"use client";

import { AuthLoading } from "@/components/auth-loading";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import {useEffect, type ReactNode} from "react";

// Hide the previous server response immediately on sign-out or account switch.
export function SessionView({ owner, session, children }: { owner: string; session?:string; children: ReactNode }) {
  const { isLoaded, userId, sessionId } = useAuth();
  useEffect(()=>{
    function restore(event:PageTransitionEvent) {
      if (event.persisted) window.location.reload();
    }
    window.addEventListener("pageshow",restore);
    return ()=>window.removeEventListener("pageshow",restore);
  },[]);
  if (!isLoaded) return <AuthLoading />;
  if (userId !== owner || (session && session !== sessionId)) return <Link href="/sign-in">Sign in again</Link>;
  return children;
}
