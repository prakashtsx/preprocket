import {expect, test, vi} from "vitest";
import {profileEnv} from "@/lib/supabase/env";
import {developmentTarget} from "@/lib/supabase/target";

vi.mock("server-only",()=>({}));
vi.mock("@/lib/supabase/target", {spy:true});
const settings = {
  PREPROCKET_DATA_ENV:"development",
  NEXT_PUBLIC_SUPABASE_URL:"https://cnpohqjrcsawcsgrwskv.supabase.co",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:"sb_publishable_other",
  PREPROCKET_CLERK_ISSUER:"https://other.clerk.accounts.dev",
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY:"pk_test_other",
  CLERK_SECRET_KEY:"sk_test_example",
  PREPROCKET_PROFILE_GATE:"f".repeat(64),
};
test("refuses unpinned deployments and never exposes configuration on failure",()=>{
  for (const change of [{},{PREPROCKET_DATA_ENV:"production"},{NEXT_PUBLIC_SUPABASE_URL:"http://localhost:54321"},
    {VERCEL_ENV:"production"},{NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:"sb_secret_wrong"}]) {
    expect(developmentTarget({...settings,...change})).toBe(false);
    expect(profileEnv({...settings,...change})).toBeNull();
  }
});
test("rejects absent or malformed private settings even with an approved target",()=>{
  vi.mocked(developmentTarget).mockReturnValue(true);
  expect(profileEnv({})).toBeNull();
  for(const gate of ["", "a".repeat(63), "G".repeat(64)]) {
    expect(profileEnv({...settings, PREPROCKET_PROFILE_GATE:gate})).toBeNull();
  }
  expect(profileEnv(settings)?.origin).toBe(settings.NEXT_PUBLIC_SUPABASE_URL);
});
