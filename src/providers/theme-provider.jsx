"use client";

import { createContext, useContext, useState } from "react";
import { THEME_COOKIE } from "@/lib/theme";

const ThemeContext = createContext(null);
const ONE_YEAR_IN_SECONDS = 365 * 24 * 60 * 60;

export function ThemeProvider({ initialTheme, children }) {
  const [theme, setTheme] = useState(initialTheme);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.replace(theme, nextTheme);

    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${THEME_COOKIE}=${nextTheme}; Path=/; Max-Age=${ONE_YEAR_IN_SECONDS}; SameSite=Lax${secure}`;
    setTheme(nextTheme);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
