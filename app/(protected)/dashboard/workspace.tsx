import {runProfile} from "@/lib/supabase/server";
import {reconcileProfile,saveProfile} from "@/features/profile/actions";
import {Editor} from "@/features/profile/editor";
import {Reconcile} from "@/features/profile/reconcile";
import {portfolioFields} from "@/features/profile/projections";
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

  const bound = {userId:user.id, sessionId:user.sessionId};
  const result = process.env.PREPROCKET_PROFILE_ENABLED === "true"
    ? await runProfile(bound,{kind:"read"}) : null;
  if (result?.status === "denied") return (
    <div className="m-auto space-y-4 text-center">
      <p role="alert">Your session could not be verified. Sign out and sign in again.</p>
      <SignOutButton redirectUrl="/sign-in"/>
    </div>
  );
  const record = result?.status === "ok" ? result.profile : null;
  const revision = record?.revision;
  const fields = record?.fields;
  async function ensure() {
    "use server";
    return reconcileProfile(bound);
  }
  async function save(input:unknown) {
    "use server";
    if (!revision) return {status:"denied" as const};
    return saveProfile(bound,revision,input);
  }
  const refresh = result?.status === "ok" && result.refresh;
  const unavailable = result?.status === "unavailable";
  return (
    <SessionView key={user.sessionId} owner={user.id} session={user.sessionId}>
      <Shell active={active==="Card"?"Portfolio":active} headingFont={headings.variable} owner={user.id} compact={(await cookies()).get("prep-sidebar")?.value === "compact"}>
        {unavailable && <Reconcile/>}
        {refresh && <Reconcile ensure={ensure}/>}
        {active !== "Dashboard"
          ? <PrivatePortfolio card={active==="Card"} through={new Date().toISOString().slice(0,10)} owner={user.id}
              fields={fields && portfolioFields(fields,active==="Card")}
              editor={active==="Portfolio" && fields && !refresh ? <Editor initial={fields} save={save}/> : undefined} />
          : <Overview owner={user.id} name={user.firstName} goal={fields?.placement_goal ?? undefined}
              companies={fields?.target_companies} unavailable={unavailable}/>}
      </Shell>
    </SessionView>
  );
}

export function Workspace({active}: Page) {
  return <Suspense fallback={<AuthLoading />}><VerifiedWorkspace active={active} /></Suspense>;
}
