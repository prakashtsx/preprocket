import { AuthLoading } from "@/components/auth-loading";
import { SessionView } from "./session-view";
import { Suspense } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { PrivatePortfolio } from "@/features/portfolio/private";
import { dashboardUser } from "@/lib/dashboard-user";
import { SignOutButton } from "@clerk/nextjs";
import { cookies } from "next/headers";
import { Shell } from "@/features/dashboard/shell";
import { Overview } from "@/features/dashboard/overview";

const headings = Plus_Jakarta_Sans({subsets: ["latin"], display: "swap", variable: "--workspace-heading"});
type Page = { active: "Dashboard" | "Portfolio" | "Card" };

// Both pages enter through the same server check, including client navigations.
async function VerifiedWorkspace({active}: Page) {
  const user = await dashboardUser();
  if (!user) {
    return (
      <div className="m-auto space-y-4 text-center">
        <p role="alert">Your session could not be verified. Sign out and sign in again.</p>
        <SignOutButton redirectUrl="/sign-in" />
      </div>
    );
  }

  return (
    <SessionView key={user.id} owner={user.id}>
      <Shell active={active==="Card"?"Portfolio":active} headingFont={headings.variable} owner={user.id} compact={(await cookies()).get("prep-sidebar")?.value === "compact"}>
        {active !== "Dashboard"
          ? <PrivatePortfolio card={active==="Card"} through={new Date().toISOString().slice(0,10)} owner={user.id} />
          : <Overview owner={user.id} name={user.firstName} />}
      </Shell>
    </SessionView>
  );
}

export function Workspace({active}: Page) {
  return <Suspense fallback={<AuthLoading />}><VerifiedWorkspace active={active} /></Suspense>;
}
