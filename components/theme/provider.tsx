"use client";

import { ThemeProvider as NextThemes, useTheme } from "next-themes";
import { useEffect, type ReactNode } from "react";

const values = { dark: "dark", light: "light" };

function NormalizePreference() {
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    if (theme !== "dark" && theme !== "light") setTheme("dark");
  }, [theme, setTheme]);
  return null;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemes
      attribute="class"
      storageKey="preprocket-theme"
      defaultTheme="dark"
      value={values}
      enableSystem={false}
    >
      <NormalizePreference />
      {children}
    </NextThemes>
  );
}
