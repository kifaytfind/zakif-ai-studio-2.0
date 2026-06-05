import type { ComponentType } from "react"
import { ArrowRight, Archive, Box, Camera, Film, Headphones, Home, LogOut, Mic2, User, UserCircle2, Wallet } from "lucide-react"
import { redirect } from "next/navigation"

import { ThemeToggle } from "@/components/theme-toggle"
import { createInsForgeServerClient } from "@/lib/insforge/server"

const navItems = [
  { label: "Home", icon: Home, active: true },
  { label: "AI Video Agent", icon: Film },
  { label: "AI Video Avatar", icon: Camera },
  { label: "Avatar", icon: User },
  { label: "AI Voice Cloning", icon: Headphones },
  { label: "My Library", icon: Box },
]

export default async function DashboardPage() {
  const client = await createInsForgeServerClient()
  const { data } = await client.auth.getCurrentUser()
  const user = data.user

  if (!user) {
    redirect("/sign-in")
  }

  const displayName =
    typeof user.profile?.name === "string" && user.profile.name.trim()
      ? user.profile.name
      : user.email.split("@")[0]

  const featureCards = [
    {
      title: "AI Video Agent",
      description: "Build dynamic assistants that interact through video workflows.",
      background: "/bg-ai-video-agent.svg",
      icon: Film,
    },
    {
      title: "AI Video Avatar",
      description: "Create expressive video avatars for tutorials and demos.",
      background: "/bg-ai-video-avatar.svg",
      icon: Camera,
    },
    {
      title: "Avatar Studio",
      description: "Design polished personas for your campaigns and brand.",
      background: "/bg-avatar.svg",
      icon: UserCircle2,
    },
    {
      title: "AI Voice Cloning",
      description: "Generate natural voiceovers with custom character and tone.",
      background: "/bg-ai-voice-cloning.svg",
      icon: Mic2,
    },
    {
      title: "My Library",
      description: "Organize all your assets, templates, and media in one place.",
      background: "/bg-my-library.svg",
      icon: Archive,
    },
  ]

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="border-b border-border bg-card lg:border-b-0 lg:border-r lg:w-80 lg:shrink-0 lg:flex lg:flex-col">
          <div className="px-6 py-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                <Wallet className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold">Zakif AI Studio</p>
                <p className="text-xs text-muted-foreground">Creative command center</p>
              </div>
            </div>

            <div className="mt-8 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.label}
                    type="button"
                    className={`flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-left text-sm font-medium transition ${
                      item.active
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-auto border-t border-border bg-background/80 px-6 py-6 lg:px-8">
            <div className="rounded-3xl border border-border bg-muted/50 p-4 backdrop-blur">
              <div className="mb-4 flex items-center justify-between text-sm font-semibold">
                <span>User billing settings</span>
                <ArrowRight className="h-4 w-4" />
              </div>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="rounded-2xl bg-background/80 px-3 py-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Plan</p>
                  <p className="mt-1 font-medium">Creator Pro</p>
                </div>
                <div className="rounded-2xl bg-background/80 px-3 py-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Available credits</p>
                  <p className="mt-1 text-xl font-semibold">3,400</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 border-b border-border bg-background/90 px-6 py-4 backdrop-blur lg:px-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-primary">Dashboard</p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Welcome back, {displayName}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                  Explore your studio and jump into AI video, avatars, voice cloning, and library workflows.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <ThemeToggle />
                <div className="rounded-3xl border border-border bg-card px-4 py-3 text-sm">
                  <p className="text-muted-foreground">Signed in as</p>
                  <p className="font-medium">{displayName}</p>
                </div>
              </div>
            </div>
          </header>

          <div className="px-6 py-8 sm:px-8 lg:px-10">
            <div className="grid gap-4 lg:grid-cols-[1.35fr_0.85fr]">
              <div className="grid gap-4 lg:grid-cols-2 lg:grid-rows-[280px_220px]">
                {featureCards.slice(0, 3).map((card) => (
                  <FeatureCard key={card.title} {...card} />
                ))}
              </div>

              <div className="grid gap-4">
                {featureCards.slice(3).map((card) => (
                  <FeatureCard key={card.title} {...card} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

function FeatureCard({
  title,
  description,
  background,
  icon: Icon,
}: {
  title: string
  description: string
  background: string
  icon: ComponentType<{ className?: string }>
}) {
  return (
    <div
      className="relative overflow-hidden rounded-[2rem] shadow-xl shadow-foreground/[0.06]"
      style={{
        backgroundImage: `url('${background}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent" />
      <div className="relative p-6 lg:p-8 text-white">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-white/80">
            {title}
          </span>
          <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-white/15 text-white shadow-sm">
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-3 max-w-md text-sm text-slate-200/90">{description}</p>
      </div>
    </div>
  )
}
