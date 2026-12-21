import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { Section } from "@/features/dashboard/section";
import { owned } from "@/features/dashboard/model";
import { Overview } from "@/features/dashboard/overview";

vi.mock("@clerk/nextjs", () => ({ useUser: () => ({}) }));

afterEach(cleanup);
test("unknown or foreign data cannot populate the dashboard", () => {
  expect(owned("one", {owner:"two"})).toBeUndefined();
  expect(owned("one", undefined)).toBeUndefined();
});
test("only pending content shows a skeleton", () => {
  const view = render(<Section state="pending">Private</Section>);
  expect(screen.getByRole("status").textContent).toContain("Loading");
  expect(screen.queryByText("Private")).toBeNull();
  view.rerender(<Section state="unavailable">No source</Section>);
  expect(screen.getByText("No source")).toBeTruthy();
  expect(screen.queryByRole("status")).toBeNull();
});

test("a failed section has safe feedback with retry", () => {
  render(<Section state="failed" retry={<button>Retry</button>}>Private</Section>);
  expect(screen.getByRole("alert").textContent).toContain("Retry");
  expect(screen.queryByText("Private")).toBeNull();
});

test("an empty workspace suggests practice without inventing progress", () => {
  render(<Overview owner="student" name="Sam" />);
  expect(screen.getByRole("heading", {name:"Welcome back, Sam"})).toBeTruthy();
  expect(screen.getByText("Suggested")).toBeTruthy();
  const action = screen.getByRole("link", {name:"Review subjects"});
  expect(action.getAttribute("href")).toBe("#subjects");
  expect(screen.getByRole("heading", {name:"Subject progress"}).id).toBe("subjects");
  expect(screen.getByText(/once progress saving is available/)).toBeTruthy();
  expect(screen.getByText("No recorded sessions yet.")).toBeTruthy();
  expect(screen.queryByText(/days in a row|\d+ XP/)).toBeNull();
});

test("the first view keeps the signed-in name, goal and private portfolio accessible", () => {
  render(<Overview owner="student" name="  Sam  " goal="Software engineer" companies={["TCS","Infosys"]} />);
  expect(screen.getByRole("heading", {name:"Welcome back, Sam"})).toBeTruthy();
  expect(screen.getByText(/Software engineer · TCS, Infosys/)).toBeTruthy();
  expect(screen.getByRole("link", {name:"View portfolio"}).getAttribute("href")).toBe("/dashboard/portfolio");
});
