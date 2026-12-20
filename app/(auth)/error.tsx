"use client";

import { AuthRecovery } from "./auth-recovery";

export default function AuthError() {
  return <AuthRecovery message="We couldn’t load authentication. Please try again." />;
}
