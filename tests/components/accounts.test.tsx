import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { AuthPanel } from "@/app/(auth)/auth-panel";
import { SessionView } from "@/app/(protected)/dashboard/session-view";
import { AccountLinks } from "@/components/public/account-links";
import { StartLink } from "@/components/public/start-link";

const { useAuth } = vi.hoisted(() => ({ useAuth: vi.fn() }));
vi.mock("next/navigation", () => ({ usePathname: () => "/sign-in" }));
vi.mock("@clerk/nextjs", () => ({
  useAuth, UserButton: () => <button>Account</button>,
  SignIn: () => null, SignOutButton: ({ children }: { children: React.ReactNode }) => children,
}));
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

test("stalled signed-in users can sign out without an automatic redirect", () => {
  vi.useFakeTimers();
  try {
    useAuth.mockReturnValue({ isLoaded: true, isSignedIn: true });
    render(<AuthPanel mode="sign-in" />);
    expect(screen.getByRole("status")).toBeTruthy();
    act(() => vi.advanceTimersByTime(15000));
    expect(screen.getByRole("button", { name: "Sign out" })).toBeTruthy();
    expect(screen.queryByText("Restart sign-in")).toBeNull();
  } finally {
    vi.useRealTimers();
  }
});

test("the dashboard hides private content while Clerk resolves the session", () => {
  useAuth.mockReturnValue({ isLoaded: false, userId: "owner" });
  render(<SessionView owner="owner">Private welcome</SessionView>);
  expect(screen.queryByText("Private welcome")).toBeNull();
  expect(screen.getByRole("status").textContent).toContain("Preparing your workspace");
  expect(screen.getByText("Your career journey is about to begin.")).toBeTruthy();
});

test("a new session for the same account cannot reuse the old private response",()=>{
  useAuth.mockReturnValue({isLoaded:true,userId:"owner",sessionId:"second"});
  render(<SessionView owner="owner" session="first">Old draft</SessionView>);
  expect(screen.queryByText("Old draft")).toBeNull();
});
