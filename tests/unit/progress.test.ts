import { expect, test } from "vitest";
import { activity, ratio, improvement } from "@/features/dashboard/progress";
import type { StudyEvent } from "@/features/dashboard/model";

test("events count once across subjects and gaps break the streak",()=>{
  const event:StudyEvent={owner:"a",id:"1",date:"2026-03-01",timeZone:"UTC",instant:"2026-03-01T08:00Z",itemId:"x",kind:"practice",label:"Arrays"};
  const events=[event,event,{...event,id:"2"},{...event,id:"3",date:"2026-02-28",instant:"2026-02-28T22:00Z"}];
  expect(activity(events,"2026-03-02").streak).toBe(2);
  expect(activity(events,"2026-03-03").streak).toBe(0);
  expect(activity(events,"2026-03-01").counts.get(event.date)).toBe(2);
  expect(activity(events,"2026-03-01",false).streak).toBeUndefined();
});
test("unknown denominators and incomparable scales stay unknown",()=>{
  expect(ratio(0,4)).toBe("0%");
  expect(ratio(0,0)).toBeUndefined();
  const result={owner:"a",id:"x",assessment:"mock",group:"a",completedAt:"2026-01-01",score:0,scale:10,unit:"points"};
  expect(improvement([result,{...result,id:"y",scale:100}])).toBeUndefined();
  expect(improvement([{...result,id:"y",score:5,completedAt:"2026-01-02"},result])).toBe(5);
});
