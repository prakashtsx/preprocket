import "server-only";
import { auth } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import { verifiedUser, type Binding } from "@/lib/dashboard-user";
import { editable, stored, type Fields, type Stored } from "@/features/profile/validation";
import { profileEnv } from "./env";
import type { Database } from "./database.types";

// Generated RPC types omit PostgreSQL argument nullability. Only optional
// mirror and editable fields can explicitly clear a value.
type Functions = Pick<Database["api"]["Functions"], "read_my_profile" | "ensure_my_profile" | "update_my_profile">;
type ProfileApi = {api: Omit<Database["api"], "Functions"> & {
  Functions: Pick<Database["api"]["Functions"], "my_dsa"> & { [K in keyof Functions]: {
    Args: { [P in keyof Functions[K]["Args"]]: Functions[K]["Args"][P] |
      (P extends "p_revision" | "p_identity_updated_at" | "p_skills" | "p_target_companies" | "p_time_zone" ? never : null) };
    Returns: Functions[K]["Returns"];
  }};
}};

type Operation = {kind:"read"} | {kind:"ensure"} | {kind:"update"; revision:number; fields:Fields};
type Result =
  | {status:"ok"; profile:Stored | null; refresh:boolean}
  | {status:"unavailable" | "denied" | "stale" | "taken" | "invalid"};
const names = {read:"read_my_profile", ensure:"ensure_my_profile", update:"update_my_profile"} as const;

function avatar(value:string) {
  if (!URL.canParse(value)) return null;
  const url = new URL(value);
  return url.protocol === "https:" && !url.username && !url.password && !url.search && !url.hash
    ? url.href : null;
}

// A fresh, single-use client for a verified session and one fixed RPC.
export async function authorizedClient(bound:Binding, rpc:keyof ProfileApi["api"]["Functions"]) {
  const config = profileEnv();
  if (!config || process.env.PREPROCKET_PROFILE_ENABLED !== "true") return {status:"unavailable" as const};
  let authorized = false;
  try {
    const request = await auth();
    if (!bound.userId || !bound.sessionId || request.userId !== bound.userId ||
        request.sessionId !== bound.sessionId) return {status:"denied" as const};
    const token = await request.getToken();
    if (!token) return {status:"denied" as const};
    // Consistency check only. Clerk verifies the request and Supabase verifies the JWT.
    const claims = JSON.parse(Buffer.from(token.split(".")[1],"base64url").toString());
    if (claims.iss !== config.issuer || claims.sub !== bound.userId || claims.sid !== bound.sessionId ||
        !Number.isFinite(claims.exp)) return {status:"denied" as const};
    const user = await verifiedUser(bound);
    if (!user || claims.exp * 1000 <= Date.now()) return {status:"denied" as const};
    if (claims.role === undefined) return {status:"unavailable" as const};
    if (claims.role !== "authenticated") return {status:"denied" as const};
    authorized = true;
    let dispatched = false;
    const db = createClient<ProfileApi,"api">(config.origin,config.key,{
      db:{schema:"api",retry:false},
      auth:{autoRefreshToken:false, persistSession:false, detectSessionInUrl:false},
      accessToken:async()=>token,
      global:{fetch:async (input,init)=>{
        const expected = config.origin+"/rest/v1/rpc/"+rpc;
        if (dispatched || String(input) !== expected || init?.method !== "POST" ||
            claims.exp * 1000 <= Date.now()) throw new Error("Profile request refused");
        dispatched = true;
        return fetch(expected,{
          method:"POST", body:init.body, cache:"no-store", redirect:"error",
          signal:AbortSignal.timeout(10000),
          headers:{
            "content-type":"application/json","content-profile":"api",
            apikey:config.key, authorization:"Bearer "+token,
            "x-preprocket-environment":config.environment,
            "x-preprocket-profile-gate":config.gate,
          },
        });
      }},
    });
    return {status:"ok" as const, db, user};
  } catch {
    return {status: authorized ? "unavailable" as const : "denied" as const};
  }
}

export async function runProfile(bound:Binding, operation:Operation):Promise<Result> {
  const access = await authorizedClient(bound,names[operation.kind]);
  if (access.status !== "ok") return access;
  const {db,user} = access;
  try {
    const mirror = {
      p_display_name: user.fullName?.trim() || null,
      p_avatar_url: user.hasImage ? avatar(user.imageUrl) : null,
      p_identity_updated_at: new Date(user.updatedAt).toISOString(),
    };
    const fields = operation.kind === "update" ? editable.safeParse(operation.fields) : null;
    if (operation.kind === "update" && (!fields?.success || !Number.isSafeInteger(operation.revision) ||
        operation.revision < 1)) return {status:"invalid"};

    const {data,error} = operation.kind === "update" && fields?.success
      ? await db.rpc("update_my_profile", {
          p_revision:operation.revision, p_username:fields.data.username,
          p_bio:fields.data.bio, p_location:fields.data.location,
          p_institution:fields.data.institution, p_education:fields.data.education,
          p_github_url:fields.data.github_url, p_linkedin_url:fields.data.linkedin_url,
          p_website_url:fields.data.website_url, p_skills:fields.data.skills,
          p_target_companies:fields.data.target_companies, p_placement_goal:fields.data.placement_goal,
          p_time_zone:fields.data.time_zone,
        })
      : operation.kind === "ensure" ? await db.rpc("ensure_my_profile",mirror)
      : await db.rpc("read_my_profile",{});
    if (error) {
      if (error.code === "PR001") return {status:"stale"};
      if (error.code === "PR002") return {status:"taken"};
      return {status:"unavailable"};
    }
    if (operation.kind === "read" && data && typeof data === "object" && !Array.isArray(data) && data.missing === true && Object.keys(data).length === 1) return {status:"ok",profile:null,refresh:true};
    const profile = stored.parse(data);
    const version = profile.identity_updated_at ? Date.parse(profile.identity_updated_at) : -1;
    const mismatch = profile.display_name !== mirror.p_display_name || profile.avatar_url !== mirror.p_avatar_url;
    const refresh = version < user.updatedAt || (version === user.updatedAt && mismatch);
    return {status:"ok",profile,refresh};
  } catch {
    return {status: "unavailable"};
  }
}
