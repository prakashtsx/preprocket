import { Button } from "@/components/ui/button";

export function AuthRecovery({ message }: { message: string }) {
  return (
    <div className="space-y-3">
      <p role="alert">{message}</p>
      {/* A full navigation reloads ClerkProvider and retries the browser script. */}
      <Button type="button" onClick={() => window.location.replace("/sign-in")}>
        Restart sign-in
      </Button>
    </div>
  );
}
