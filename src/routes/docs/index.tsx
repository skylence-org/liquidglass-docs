import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { INTRODUCTION, pageBySlug } from '../../docs/content.ts'
import { DocArticle, docHead } from '../../site/doc-page.tsx'

// /docs is the Introduction, as in Liquid Glass UI's docs.
const page = pageBySlug(INTRODUCTION)

export const Route = createFileRoute('/docs/')({
  head: () => (page ? docHead(page.title, page.description) : {}),
  component: Introduction,
})

function Introduction(): ReactNode {
  return page ? <DocArticle page={page} /> : null
}
