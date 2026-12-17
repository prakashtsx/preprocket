import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

export const metadata = { title: "Welcome back." };

export default function SignInPage() {
  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <SignIn appearance={{ elements: { rootBox: "w-full", cardBox: "w-full", headerTitle: "text-2xl font-semibold tracking-tight" } }} />
    </Suspense>
  );
}
