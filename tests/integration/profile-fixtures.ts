import { AsyncLocalStorage } from "node:async_hooks";
import { createClerkClient } from "@clerk/nextjs/server";
import { vi } from "vitest";
import { profileTestTarget } from "../profile-test-target";
import { practice } from "@/features/dsa/server";
import { runProfile } from "@/lib/supabase/server";

// Only the Next request context is substituted. Clerk status, user data, session
// tokens, Supabase gateway, database routines and RLS must all be real.
vi.mock("server-only", () => ({}));
vi.mock("@clerk/nextjs/server", async importOriginal => ({
  ...await importOriginal<typeof import("@clerk/nextjs/server")>(),
  clerkClient: async () => clerk,
  auth: async () => context.getStore(),
  currentUser: async () => clerk.users.getUser(context.getStore()!.userId),
}));
const clerk = createClerkClient({secretKey:process.env.CLERK_SECRET_KEY});
const context = new AsyncLocalStorage<{userId:string; sessionId:string; getToken:()=>Promise<string>}>();
export function check(ok:unknown):asserts ok {
  if (!ok) throw new Error("Hosted profile check failed");
}

export async function synthetic(owner:"A"|"B"|"C"|"D", exercise:(client:{
  dsa:(input?:unknown)=>ReturnType<typeof practice>;
  request:(operation:Parameters<typeof runProfile>[1])=>ReturnType<typeof runProfile>;
  direct:(operation:string, body:object, anonymous?:boolean)=>Promise<number>;
  revoke:()=>Promise<void>;
  unexpired:()=>boolean;
})=>Promise<void>) {
  profileTestTarget(process.env);
  const userId = process.env["PREPROCKET_SYNTHETIC_"+owner];
  check(userId && userId.startsWith("user_") && ["A","B","C","D"].every(key=>key===owner || userId!==process.env["PREPROCKET_SYNTHETIC_"+key]));
  check(process.env.CLERK_SECRET_KEY?.startsWith("sk_test_") &&
    process.env.PREPROCKET_PROFILE_ENABLED==="true" && process.env.PREPROCKET_PROFILE_GATE);
  let stage="owner verification";
  try {
    const user = await clerk.users.getUser(userId);
    check(user.privateMetadata.preprocketSynthetic === true);
    stage="session creation";
    const {id:sessionId} = await clerk.sessions.createSession({userId});
    let revoked = false;
    const revoke = async ()=>{
      await clerk.sessions.revokeSession(sessionId);
      revoked = true;
    };
    try {
      stage="token issuance";
      const {jwt} = await clerk.sessions.getToken(sessionId);
      const claims = JSON.parse(Buffer.from(jwt.split(".")[1],"base64url").toString());
      stage="native claims";
      check(claims.role==="authenticated" && claims.sid===sessionId && claims.sub===userId && claims.iss===process.env.PREPROCKET_CLERK_ISSUER);
      stage="hosted operations";
      await context.run({userId,sessionId,getToken:async()=>jwt},async()=>exercise({
        dsa:input=>practice({userId,sessionId},input),
        request:async operation=>{
          const result=await runProfile({userId,sessionId},operation);
          stage=operation.kind+" "+result.status;
          return result;
        },
        direct:async(operation,body,anonymous=false)=>{
          const response = await fetch(process.env.NEXT_PUBLIC_SUPABASE_URL+"/rest/v1/rpc/"+operation,{
            method:"POST",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(10000),
            headers:{
              "content-type":"application/json","content-profile":"api",
              apikey:process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
              ...(anonymous?{}:{authorization:"Bearer "+jwt}),
            },body:JSON.stringify(body),
          });
          await response.body?.cancel();
          stage="direct request "+response.status;
          return response.status;
        },
        revoke,unexpired:()=>claims.exp*1000>Date.now(),
      }));
    } finally {
      if (!revoked) await revoke();
    }
  } catch {
    throw new Error("Hosted synthetic exercise failed during "+stage);
  }
}
