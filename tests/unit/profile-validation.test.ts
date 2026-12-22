import {expect,test} from "vitest";
import {editable, blank} from "@/features/profile/validation";

test("normalizes cleared fields, Unicode and lists",()=>{
  expect(editable.parse({...blank,username:" Ab_C ",bio:" ",skills:[" JS "]}))
    .toEqual({...blank,username:"ab_c",skills:["JS"]});
  expect(editable.safeParse({...blank,bio:"😀".repeat(500)}).success).toBe(true);
});
test.each([{owner:"other"},{visibility:"public"},{username:"User_A"},{username:"1abc"},
  {skills:["Go"," go "]},{target_companies:Array(11).fill("x")},{bio:"😀".repeat(501)},
  {github_url:"https://notgithub.com"},{linkedin_url:"https://linkedin.com.other.test"},
  {website_url:"https://me:pass@example.org"},{website_url:"javascript:alert(1)"},
  {time_zone:"EST"},{time_zone:"+03:00"}])("rejects unsafe edit %#",change=>{
  expect(editable.safeParse({...blank,...change}).success).toBe(false);
});
