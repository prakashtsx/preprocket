import {readFileSync} from "node:fs";
import {expect,test} from "vitest";
import {blank} from "@/features/profile/validation";

const sql=(file:string)=>readFileSync("supabase/migrations/"+file+".sql","utf8");
test("only private tables, with RLS forced at creation",()=>{
  const foundation=sql("20261221000100_profile_foundation");
  expect(foundation.match(/create table /gi)).toHaveLength(2);
  for(const table of ["profiles","profile_access"]) {
    expect(foundation).toContain("alter table private."+table+" force row level security");
  }
});
test("owner policies check both sides of changes and require mediation",()=>{
  const policies=sql("20261221000200_profile_authorization");
  expect(policies).toContain("as restrictive");
  expect(policies).toContain("with check (private.profile_allowed())");
  expect(policies).not.toMatch(/for delete|security definer/i);
});
test("only three profile operations with explicit editable parameters",()=>{
  const ops=sql("20261221000300_profile_operations");
  expect(ops.match(/create function api\./g)).toHaveLength(3);
  expect(ops.match(/if not private\.profile_allowed\(\)/g)).toHaveLength(3);
  for(const field of Object.keys(blank)) expect(ops).toContain("p_"+field+" text");
  expect(ops).not.toMatch(/security definer|p_clerk_user_id/i);
});
