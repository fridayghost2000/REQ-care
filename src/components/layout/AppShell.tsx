import type { ReactNode } from 'react'

interface AppShellProps {
  children: ReactNode
}

/** Shared application layout shell. */
export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-10 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}
