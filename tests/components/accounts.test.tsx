import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { SessionView } from "@/app/(protected)/dashboard/session-view";
import { AccountLinks } from "@/components/public/account-links";
import { StartLink } from "@/components/public/start-link";

const { useAuth } = vi.hoisted(() => ({ useAuth: vi.fn() }));
vi.mock("@clerk/nextjs", () => ({ useAuth, UserButton: () => <button>Account</button> }));
afterEach(cleanup);

test("only the active owner sees the dashboard response", () => {
  const content = <SessionView owner="owner">Private welcome</SessionView>;
  useAuth.mockReturnValue({ isLoaded: true, userId: "owner" });
  const view = render(content);
  expect(screen.getByText("Private welcome")).toBeTruthy();
  for (const userId of [null, "other"]) {
    useAuth.mockReturnValue({ isLoaded: true, userId });
    view.rerender(<SessionView owner="owner">Private welcome</SessionView>);
    expect(screen.queryByText("Private welcome")).toBeNull();
  }
});

test("signed-in navbar and hero link to the protected dashboard", () => {
  useAuth.mockReturnValue({ isLoaded: true, isSignedIn: true });
  render(<><AccountLinks /><StartLink /></>);
  expect(screen.getAllByRole("link").map(a => a.getAttribute("href"))).toEqual(["/dashboard", "/dashboard"]);
  expect(screen.getByRole("button", { name: "Account" })).toBeTruthy();
});
