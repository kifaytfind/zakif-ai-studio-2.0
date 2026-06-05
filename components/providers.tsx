"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

type ThemeValue = "light" | "dark" | "system"

type ThemeContextValue = {
  theme: ThemeValue
  setTheme: (value: ThemeValue) => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

function resolveTheme(theme: ThemeValue) {
  if (theme === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  }

  return theme
}

function applyTheme(theme: ThemeValue) {
  const resolved = resolveTheme(theme)
  document.documentElement.classList.toggle("dark", resolved === "dark")
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeValue>("system")

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme") as ThemeValue | null
    const initialTheme = storedTheme ?? "system"
    setThemeState(initialTheme)
    applyTheme(initialTheme)
  }, [])

  const setTheme = (value: ThemeValue) => {
    window.localStorage.setItem("theme", value)
    setThemeState(value)
    applyTheme(value)
  }

  const value = useMemo(() => ({ theme, setTheme }), [theme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }

  return context
}
