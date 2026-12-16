"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";

const subscribe = () => () => {};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  return (
    <AnimatedThemeToggler
      theme={mounted && theme === "light" ? "light" : "dark"}
      onThemeChange={setTheme}
      disabled={!mounted}
      className="grid size-10 place-items-center rounded-full border bg-card shadow-xs hover:bg-muted"
    />
  );
}
