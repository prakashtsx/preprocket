import {cleanup,fireEvent,render,screen} from "@testing-library/react";
import {afterEach,expect,test,vi} from "vitest";
import {PracticeSheet} from "@/features/dsa/practice-sheet";
import {questionBank} from "@/features/dsa/schema";
import bank from "@/content/dsa/questions.json";

vi.mock("@clerk/nextjs",()=>({}));
afterEach(cleanup);
const questions=questionBank.parse(bank).filter(q=>q.id==="maximum-subarray");
test("unavailable progress allows practice links but no writes",()=>{
  render(<PracticeSheet title="Arrays" initial={null} questions={questions} save={vi.fn()}/>);
  expect(screen.getByRole("alert").textContent).toContain("saving is disabled");
  expect(screen.getByRole("checkbox").hasAttribute("disabled")).toBe(true);
  expect(screen.getAllByRole("link").map(link=>link.getAttribute("href"))).toEqual([
    "https://leetcode.com/problems/maximum-subarray/","https://www.geeksforgeeks.org/problems/kadanes-algorithm-1587115620/1",
  ]);
});
test("a stale write never displays a false completion",async()=>{
  const save=vi.fn().mockResolvedValue({status:"stale"});
  render(<PracticeSheet title="Arrays" initial={{topics:["Arrays"],questions,entries:[],zone:"UTC",today:"2026-12-25",activity:{}}} questions={questions} save={save}/>);
  fireEvent.click(screen.getByRole("checkbox"));
  expect((await screen.findByRole("alert")).textContent).toContain("another tab");
  expect((screen.getByRole("checkbox") as HTMLInputElement).checked).toBe(false);
  expect(save).toHaveBeenCalledTimes(1);
});

test("company filter, overflow and full source tags",async()=>{
  const tagged={...questions[0],companies:["Alpha","Beta","Gamma","Delta","Epsilon"]};
  const bank=[tagged,{...questions[0],id:"test",title:"Different"}];
  render(<PracticeSheet title="Arrays" initial={null} questions={bank} save={vi.fn()}/>);
  fireEvent.change(screen.getByLabelText("Company"),{target:{value:"Epsilon"}});
  expect(screen.getAllByRole("checkbox")).toHaveLength(1);
  expect(screen.getByText("+2")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:/View all companies/}));
  expect((await screen.findByRole("dialog")).textContent).toContain("Epsilon");
});

test("company logos, counts and filters share aliases and ignore unnamed extras", async () => {
  const tagged = {...questions[0], companies:["Facebook", "Meta", "Ibm", "IBM", "Adobe", "+8", "Google"]};
  render(<PracticeSheet title="Arrays" initial={null} questions={[tagged]} save={vi.fn()}/>);
  const select = screen.getByLabelText("Company") as HTMLSelectElement;
  expect(Array.from(select.options, o => o.value)).toEqual(["", "Adobe", "Google", "IBM", "Meta"]);
  fireEvent.change(select, {target:{value:"Meta"}});
  const trigger = screen.getByRole("button", {name:/View all companies/});
  expect(Array.from(trigger.querySelectorAll("img"), img => new URL(img.src).pathname)).toEqual([
    "/logos/companies/meta.svg", "/logos/companies/ibm.svg", "/logos/companies/adobe.svg",
  ]);
  fireEvent.click(screen.getByText("+1"));
  const dialog = await screen.findByRole("dialog", {name:"Associated Companies"});
  expect(dialog.closest("table")).toBeNull();
  expect(dialog.querySelectorAll("li")).toHaveLength(4);
  expect(dialog.textContent).toContain("Google");
  fireEvent.error(trigger.querySelector("img")!);
  expect(trigger.textContent).toContain("ME");
});
