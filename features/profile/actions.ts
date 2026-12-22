import "server-only";
import {revalidatePath} from "next/cache";
import type {Binding} from "@/lib/dashboard-user";
import {runProfile} from "@/lib/supabase/server";
import {editable, type Fields} from "./validation";

export type SaveResult =
  | {status:"saved"}
  | {status:"invalid";field?:keyof Fields;message:string}
  | {status:"stale"|"unavailable"|"denied"};

export async function reconcileProfile(bound:Binding) {
  const result = await runProfile(bound,{kind:"ensure"});
  if (result.status !== "ok" || !result.profile || result.refresh) return false;
  revalidatePath("/dashboard","layout");
  return true;
}

export async function saveProfile(bound:Binding, revision:number, input:unknown):Promise<SaveResult> {
  const parsed = editable.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = issue.path[0] as keyof Fields | undefined;
    return {status:"invalid",field,message:field ? issue.message : "Check the profile fields."};
  }
  const result = await runProfile(bound,{kind:"update",revision,fields:parsed.data});
  if (result.status === "taken") return {status:"invalid",field:"username",message:"Username unavailable."};
  if (result.status === "denied") return {status:"denied"};
  if (result.status === "invalid") return {status:"invalid",message:"Check the profile fields."};
  if (result.status === "stale" || result.status === "unavailable") {
    // A lost acknowledgement may have followed a commit. Never replay the write automatically.
    const check = await runProfile(bound,{kind:"read"});
    if (check.status === "denied") return {status:"denied"};
    if (check.status !== "ok" || !check.profile) return {status:"unavailable"};
    if (JSON.stringify(check.profile.fields) !== JSON.stringify(parsed.data))
      return {status:check.profile.revision === revision ? "unavailable" : "stale"};
  }
  revalidatePath("/dashboard","layout");
  return {status:"saved"};
}
