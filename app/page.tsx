import { redirect } from "next/navigation"

import { createInsForgeServerClient } from "@/lib/insforge/server"

export default async function Home() {
  const client = await createInsForgeServerClient()
  const { data } = await client.auth.getCurrentUser()

  redirect(data.user ? "/dashboard" : "/sign-in")
}
