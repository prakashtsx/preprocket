import {test} from "vitest";
import {check,synthetic} from "./profile-fixtures";

test("concurrent first access and retries converge per fresh synthetic owner",async()=>{
  for (const owner of ["C","D"] as const) await synthetic(owner,async({request})=>{
    const initial=await request({kind:"read"});
    check(initial.status==="ok" && initial.profile===null);
    const results=await Promise.all(Array.from({length:20},()=>request({kind:"ensure"})));
    for(let i=0;i<5;i++) results.push(await request({kind:"ensure"}));
    const timestamps=new Set<string>();
    for(const result of results) {
      check(result.status==="ok" && result.profile?.revision===1);
      check(result.profile.created_at===result.profile.updated_at);
      timestamps.add(result.profile.created_at);
    }
    check(timestamps.size===1);
  });
},90000);
