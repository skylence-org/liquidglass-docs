import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { Button } from '../components/ui/button.tsx'
import { UI } from './ui.ts'

export function NotFound(): ReactNode {
  return (
    <main className="mx-auto flex max-w-md flex-col items-center gap-3 px-6 py-32 text-center">
      <h1 className="font-display text-[28px] tracking-[-0.01em] text-foreground">{UI.notFound.title}</h1>
      <p className="text-body text-muted-foreground">{UI.notFound.body}</p>
      <Button asChild className="mt-3">
        <Link to="/">{UI.notFound.home}</Link>
      </Button>
    </main>
  )
}
