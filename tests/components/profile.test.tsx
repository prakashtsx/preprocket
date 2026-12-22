import {cleanup,render,screen} from "@testing-library/react";
import {afterEach,expect,test,vi} from "vitest";
import {Coding} from "@/features/dashboard/profile";
vi.mock("@clerk/nextjs",()=>({useUser:()=>({})}));
afterEach(cleanup);
test("a failed sync retains verified zero but rejects an unrelated platform link",()=>{
  render(<Coding owner="a" profiles={[{owner:"a",id:"p",platform:"LeetCode",url:"https://example.org",username:"name",connection:"connected",sync:"failed"}]}
    snapshots={[{owner:"a",id:"s",profileId:"p",observedAt:"2026-01-01",solved:0}]}/>);
  expect(screen.getByText(/0 solved/)).toBeTruthy();
  expect(screen.getByText(/failed/)).toBeTruthy();
  expect(screen.queryByRole("link")).toBeNull();
  expect(screen.getAllByText("Coming soon")).toHaveLength(2);
});

test("foreign profiles never appear for an unconnected owner",()=>{
  render(<Coding owner="a" profiles={[{owner:"b",id:"x",platform:"CodeChef",username:"Private",connection:"connected"}]}/>);
  expect(screen.queryByText(/Private/)).toBeNull();
  expect(screen.getAllByText("Coming soon")).toHaveLength(3);
});

test("a planned connection gets one shared explanation and no inactive controls", () => {
  render(<Coding owner="student" />);
  expect(screen.getByText(/Profile linking is planned/)).toBeTruthy();
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
  expect(screen.queryByRole("button")).toBeNull();
  expect(screen.queryByRole("link")).toBeNull();
});

test("the dashboard identifies each platform with the shared local artwork", () => {
  render(<Coding owner="student" />);
  for (const platform of ["LeetCode","GeeksforGeeks","CodeChef"]) {
    const row = screen.getByText(platform).closest("li");
    expect(row?.querySelector("[aria-hidden]")?.getAttribute("style")).toContain("/platforms/"+platform.toLowerCase()+".svg");
  }
});
