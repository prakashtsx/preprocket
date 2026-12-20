import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export const metadata = { title: "Your next chapter starts here." };

export default function SignUpPage() {
  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <SignUp appearance={{ elements: { rootBox: "w-full", cardBox: "w-full", headerTitle: "text-2xl font-semibold tracking-tight" } }} />
    </Suspense>
  );
}
