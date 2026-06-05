import { NextResponse } from "next/server"
import { createServerClient, setAuthCookies } from "@insforge/sdk/ssr"

import { getAppUrl } from "@/lib/insforge/server"

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const name = getString(body?.name)
  const email = getString(body?.email)
  const password = getString(body?.password)

  if (!name || !email || !password) {
    return Response.json(
      { error: "Name, email, and password are required." },
      { status: 400 }
    )
  }

  if (password.length < 6) {
    return Response.json(
      { error: "Password must be at least 6 characters." },
      { status: 400 }
    )
  }

  const client = createServerClient()
  const { data, error } = await client.auth.signUp({
    name,
    email,
    password,
    redirectTo: getAppUrl("/sign-in?verified=1"),
  })

  if (error) {
    return Response.json(
      { error: error.message ?? "Sign up failed." },
      { status: error.statusCode ?? 400 }
    )
  }

  if (data?.accessToken) {
    // Persist a user row in the database for application-level user data.
    try {
      await client.database.from("users").insert([
        {
          id: data.user?.id,
          name: data.user?.profile?.name ?? name,
          email: data.user?.email ?? email,
        },
      ])
    } catch (err) {
      // swallow DB errors so signup still succeeds; log for debugging
      console.error("Failed to insert user row:", err)
    }

    const response = NextResponse.json({
      user: data.user,
      requireEmailVerification: Boolean(data.requireEmailVerification),
    })
    setAuthCookies(response.cookies, {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    })
    return response
  }

  // If we reached here the user may require email verification but the
  // `data.user` object is still available; persist a users row non-blocking.
  if (data?.user) {
    try {
      await client.database.from("users").insert([
        {
          id: data.user.id,
          name: data.user.profile?.name ?? name,
          email: data.user.email ?? email,
        },
      ])
    } catch (err) {
      console.error("Failed to insert user row (verification flow):", err)
    }
  }

  return Response.json({
    user: data?.user ?? null,
    requireEmailVerification: Boolean(data?.requireEmailVerification),
  })
}

