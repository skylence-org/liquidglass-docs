import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { INTRODUCTION, pageBySlug } from '../../docs/content.ts'
import { DocArticle, docHead } from '../../site/doc-page.tsx'

export const Route = createFileRoute('/docs/$slug')({
  loader: ({ params }) => {
    const page = pageBySlug(params.slug)
    // oxlint-disable-next-line typescript/only-throw-error -- TanStack Router's redirect() is thrown by design
    if (page?.slug === INTRODUCTION) throw redirect({ to: '/docs' })
    // oxlint-disable-next-line typescript/only-throw-error -- TanStack Router's notFound() is thrown by design
    if (!page) throw notFound()
    return { slug: page.slug }
  },
  head: ({ params }) => {
    const page = pageBySlug(params.slug)
    return page ? docHead(page.title, page.description) : {}
  },
  component: DocRoute,
})

function DocRoute(): ReactNode {
  const { slug } = Route.useLoaderData()
  const page = pageBySlug(slug)
  return page ? <DocArticle page={page} /> : null
}
