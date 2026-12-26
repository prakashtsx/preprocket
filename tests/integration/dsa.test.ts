import {test} from "vitest";
import {learningStats} from "@/features/dsa/model";
import {check,synthetic} from "./profile-fixtures";


test("isolated practice saves, rejects stale changes and protects notes",async()=>{
  let id="";
  let otherActivity="";
  let firstCount=0;
  const used = new Set<string>();
  const note=crypto.randomUUID();
  await synthetic("B",async client=>{
    const before=await client.dsa();
    check(before.status==="ok");
    for (const entry of before.data.entries) used.add(entry.id);
    otherActivity=JSON.stringify(before.data.activity);
  });
  await synthetic("A",async client=>{
    const read=await client.dsa();
    check(read.status==="ok");
    for (const entry of read.data.entries) used.add(entry.id);
    const fresh=read.data.questions.find(q=>!used.has(q.id));
    check(fresh);
    id=fresh.id;
    const input={id,revision:0,completed:true,bookmarked:true,revisit:true,note,reviewed:false};
    check([401,403].includes(await client.direct("my_dsa",{p_change:{}},true)));
    check(await client.direct("my_dsa",{p_change:input})===403);
    const first=await client.dsa(input);
    check(first.status==="ok" && first.data.entries.some(e=>e.id===id && e.revisit));
    firstCount=(read.data.activity[first.data.today] ?? 0)+1;
    check(first.data.activity[first.data.today]===firstCount);
    const stats=learningStats(first.data);
    check(stats.overall.done===learningStats(read.data).overall.done+1);
    check(stats.current>=1 && stats.best>=stats.current);
    check((await client.dsa(input)).status==="stale");
    const reviewed=await client.dsa({...input,revision:input.revision+1,reviewed:true});
    check(reviewed.status==="ok");
    const saved=await client.dsa();
    check(saved.status==="ok");
    const row=saved.data.entries.find(e=>e.id===id);
    check(row?.note===note && row.completed && row.bookmarked && !row.revisit);
    check(row.lastReview===saved.data.today && row.reviews===1);
    const undo=await client.dsa({...input,revision:row.revision,completed:false});
    check(undo.status==="ok" && !undo.data.entries.find(e=>e.id===id)?.completed);
    const redo=await client.dsa({...input,revision:row.revision+1});
    check(redo.status==="ok");
    check(JSON.stringify(redo.data.activity)===JSON.stringify(saved.data.activity));
    check(JSON.stringify(undo.data.activity)===JSON.stringify(saved.data.activity));
    await client.revoke();
    check((await client.dsa()).status==="denied");
  });
  await synthetic("A",async client=>{
    const repeat=await client.dsa();
    check(repeat.status==="ok" && repeat.data.entries.some(e=>e.id===id && e.note===note && e.completed &&
      e.bookmarked && e.revisit && e.reviews===1 && e.revision===4));
    check(repeat.data.activity[repeat.data.today]===firstCount);
    check(learningStats(repeat.data).current>=1);
  });
  await synthetic("B",async client=>{
    const other=await client.dsa();
    check(other.status==="ok" && !other.data.entries.some(e=>e.id===id || e.note===note));
    check(JSON.stringify(other.data.activity)===otherActivity);
  });
},60000);
