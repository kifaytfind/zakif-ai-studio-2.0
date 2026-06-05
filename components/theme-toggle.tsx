"use client"

import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/providers"
import { useEffect, useState } from "react"

type ThemeValue = "light" | "dark" | "system"

const themes: Array<{
  value: ThemeValue
  label: string
  icon: typeof Sun
}> = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
]

const buttonBaseClass =
  "inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"

const iconSizeClass = "size-8"
const activeVariantClass =
  "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground"
const ghostVariantClass =
  "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="inline-flex rounded-lg border border-border bg-card p-1 shadow-sm">
      {themes.map((item) => {
        const Icon = item.icon
        const active = mounted && theme === item.value

        return (
          <button
            key={item.value}
            type="button"
            onClick={() => setTheme(item.value)}
            aria-pressed={active}
            aria-label={`Use ${item.label} theme`}
            title={item.label}
            className={`${buttonBaseClass} ${iconSizeClass} ${mounted ? (active ? activeVariantClass : ghostVariantClass) : ghostVariantClass}`}
          >
            <Icon className="size-4" />
          </button>
        )
      })}
    </div>
  )
}
