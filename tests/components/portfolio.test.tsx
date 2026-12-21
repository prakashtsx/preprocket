import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Topics } from "@/features/portfolio/topics";
import { cardContent } from "@/features/portfolio/draw-card";
import { demo } from "../../tools/portfolio/demo";
import { afterEach, expect, test } from "vitest";
import { Difficulty } from "@/features/portfolio/analytics";
import { verifiedAwards } from "@/features/portfolio/model";
import { badges } from "@/features/portfolio/badges";

afterEach(cleanup);

test("partial difficulty keeps zero and does not calculate an incomplete total", () => {
  render(<Difficulty counts={{Easy:0, Medium:12}} />);
  expect(screen.getByText("0")).toBeTruthy();
  expect(screen.getByText("12")).toBeTruthy();
  expect(screen.getByText("Partial data")).toBeTruthy();
});

test("an unverified, foreign or untraceable badge cannot count as earned", () => {
  const award = {id:"1", externalId:"50", platform:"LeetCode" as const, name:"50 Days",
    description:"Activity", category:"annual", provenance:"platform", verified:true, owner:"one",
    sync:"current" as const};
  expect(verifiedAwards("one", [award, {...award, verified:false}, {...award,owner:"two"},
    {...award,provenance:""}])).toEqual([award]);
  expect(Object.keys(badges)).toHaveLength(14);
});

test("donut offsets follow cumulative percentages",()=>{
  const {container}=render(<Difficulty counts={{Easy:200,Medium:100,Hard:100}}/>);
  expect(screen.getByText("400")).toBeTruthy();
  expect([...container.querySelectorAll("circle[stroke-dashoffset]")].map(el=>el.getAttribute("stroke-dashoffset"))).toEqual(["0","-50","-75"]);
});

test("topics sort by count and only expand supported data",()=>{
  render(<Topics topics={{...demo.stats?.topics,Math:0,Sorting:143}}/>);
  expect(screen.getAllByRole("listitem")[0].textContent).toContain("Sorting");
  expect(screen.queryByText("Math")).toBeNull();
  fireEvent.click(screen.getByRole("button",{name:"All topics"}));
  expect(screen.getByText("Math")).toBeTruthy();
});

test("card variants isolate coding and placement records and reject other owners",()=>{
  const coding=cardContent(demo,false);
  expect(coding.platforms).toHaveLength(3);
  expect(coding.metrics[0].value).toBe("612");
  const placement=cardContent(demo,true);
  expect(placement.platforms).toEqual([]);
  expect(placement.details).toContain("4 preparation awards");
  expect(placement.metrics[0].value).toBe("—");
  const foreign={...demo,profile:{...demo.profile,owner:"different"}};
  expect(cardContent(foreign,false).platforms).toEqual([]);
  expect(cardContent(foreign,true).details).toBe("");
});
