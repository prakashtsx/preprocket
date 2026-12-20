import { AuthPanel } from "../../auth-panel";
import { Suspense } from "react";

export const metadata = { title: "Welcome back." };

export default function SignInPage() {
  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <AuthPanel mode="sign-in" />
    </Suspense>
  );
}
