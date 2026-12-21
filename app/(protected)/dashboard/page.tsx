import { AuthLoading } from "@/components/auth-loading";
import { SessionView } from "./session-view";
import { Suspense } from "react";
import { dashboardUser } from "@/lib/dashboard-user";
import { SignOutButton, UserButton } from "@clerk/nextjs";
import { Brand } from "@/components/public/brand";
import { ThemeToggle } from "@/components/theme/toggle";

export const metadata = { title: "Dashboard", robots: { index: false } };

async function Welcome() {
  const user = await dashboardUser();
  if (!user) {
    return (
      <div className="space-y-4 text-center">
        <p role="alert">Your session could not be verified. Sign out and sign in again.</p>
        <SignOutButton redirectUrl="/sign-in" />
      </div>
    );
  }

  return (
    <SessionView owner={user.id}>
      <section className="mx-auto max-w-xl rounded-3xl border bg-card p-8 text-center">
        <div className="mb-6 flex justify-center">
          <UserButton appearance={{ elements: { avatarBox: "size-16" } }} />
        </div>
        <h1 className="text-4xl font-semibold tracking-tight wrap-anywhere">
          Welcome back{user.firstName ? `, ${user.firstName}` : ""}!
        </h1>
        <p className="mt-3 text-muted-foreground">Your preparation journey starts here.</p>
        <p className="mt-8 text-sm text-muted-foreground">Select your avatar to manage your account or sign out.</p>
      </section>
    </SessionView>
  );
}

export default function Dashboard() {
  return (
    <div className="container-page flex min-h-dvh flex-col">
      <header className="flex items-center justify-between py-6"><Brand /><ThemeToggle /></header>
      {/* Balance the header while loading to center the status in the viewport. */}
      <main className="flex-1 py-16 has-data-auth-loading:grid has-data-auth-loading:items-center has-data-auth-loading:pt-0 has-data-auth-loading:pb-(--header-height)">
        <Suspense fallback={<AuthLoading />}>
          <Welcome />
        </Suspense>
      </main>
    </div>
  );
}
