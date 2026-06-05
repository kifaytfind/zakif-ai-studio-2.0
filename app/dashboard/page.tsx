import {
  Activity,
  ArrowUpRight,
  Boxes,
  Brain,
  ChartSpline,
  ChevronRight,
  Command,
  CreditCard,
  DatabaseZap,
  Layers3,
  LogOut,
  MessageSquareText,
  PanelLeft,
  Search,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from "lucide-react"
import { redirect } from "next/navigation"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { createInsForgeServerClient } from "@/lib/insforge/server"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Studio", icon: Sparkles, active: true },
  { label: "Prompt Lab", icon: MessageSquareText },
  { label: "Models", icon: Brain },
  { label: "Datasets", icon: DatabaseZap },
  { label: "Billing", icon: CreditCard },
]

const stats = [
  {
    label: "Active workflows",
    value: "24",
    delta: "+12.4%",
    icon: WandSparkles,
    tone: "bg-primary text-primary-foreground",
  },
  {
    label: "Model runs",
    value: "18.7k",
    delta: "+8.1%",
    icon: ChartSpline,
    tone: "bg-accent text-accent-foreground",
  },
  {
    label: "Avg. latency",
    value: "720ms",
    delta: "-4.8%",
    icon: Activity,
    tone: "bg-secondary text-secondary-foreground",
  },
]

const activities = [
  "Brand voice evaluator finished a 420 prompt batch",
  "GPT-4.1 routing policy promoted to production",
  "Image concept board exported for review",
  "New safety guardrail passed regression checks",
]

const studioResources = [
  { title: "Prompt systems", copy: "42 reusable prompt blocks", icon: Boxes },
  { title: "Safety checks", copy: "12 policies monitored", icon: ShieldCheck },
  { title: "Model routing", copy: "3 providers connected", icon: Brain },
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

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-sidebar-border bg-sidebar px-5 py-6 text-sidebar-foreground lg:flex lg:flex-col">
          <div className="flex items-center gap-3 px-2">
            <div className="flex size-10 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-primary/20">
              <Sparkles className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Zakif AI Studio</p>
              <p className="text-xs text-muted-foreground">SaaS command center</p>
            </div>
          </div>

          <nav className="mt-8 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href="#"
                  className={cn(
                    "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition",
                    item.active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="mt-auto rounded-lg border border-sidebar-border bg-background/70 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-medium">
              <ShieldCheck className="size-4 text-primary" />
              InsForge secured
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Auth, sessions, and refresh cookies are managed through the
              connected backend.
            </p>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 border-b border-border bg-background/80 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground lg:hidden"
                type="button"
                aria-label="Open navigation"
              >
                <PanelLeft className="size-4" />
              </button>

              <div className="hidden h-10 min-w-72 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm text-muted-foreground shadow-sm md:flex">
                <Search className="size-4" />
                Search prompts, runs, datasets
                <kbd className="ml-auto rounded-md border border-border bg-muted px-1.5 py-0.5 text-[10px]">
                  ⌘K
                </kbd>
              </div>

              <div className="ml-auto flex items-center gap-3">
                <ThemeToggle />
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-medium">{displayName}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <form action="/api/auth/sign-out" method="post">
                  <button
                    className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-sm transition hover:bg-muted hover:text-foreground"
                    type="submit"
                    aria-label="Sign out"
                    title="Sign out"
                  >
                    <LogOut className="size-4" />
                  </button>
                </form>
              </div>
            </div>
          </header>

          <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
            <section className="overflow-hidden rounded-lg border border-border bg-[linear-gradient(135deg,var(--card),color-mix(in_oklch,var(--accent),transparent_78%))] p-6 shadow-xl shadow-foreground/[0.05]">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <Badge variant="secondary" className="mb-4">
                    <Command className="size-3" />
                    Premium workspace
                  </Badge>
                  <h1 className="max-w-3xl text-3xl font-semibold tracking-normal sm:text-4xl">
                    Good to see you, {displayName}. Your AI studio is ready.
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                    Monitor model usage, refine prompt systems, and prepare
                    production AI experiences from one focused dashboard.
                  </p>
                </div>
                <a
                  href="#"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90"
                >
                  New workflow
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-3">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <Card key={stat.label} className="rounded-lg shadow-lg shadow-foreground/[0.04]">
                    <CardHeader className="flex-row items-start justify-between space-y-0">
                      <div>
                        <CardDescription>{stat.label}</CardDescription>
                        <CardTitle className="mt-2 text-3xl font-semibold">
                          {stat.value}
                        </CardTitle>
                      </div>
                      <div className={cn("flex size-10 items-center justify-center rounded-lg", stat.tone)}>
                        <Icon className="size-5" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">
                          {stat.delta}
                        </span>{" "}
                        compared with last week
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </section>

            <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
              <Card className="rounded-lg shadow-lg shadow-foreground/[0.04]">
                <CardHeader>
                  <CardTitle>Launch pipeline</CardTitle>
                  <CardDescription>
                    High-value AI workflows moving through your studio.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    ["Customer support copilot", "Eval pass rate", "94%"],
                    ["Creative brief generator", "Human review", "Ready"],
                    ["Sales email optimizer", "Dataset freshness", "2h"],
                  ].map(([title, label, value]) => (
                    <div
                      key={title}
                      className="flex items-center gap-4 rounded-lg border border-border bg-background p-4"
                    >
                      <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                        <Layers3 className="size-4 text-primary" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{title}</p>
                        <p className="text-xs text-muted-foreground">{label}</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        {value}
                        <ChevronRight className="size-4 text-muted-foreground" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-lg shadow-lg shadow-foreground/[0.04]">
                <CardHeader>
                  <CardTitle>Studio activity</CardTitle>
                  <CardDescription>
                    Recent events from your AI operations.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {activities.map((item, index) => (
                    <div key={item} className="flex gap-3">
                      <div className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-lg bg-accent text-xs font-semibold text-accent-foreground">
                        {index + 1}
                      </div>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {item}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </section>

            <section className="grid gap-4 lg:grid-cols-3">
              {studioResources.map(({ title, copy, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-lg border border-border bg-card p-5 shadow-lg shadow-foreground/[0.04]"
                >
                  <Icon className="size-5 text-primary" />
                  <h2 className="mt-4 text-sm font-semibold">{title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{copy}</p>
                </div>
              ))}
            </section>
          </div>
        </section>
      </div>
    </main>
  )
}
