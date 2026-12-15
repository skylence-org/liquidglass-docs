import { Outlet, createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { DocsShell } from '../../site/docs-shell.tsx'

export const Route = createFileRoute('/docs')({ component: DocsLayout })

function DocsLayout(): ReactNode {
  return (
    <DocsShell>
      <Outlet />
    </DocsShell>
  )
}
