import { AuthPanel } from "../../auth-panel";
import { Suspense } from "react";

export const metadata = { title: "Your next chapter starts here." };

export default function SignUpPage() {
  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <AuthPanel mode="sign-up" />
    </Suspense>
  );
}
