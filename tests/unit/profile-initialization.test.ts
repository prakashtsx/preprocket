import {beforeEach,expect,test,vi} from "vitest";
import {saveProfile,reconcileProfile} from "@/features/profile/actions";
import {blank} from "@/features/profile/validation";

const {runProfile,revalidatePath}=vi.hoisted(()=>({runProfile:vi.fn(),revalidatePath:vi.fn()}));
vi.mock("server-only",()=>({}));
vi.mock("@/lib/supabase/server",()=>({runProfile}));
vi.mock("next/cache",()=>({revalidatePath}));
const bound={userId:"a",sessionId:"first"};
const changed={...blank,username:"sample"};
beforeEach(()=>vi.resetAllMocks());
test("failed initialization keeps the workspace retryable",async()=>{
  runProfile.mockResolvedValue({status:"unavailable"});
  expect(await reconcileProfile(bound)).toBe(false);
  expect(revalidatePath).not.toHaveBeenCalled();
});
test("unknown fields never reach the dispatcher",async()=>{
  expect((await saveProfile(bound,1,{...blank,visibility:"public"})).status).toBe("invalid");
  expect(runProfile).not.toHaveBeenCalled();
});
test.each([
  [2,changed,"saved"],[2,blank,"stale"],[1,blank,"unavailable"],
] as const)("uncertain commit with revision %i reconciles by read",async(revision,fields,status)=>{
  runProfile.mockResolvedValueOnce({status:"unavailable"})
    .mockResolvedValueOnce({status:"ok",profile:{fields,revision}});
  expect((await saveProfile(bound,1,changed)).status).toBe(status);
  expect(runProfile).toHaveBeenCalledTimes(2);
  expect(runProfile).toHaveBeenLastCalledWith(bound,{kind:"read"});
  expect(revalidatePath).toHaveBeenCalledTimes(status==="saved"?1:0);
});
