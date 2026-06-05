import { NextResponse } from "next/server"
import { createServerClient, setAuthCookies } from "@insforge/sdk/ssr"

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = getString(body?.email)
  const password = getString(body?.password)

  if (!email || !password) {
    return Response.json(
      { error: "Email and password are required." },
      { status: 400 }
    )
  }

  const client = createServerClient()
  const { data, error } = await client.auth.signInWithPassword({
    email,
    password,
  })

  if (error || !data?.accessToken) {
    return Response.json(
      { error: error?.message ?? "Sign in failed." },
      { status: error?.statusCode ?? 401 }
    )
  }

  const response = NextResponse.json({ user: data.user })
  setAuthCookies(response.cookies, {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  })

  // Ensure a user row exists in the application users table (non-blocking)
  try {
    await client.database.from("users").insert([
      {
        id: data.user?.id,
        name: data.user?.profile?.name ?? null,
        email: data.user?.email ?? email,
      },
    ])
  } catch (err) {
    // ignore duplicate/constraint errors; log for debugging
    console.error("Failed to insert/upsert user row on sign-in:", err)
  }

  return response
}
