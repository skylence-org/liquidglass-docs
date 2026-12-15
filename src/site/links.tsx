import { Link } from '@tanstack/react-router'
import type { ComponentPropsWithRef, ReactNode } from 'react'

import { INTRODUCTION, type DocPage } from '../docs/content.ts'

/**
 * A link is the current page only on that exact page. TanStack's default also marks every
 * parent route, which told screen readers that the home page was "current" on every docs page.
 * Pass to every <Link> that can match a parent route.
 */
export const exactActive = { exact: true } as const

/** Links to a docs page (the Introduction is /docs itself). Other props (ref, handlers) reach the
 * <a>, so it works inside shadcn's `asChild` slots. */
export function DocLink({
  page,
  ...rest
}: { page: DocPage } & Omit<ComponentPropsWithRef<'a'>, 'href' | 'target'>): ReactNode {
  if (page.slug === INTRODUCTION) return <Link {...rest} to="/docs" activeOptions={exactActive} />
  return <Link {...rest} to="/docs/$slug" params={{ slug: page.slug }} activeOptions={exactActive} />
}
