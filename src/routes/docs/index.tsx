import { createFileRoute } from '@tanstack/react-router'

import { DocsIndex, docHead } from '../../site/doc-page.tsx'
import { UI } from '../../site/ui.ts'

export const Route = createFileRoute('/docs/')({
  head: () => docHead(UI.docs.title, UI.docs.description),
  component: DocsIndex,
})
