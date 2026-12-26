import "server-only";
import type { Binding } from "@/lib/dashboard-user";
import { authorizedClient } from "@/lib/supabase/server";
import { change, snapshot, type Result } from "./schema";


export async function practice(bound: Binding, input?: unknown): Promise<Result> {
  const parsed = input === undefined ? null : change.safeParse(input);
  if (parsed && !parsed.success) return {status:"invalid"};

  const access = await authorizedClient(bound, "my_dsa");
  if (access.status !== "ok") return access;
  try {
    const {data, error} = await access.db.rpc("my_dsa", {p_change: parsed?.data ?? {}});
    if (error?.code === "PR001") return {status:"stale"};
    if (!error) return {status:"ok", data:snapshot.parse(data)};
  } catch {
    // A transport error may follow a commit. Never replay a write automatically.
  }
  return {status:"unavailable"};
}
