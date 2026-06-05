import { NextResponse } from "next/server"
import { createServerClient, setAuthCookies } from "@insforge/sdk/ssr"

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = getString(body?.email)
  const otp = getString(body?.otp)

  if (!email || !otp) {
    return Response.json(
      { error: "Email and verification code are required." },
      { status: 400 }
    )
  }

  if (!/^\d{6}$/.test(otp)) {
    return Response.json(
      { error: "Enter the 6-digit verification code." },
      { status: 400 }
    )
  }

  const client = createServerClient()
  const { data, error } = await client.auth.verifyEmail({ email, otp })

  if (error || !data?.accessToken) {
    return Response.json(
      { error: error?.message ?? "Verification failed." },
      { status: error?.statusCode ?? 400 }
    )
  }

  const response = NextResponse.json({ user: data.user })
  setAuthCookies(response.cookies, {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  })

  return response
}
