import { Suspense } from "react";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SignOutButton } from "@clerk/nextjs";
import { AuthLoading } from "@/components/auth-loading";
import { dashboardUser, type Binding } from "@/lib/dashboard-user";
import { Shell } from "@/features/dashboard/shell";
import { practice } from "@/features/dsa/server";
import { PracticeSheet } from "@/features/dsa/practice-sheet";
import catalog from "@/content/dsa/questions.json";
import { questionBank, topicNames } from "@/features/dsa/schema";
import { collections } from "@/features/dsa/paths";
import { Back, ComingSoon, Entry, Picker } from "@/features/dsa/navigation";
import { SessionView } from "../../session-view";

const headings = Plus_Jakarta_Sans({subsets:["latin"], display:"swap", variable:"--workspace-heading"});
export const metadata = {title:"DSA Sheets", robots:{index:false}};
type Props = {params:Promise<{path?:string[]}>};

function Expired() {
  return <div className="m-auto space-y-4 text-center">
    <p role="alert">Your session could not be verified. Sign out and sign in again.</p>
    <SignOutButton redirectUrl="/sign-in" />
  </div>;
}

async function Content({segments,session}:{segments:string[]; session:Binding}) {
  if (!segments.length) return <Entry/>;
  const [path,slug] = segments;
  if (segments.length>2 || (path!=="topic" && path!=="pattern" && path!=="company")) notFound();
  if (path!=="topic") {
    if (slug) notFound();
    return <ComingSoon path={path}/>;
  }
  const result = await practice(session);
  if (result.status==="denied") return <Expired/>;
  const data = result.status==="ok" ? result.data : null;
  if (!data && process.env.PREPROCKET_DATA_ENV!=="development")
    return <p role="alert">Practice is unavailable. Refresh to retry.</p>;
  const bank = data?.questions ?? questionBank.parse(catalog);
  const topics = data?.topics ?? topicNames;
  if (!slug) return <>
    {!data && <p role="alert" className="mb-4 rounded-xl border bg-card p-4 text-sm">Question bank preview · Progress is unavailable. Saving is disabled.</p>}
    <Picker bank={bank} topics={topics} data={data}/>
  </>;
  const group = collections(bank,topics).find(item=>item.slug===slug);
  if (!group) notFound();
  async function save(input: unknown) {
    "use server";
    const response = await practice(session, input ?? null);
    if (response.status==="ok") revalidatePath("/dashboard/dsa/[[...path]]","page");
    return response;
  }
  return <div className="mx-auto max-w-6xl">
    <Back path={path}/>
    <PracticeSheet key={group.href} title={group.name} questions={group.questions}
      initial={data} save={save}/>
  </div>;
}

async function PracticePage({params}:Props) {
  const user = await dashboardUser();
  if (!user) return <Expired/>;
  const session = {userId:user.id, sessionId:user.sessionId};
  return (
    <SessionView key={session.sessionId} owner={session.userId} session={session.sessionId}>
      <Shell active="DSA Sheet" owner={session.userId} headingFont={headings.variable}
        compact={(await cookies()).get("prep-sidebar")?.value === "compact"}>
        <Suspense fallback={<div role="status" className="space-y-5 motion-safe:animate-pulse">
          <span className="sr-only">Loading DSA sheets</span><div className="h-9 w-48 rounded-lg bg-muted"/>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({length:6},(_,i)=><div key={i} className="h-44 rounded-2xl bg-muted"/>)}
          </div>
        </div>}>
          <Content segments={(await params).path ?? []} session={session}/>
        </Suspense>
      </Shell>
    </SessionView>
  );
}

export default function Page(props:Props) {
  return <Suspense fallback={<AuthLoading/>}><PracticePage {...props}/></Suspense>;
}
