
import React, { createContext, useContext, useEffect, useState } from "react";

export const THEMES = {
  dark: {
    name: "dark",
    bg: "#100d16",
    panelBg: "#211b2b",
    cardBg: "#211b2b",
    inputBg: "#211b2b",
    border: "#30273d",
    text: "#f4efff",
    subtext: "#aaa0b8",
    faint: "#786c88",
    accent: "#bd79ff",
    hover: "#30243e",
  },

  light: {
    name: "light",
    bg: "#f5f3fa",
    panelBg: "#ffffff",
    cardBg: "#ffffff",
    inputBg: "#ffffff",
    border: "#e6e0ef",
    text: "#282034",
    subtext: "#746b80",
    faint: "#9990a3",
    accent: "#9250d0",
    hover: "#eee8f7",
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState(() => {
    try {
      return localStorage.getItem("interview-coach-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  const theme = THEMES[themeName];

  useEffect(() => {
    document.documentElement.dataset.theme = themeName;
    document.documentElement.style.colorScheme = themeName;
    document.body.style.background = theme.bg;
    document.body.style.color = theme.text;

    try {
      localStorage.setItem("interview-coach-theme", themeName);
    } catch {
      // Theme still works for the current session.
    }
  }, [themeName, theme]);

  const toggleTheme = () => {
    setThemeName((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeName,
        toggleTheme,
        isDark: themeName === "dark",
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
