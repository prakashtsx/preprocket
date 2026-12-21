import type { ReactNode } from "react";

export function Section({state, children, retry}: {
  state: "pending" | "failed" | "unavailable" | "empty" | "partial" | "ready";
  children?: ReactNode; retry?: ReactNode;
}) {
  if (state === "pending") return (
    <div role="status" aria-busy="true" className="min-h-40 space-y-4 motion-safe:animate-pulse">
      <span className="sr-only">Loading section</span>
      <div aria-hidden className="h-5 w-1/3 rounded bg-muted" />
      <div aria-hidden className="h-28 rounded-xl bg-muted" />
    </div>
  );
  if (state === "failed") return <div role="alert">Couldn’t load this section. {retry}</div>;
  return children;
}
