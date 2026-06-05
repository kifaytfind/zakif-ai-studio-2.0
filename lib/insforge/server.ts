import { cookies } from "next/headers"
import { createServerClient } from "@insforge/sdk/ssr"

export function getAppUrl(path = "/") {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  return new URL(path, baseUrl).toString()
}

export async function createInsForgeServerClient() {
  return createServerClient({
    cookies: await cookies(),
  })
}
