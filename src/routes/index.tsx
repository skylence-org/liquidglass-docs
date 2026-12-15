import { createFileRoute, Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

export const Route = createFileRoute('/')({ component: Home })

function Home(): ReactNode {
  return (
    <main>
      <h1>liquidglass</h1>
      <Link to="/docs/introduction">Docs</Link>
    </main>
  )
}
