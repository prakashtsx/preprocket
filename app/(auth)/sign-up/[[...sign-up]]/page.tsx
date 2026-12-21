import { AuthLoading } from "@/components/auth-loading";
import { AuthPanel } from "../../auth-panel";
import { Suspense } from "react";

export const metadata = { title: "Your next chapter starts here." };

export default function SignUpPage() {
  return (
    <Suspense fallback={<AuthLoading />}>
      <AuthPanel mode="sign-up" />
    </Suspense>
  );
}
