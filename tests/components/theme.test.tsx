import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ThemeProvider } from "@/components/theme/provider";
import { ThemeToggle } from "@/components/theme/toggle";

const key = "preprocket-theme";
function mount() {
  render(<ThemeProvider><ThemeToggle /></ThemeProvider>);
  return screen.getByRole("button", { name: "Dark mode" });
}

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false, addListener() {}, removeListener() {},
  }));
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
  document.documentElement.className = "";
  delete (document as Partial<Document>).startViewTransition;
});

test.each([null, "invalid", "light", "dark"])("resolves stored value %s", async value => {
  if (value) localStorage.setItem(key, value);
  const button = mount();
  const dark = value !== "light";
  await waitFor(() => expect(button.getAttribute("aria-pressed")).toBe(String(dark)));
  expect(document.documentElement.classList.contains(dark ? "dark" : "light")).toBe(true);
});

test("a failed transition keeps focus, switches and saves the choice", () => {
  document.startViewTransition = vi.fn(() => { throw new Error("unavailable"); });
  const button = mount();
  button.focus();
  fireEvent.click(button);
  expect(document.activeElement).toBe(button);
  expect(localStorage.getItem(key)).toBe("light");
  expect(button.getAttribute("aria-pressed")).toBe("false");
  cleanup();
  expect(mount().getAttribute("aria-pressed")).toBe("false");
});

test("storage denial still permits changing the current view", () => {
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
  const button = mount();
  fireEvent.click(button);
  expect(document.documentElement.classList.contains("light")).toBe(true);
});

test("reduced motion bypasses view transitions", () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true, addListener() {}, removeListener() {} }));
  document.startViewTransition = vi.fn();
  fireEvent.click(mount());
  expect(document.startViewTransition).not.toHaveBeenCalled();
  expect(localStorage.getItem(key)).toBe("light");
});
