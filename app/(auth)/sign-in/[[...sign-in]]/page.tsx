import { AuthLoading } from "@/components/auth-loading";
import { AuthPanel } from "../../auth-panel";
import { Suspense } from "react";

export const metadata = { title: "Welcome back." };

export default function SignInPage() {
  return (
    <Suspense fallback={<AuthLoading />}>
      <AuthPanel mode="sign-in" />
    </Suspense>
  );
}
