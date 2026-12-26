import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { Shell } from "@/features/dashboard/shell";

vi.mock("@clerk/nextjs", () => ({
  useClerk: () => ({}), useUser: () => ({user:{id:"other",fullName:"Private"}}),
}));
vi.mock("@/components/theme/toggle", () => ({ThemeToggle: () => null}));
afterEach(cleanup);

test("navigation keeps unavailable modules inert and hides a mismatched identity", () => {
  render(<Shell owner="one" compact={false}>Content</Shell>);
  expect(screen.queryByText("Private")).toBeNull();
  expect(screen.getAllByText("Coming soon")).toHaveLength(3);
  expect(screen.getAllByRole("button", {name:/Coming soon/})).toHaveLength(12);
  expect(screen.getByRole("link",{name:"DSA Sheet"}).getAttribute("href")).toBe("/dashboard/dsa");
  expect(screen.getByRole("button", {name:/Aptitude, Reasoning & Verbal/})).toBeTruthy();
  expect(screen.getByRole("link",{name:"Dashboard"}).getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("link",{name:"Portfolio"}).getAttribute("href")).toBe("/dashboard/portfolio");
  fireEvent.click(screen.getByRole("button",{name:"Collapse sidebar"}));
  expect(screen.getByRole("button",{name:"Expand sidebar"})).toBeTruthy();
});
