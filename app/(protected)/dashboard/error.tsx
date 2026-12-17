"use client";

import { Button } from "@/components/ui/button";
import { Brand } from "@/components/public/brand";

export default function DashboardError({ reset }: { reset: () => void }) {
  return (
    <main className="container-page space-y-6 py-12">
      <Brand />
      <p role="alert">We couldn’t verify your session. Please try again.</p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
