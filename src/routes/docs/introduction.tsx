import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

export const Route = createFileRoute('/docs/introduction')({ component: Introduction })

function Introduction(): ReactNode {
  return (
    <main>
      <h1>Introduction</h1>
    </main>
  )
}
