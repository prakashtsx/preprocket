import {cleanup, render, screen} from "@testing-library/react";
import {afterEach, expect, test, vi} from "vitest";
import {StrictMode} from "react";
import {Reconcile} from "@/features/profile/reconcile";
import {portfolioFields} from "@/features/profile/projections";
import {blank} from "@/features/profile/validation";
afterEach(cleanup);
test("only reconcile confirmed absence or identity change once on mount",async()=>{
  const ensure=vi.fn().mockResolvedValue(false);
  render(<StrictMode><Reconcile ensure={ensure}/></StrictMode>);
  expect(await screen.findByRole("alert")).toBeTruthy();
  expect(ensure).toHaveBeenCalledTimes(1);
});
test("card projection excludes biography, links, location and extra skills",()=>{
  const fields={...blank,bio:"private",skills:["a","b","c","d","e"],institution:"University"};
  expect(portfolioFields(fields,true)).toEqual({username:undefined,skills:["a","b","c","d"],companies:[]});
  expect(portfolioFields(fields,false).college).toBe("University");
});
