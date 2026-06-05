"use client"

import React from "react"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-lg w-full bg-white/80 dark:bg-slate-900/80 rounded-lg shadow-md p-6 text-center">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error?.message}</p>
        <div className="mt-4">
          <button
            onClick={() => reset()}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  )
}
