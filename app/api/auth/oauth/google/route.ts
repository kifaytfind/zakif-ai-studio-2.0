import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { createServerClient } from "@insforge/sdk/ssr"

import { getAppUrl } from "@/lib/insforge/server"

export async function GET() {
  const client = createServerClient()
  const { data, error } = await client.auth.signInWithOAuth("google", {
    redirectTo: getAppUrl("/api/auth/callback"),
    skipBrowserRedirect: true,
  })

  if (error || !data.url || !data.codeVerifier) {
    return NextResponse.redirect(
      getAppUrl("/sign-in?error=oauth_start_failed")
    )
  }

  const cookieStore = await cookies()
  cookieStore.set("insforge_code_verifier", data.codeVerifier, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  })

  return NextResponse.redirect(data.url)
}
