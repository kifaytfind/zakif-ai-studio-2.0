"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { FormEvent, useMemo, useState } from "react"
import { ArrowRight, CheckCircle2, Loader2, Mail, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

type AuthMode = "sign-in" | "sign-up"

type FieldErrors = {
  name?: string
  email?: string
  password?: string
  otp?: string
}

const errorMessages: Record<string, string> = {
  oauth_failed: "Google sign-in was cancelled or failed. Please try again.",
  missing_oauth_verifier: "The Google sign-in session expired. Start again.",
  oauth_exchange_failed: "We could not finish Google sign-in. Try again.",
  oauth_start_failed: "Google sign-in is not ready yet. Try email instead.",
}

export function AuthPanel({ mode }: { mode: AuthMode }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [otp, setOtp] = useState("")
  const [errors, setErrors] = useState<FieldErrors>({})
  const [message, setMessage] = useState("")
  const [verificationStep, setVerificationStep] = useState(false)
  const [pending, setPending] = useState(false)

  const isSignUp = mode === "sign-up"
  const pageTitle = isSignUp ? "Create your studio" : "Welcome back"
  const pageCopy = isSignUp
    ? "Start building AI workflows with a secure workspace and polished dashboard."
    : "Sign in to continue designing, testing, and shipping AI experiences."

  const queryMessage = useMemo(() => {
    if (searchParams.get("verified") === "1") {
      return "Email verified. Sign in to continue."
    }

    const error = searchParams.get("error")
    return error ? errorMessages[error] ?? "Authentication failed." : ""
  }, [searchParams])

  function validateBase() {
    const nextErrors: FieldErrors = {}

    if (isSignUp && name.trim().length < 2) {
      nextErrors.name = "Enter your full name."
    }

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address."
    }

    if (password.length < 6) {
      nextErrors.password = "Use at least 6 characters."
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function validateOtp() {
    const nextErrors: FieldErrors = {}

    if (!/^\d{6}$/.test(otp.trim())) {
      nextErrors.otp = "Enter the 6-digit code."
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function submitAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage("")

    if (!validateBase()) return

    setPending(true)
    const endpoint = isSignUp ? "/api/auth/sign-up" : "/api/auth/sign-in"

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      })
      const result = await response.json()

      if (!response.ok) {
        setMessage(result.error ?? "Authentication failed.")
        return
      }

      if (isSignUp && result.requireEmailVerification) {
        setVerificationStep(true)
        setMessage("Check your inbox and enter the 6-digit verification code.")
        return
      }

      router.push("/dashboard")
      router.refresh()
    } catch {
      setMessage("Network error. Please try again.")
    } finally {
      setPending(false)
    }
  }

  async function submitVerification(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage("")

    if (!validateOtp()) return

    setPending(true)

    try {
      const response = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      })
      const result = await response.json()

      if (!response.ok) {
        setMessage(result.error ?? "Verification failed.")
        return
      }

      router.push("/dashboard")
      router.refresh()
    } catch {
      setMessage("Network error. Please try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden border-r border-border bg-[radial-gradient(circle_at_18%_18%,color-mix(in_oklch,var(--accent),transparent_35%),transparent_32%),linear-gradient(135deg,var(--card),var(--background))] px-12 py-10 lg:flex lg:flex-col">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <Sparkles className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Zakif AI Studio</p>
              <p className="text-xs text-muted-foreground">Production AI workbench</p>
            </div>
          </div>

          <div className="my-auto max-w-xl">
            <div className="mb-8 inline-flex rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
              Secure workspace powered by InsForge
            </div>
            <h1 className="max-w-lg text-5xl font-semibold leading-tight tracking-normal text-foreground">
              Design, evaluate, and ship AI products from one calm cockpit.
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
              Premium dashboards, reliable auth, and a scalable theme system for
              every future workflow your studio grows into.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {["Prompt Lab", "Model Ops", "Usage Signals"].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-border bg-background/70 p-4 text-sm font-medium shadow-sm backdrop-blur"
              >
                {item}
                <div className="mt-3 h-1.5 rounded-full bg-muted">
                  <div className="h-full w-2/3 rounded-full bg-primary" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex min-h-screen flex-col px-5 py-6 sm:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 lg:hidden">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="size-4" />
              </div>
              <span className="text-sm font-semibold">Zakif AI Studio</span>
            </Link>
            <div className="ml-auto">
              <ThemeToggle />
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
            <div className="rounded-lg border border-border bg-card p-6 shadow-xl shadow-foreground/[0.06] sm:p-8">
              {verificationStep ? (
                <form className="space-y-6" onSubmit={submitVerification}>
                  <div>
                    <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                      <Mail className="size-5" />
                    </div>
                    <h1 className="text-2xl font-semibold tracking-normal">
                      Verify your email
                    </h1>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Enter the 6-digit code sent to {email}.
                    </p>
                  </div>

                  <FieldError error={message} success={message.includes("inbox")} />

                  <div className="space-y-2">
                    <Label htmlFor="otp">Verification code</Label>
                    <Input
                      id="otp"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      value={otp}
                      onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
                      aria-invalid={Boolean(errors.otp)}
                      className="h-12 text-center text-lg tracking-[0.35em]"
                      placeholder="000000"
                    />
                    <FieldError error={errors.otp} />
                  </div>

                  <Button className="h-11 w-full" disabled={pending} type="submit">
                    {pending ? <Loader2 className="size-4 animate-spin" /> : null}
                    Verify and continue
                  </Button>
                </form>
              ) : (
                <form className="space-y-5" onSubmit={submitAuth}>
                  <div>
                    <h1 className="text-2xl font-semibold tracking-normal">
                      {pageTitle}
                    </h1>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {pageCopy}
                    </p>
                  </div>

                  <a
                    href="/api/auth/oauth/google"
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium shadow-sm transition hover:bg-muted"
                  >
                    <GoogleMark />
                    Continue with Google
                  </a>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-card px-2 text-muted-foreground">
                        or use email
                      </span>
                    </div>
                  </div>

                  <FieldError error={message || queryMessage} success={queryMessage.includes("verified")} />

                  {isSignUp ? (
                    <div className="space-y-2">
                      <Label htmlFor="name">Full name</Label>
                      <Input
                        id="name"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Zakif Khan"
                      />
                      <FieldError error={errors.name} />
                    </div>
                  ) : null}

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@company.com"
                    />
                    <FieldError error={errors.email} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      autoComplete={isSignUp ? "new-password" : "current-password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      aria-invalid={Boolean(errors.password)}
                      placeholder="At least 6 characters"
                    />
                    <FieldError error={errors.password} />
                  </div>

                  <Button className="h-11 w-full" disabled={pending} type="submit">
                    {pending ? <Loader2 className="size-4 animate-spin" /> : null}
                    {isSignUp ? "Create account" : "Sign in"}
                    {!pending ? <ArrowRight className="size-4" /> : null}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground">
                    {isSignUp ? "Already have an account?" : "New to AI Studio?"}{" "}
                    <Link
                      href={isSignUp ? "/sign-in" : "/sign-up"}
                      className="font-medium text-primary hover:underline"
                    >
                      {isSignUp ? "Sign in" : "Create an account"}
                    </Link>
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

function FieldError({
  error,
  success = false,
}: {
  error?: string
  success?: boolean
}) {
  if (!error) return null

  return (
    <p
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
        success
          ? "bg-accent text-accent-foreground"
          : "bg-destructive/10 text-destructive"
      )}
      aria-live="polite"
    >
      {success ? <CheckCircle2 className="size-4" /> : null}
      {error}
    </p>
  )
}

function GoogleMark() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06L5.84 9.9C6.71 7.3 9.14 5.38 12 5.38z"
      />
    </svg>
  )
}
