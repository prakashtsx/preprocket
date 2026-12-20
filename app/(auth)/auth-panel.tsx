"use client";

import { AuthRecovery } from "./auth-recovery";
import { SignIn, SignOutButton, SignUp, useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const appearance = {
  elements: {
    rootBox: "w-full",
    cardBox: "w-full",
    headerTitle: "text-2xl font-semibold tracking-tight",
  },
};

function Progress({ completing = false, signedIn = false }: { completing?: boolean; signedIn?: boolean }) {
  const [delayed, setDelayed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDelayed(true), 15000);
    return () => window.clearTimeout(timer);
  }, []);

  if (delayed && signedIn) {
    return (
      <div className="space-y-3">
        <p role="alert">You’re signed in, but authentication hasn’t finished. You can sign out and try again.</p>
        <SignOutButton redirectUrl="/">
          <Button type="button">Sign out</Button>
        </SignOutButton>
      </div>
    );
  }

  if (delayed) {
    return (
      <AuthRecovery message="Authentication is taking longer than expected. Check your connection and try again." />
    );
  }

  return <p role="status">{completing ? "Completing authentication…" : "Loading…"}</p>;
}

export function AuthPanel({ mode }: { mode: "sign-in" | "sign-up" }) {
  const { isSignedIn } = useAuth();
  const pathname = usePathname();
  const completing = pathname === `/${mode}/sso-callback` || (isSignedIn && pathname === `/${mode}`);
  const Form = mode === "sign-in" ? SignIn : SignUp;

  // Clerk can finish mounting before it finishes processing the OAuth return.
  return (
    <>
      {completing && <Progress completing signedIn={isSignedIn} />}
      <Form appearance={appearance} fallback={completing ? undefined : <Progress />} />
    </>
  );
}
