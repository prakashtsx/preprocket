"use client";

// Magic UI Animated Theme Toggler, adapted to the controlled circular variant.
// next-themes is the only owner of root classes and persistence.
import { Moon, Sun } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";
import { flushSync } from "react-dom";

type Theme = "dark" | "light";
type Props = ComponentPropsWithoutRef<"button"> & {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
};

export function AnimatedThemeToggler({ theme, onThemeChange, ...props }: Props) {
  const dark = theme === "dark";

  async function toggle(button: HTMLButtonElement) {
    const root = document.documentElement;
    if (root.dataset.magicuiThemeVt) return;
    const apply = () => onThemeChange(dark ? "light" : "dark");
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const center = `${100 * x / innerWidth}% ${100 * y / innerHeight}%`;
    const end = 100 * radius * Math.SQRT2 / Math.hypot(innerWidth, innerHeight);
    root.dataset.magicuiThemeVt = "active";
    let applied = false;
    try {
      const transition = document.startViewTransition(() => {
        flushSync(apply);
        applied = true;
      });
      await transition.ready;
      root.animate(
        { clipPath: [`circle(0% at ${center})`, `circle(${end}% at ${center})`] },
        { duration: 400, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
      );
      await transition.finished;
    } catch {
      if (!applied) apply();
    } finally {
      delete root.dataset.magicuiThemeVt;
    }
  }

  return (
    <button type="button" aria-label="Dark mode" aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={(event) => void toggle(event.currentTarget)} {...props}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
