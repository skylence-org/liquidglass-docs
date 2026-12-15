import { createFileRoute } from '@tanstack/react-router'

import { NotFound } from '../site/not-found.tsx'
import { UI } from '../site/ui.ts'

// A real page so the prerenderer writes /404.html, which static hosts serve for unknown addresses.
export const Route = createFileRoute('/404')({
  head: () => ({
    meta: [{ title: `${UI.notFound.title} · liquidglass` }, { name: 'robots', content: 'noindex' }],
  }),
  component: NotFound,
})
