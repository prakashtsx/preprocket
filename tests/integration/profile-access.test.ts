import {test} from "vitest";
import {check,synthetic} from "./profile-fixtures";
import {blank} from "@/features/profile/validation";

test("direct access denied while active and after revocation before expiry",async()=>{
  await synthetic("A",async client=>{
    const result=await client.request({kind:"ensure"});
    check(result.status==="ok" && result.profile);
    const {revision,fields}=result.profile;
    const input=Object.fromEntries(Object.entries(blank).map(([name,value])=>["p_"+name,value]));
    const directDenied=async()=>{
      for(const [name,args] of [
        ["read_my_profile",{}],
        ["ensure_my_profile",{p_display_name:null,p_avatar_url:null,p_identity_updated_at:new Date().toISOString()}],
        ["update_my_profile",{p_revision:revision,...input}],
      ] as const) {
        check(await client.direct(name,args)===403);
      }
    };
    check([401,403].includes(await client.direct("read_my_profile",{},true)));
    await directDenied();
    const saved=await client.request({kind:"update",revision,fields});
    check(saved.status==="ok" && saved.profile?.revision===revision);
    await client.revoke();
    for (const op of [{kind:"read"},{kind:"ensure"},{kind:"update",revision,fields},{kind:"read"}] as const)
      check((await client.request(op)).status==="denied");
    await directDenied();
    check(client.unexpired());
  });
},45000);
