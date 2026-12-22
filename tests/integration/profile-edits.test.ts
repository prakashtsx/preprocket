import {randomUUID} from "node:crypto";
import {test} from "vitest";
import {check,synthetic} from "./profile-fixtures";
import type {Stored} from "@/features/profile/validation";

test("separate owners compete for one handle and reject stale edits",async()=>{
  const name="test_"+randomUUID().replaceAll("-","").slice(0,18);
  const originals=new Map<string,Stored>();
  const outcomes:string[]=[];
  await Promise.all((["A","B"] as const).map(owner=>synthetic(owner,async({request})=>{
    const first=await request({kind:"ensure"});
    check(first.status==="ok" && first.profile);
    const {fields,revision}=first.profile;
    const update=await request({kind:"update",revision,fields:{
      ...fields,username:owner==="A"?name:name.toUpperCase(),bio:name,
    }});
    outcomes.push(update.status);
    const current=await request({kind:"read"});
    check(current.status==="ok" && current.profile);
    if(update.status==="taken") {
      check(JSON.stringify(first.profile)===JSON.stringify(current.profile));
    } else {
      check(update.status==="ok" && current.profile.fields.username===name && current.profile.fields.bio===name);
      check((await request({kind:"update",revision,fields})).status==="stale");
      originals.set(owner,first.profile);
    }
  })));
  // Keep the name occupied until both requests have completed.
  check(outcomes.sort().join(",")==="ok,taken");
  for(const owner of ["A","B"] as const) {
    const previous=originals.get(owner);
    if(!previous) continue;
    await synthetic(owner,async({request})=>{
      const again=await request({kind:"read"});
      check(again.status==="ok" && again.profile?.fields.username===name);
      check((await request({kind:"update",revision:previous.revision+1,fields:previous.fields})).status==="ok");
    });
  }
},90000);
