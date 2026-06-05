import { NextResponse } from "next/server"
import { clearAuthCookies } from "@insforge/sdk/ssr"

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/sign-in", request.url), 303)
  clearAuthCookies(response.cookies)
  response.cookies.delete("insforge_code_verifier")
  return response
}
